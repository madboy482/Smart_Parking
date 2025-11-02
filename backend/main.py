from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import asyncio
import json

app = FastAPI(title="Smart Parking System API", version="1.0.0")

# CORS middleware for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================
# DATA MODELS
# ============================================

class SlotData(BaseModel):
    slot_id: str
    distance: float
    status: str  # "free" or "occupied"
    location: str
    timestamp: str

class SensorReading(BaseModel):
    sensor1: float
    sensor2: float
    sensor3: float
    sensor4: float
    timestamp: Optional[str] = None

class DeviceStatus(BaseModel):
    device_id: str
    online: bool
    last_seen: str

# ============================================
# IN-MEMORY DATA STORAGE
# ============================================

# Store current slot statuses
slots_data = {
    "TP_S1": {"slot_id": "TP_S1", "distance": -1, "status": "unknown", "location": "tp_parking", "timestamp": datetime.now().isoformat()},
    "TP_S2": {"slot_id": "TP_S2", "distance": -1, "status": "unknown", "location": "tp_parking", "timestamp": datetime.now().isoformat()},
    "TP_S3": {"slot_id": "TP_S3", "distance": -1, "status": "unknown", "location": "tp_parking", "timestamp": datetime.now().isoformat()},
    "TP_S4": {"slot_id": "TP_S4", "distance": -1, "status": "unknown", "location": "tp_parking", "timestamp": datetime.now().isoformat()},
}

# Device status
device_status = {
    "ESP32_001": {
        "device_id": "ESP32_001",
        "online": False,
        "last_seen": datetime.now().isoformat()
    }
}

# Connected WebSocket clients
connected_clients: List[WebSocket] = []

# ============================================
# HELPER FUNCTIONS
# ============================================

def calculate_status(distance: float) -> str:
    """Determine slot status based on distance"""
    if distance < 0:
        return "unknown"
    elif distance < 4.0:
        return "occupied"
    else:
        return "free"

async def broadcast_to_clients(data: dict):
    """Send data to all connected WebSocket clients"""
    disconnected = []
    for client in connected_clients:
        try:
            await client.send_json(data)
        except:
            disconnected.append(client)
    
    # Remove disconnected clients
    for client in disconnected:
        if client in connected_clients:
            connected_clients.remove(client)

# ============================================
# ESP32 ENDPOINTS
# ============================================

@app.post("/api/esp32/sensor-data")
async def receive_sensor_data(reading: SensorReading):
    """
    Receive sensor data from ESP32
    Expected format: {"sensor1": 5.2, "sensor2": 3.1, "sensor3": 10.5, "sensor4": 2.8}
    """
    print(f"\n🔔 [ESP32] Data received at {datetime.now().strftime('%H:%M:%S')}")
    print(f"   Sensor1: {reading.sensor1} cm")
    print(f"   Sensor2: {reading.sensor2} cm")
    print(f"   Sensor3: {reading.sensor3} cm")
    print(f"   Sensor4: {reading.sensor4} cm")
    
    timestamp = datetime.now().isoformat()
    
    # Update device status
    device_status["ESP32_001"]["online"] = True
    device_status["ESP32_001"]["last_seen"] = timestamp
    
    print(f"   Device status: ONLINE")
    
    # Process each sensor reading
    sensor_readings = [
        ("TP_S1", reading.sensor1),
        ("TP_S2", reading.sensor2),
        ("TP_S3", reading.sensor3),
        ("TP_S4", reading.sensor4),
    ]
    
    updated_slots = []
    for slot_id, distance in sensor_readings:
        status = calculate_status(distance)
        slots_data[slot_id] = {
            "slot_id": slot_id,
            "distance": distance,
            "status": status,
            "location": "tp_parking",
            "timestamp": timestamp
        }
        updated_slots.append(slots_data[slot_id])
    
    # Broadcast to all connected WebSocket clients
    await broadcast_to_clients({
        "type": "slot_update",
        "slots": updated_slots,
        "device": device_status["ESP32_001"]
    })
    
    return {
        "success": True,
        "message": "Sensor data received",
        "slots_updated": len(updated_slots)
    }

@app.get("/api/esp32/device-status")
async def get_device_status():
    """Get ESP32 device status"""
    return device_status["ESP32_001"]

@app.get("/api/esp32/test")
async def test_endpoint():
    """Simple test endpoint for ESP32 to verify connection"""
    print("🔔 [TEST] ESP32 pinged the test endpoint!")
    return {
        "status": "ok",
        "message": "Backend is reachable!",
        "timestamp": datetime.now().isoformat()
    }

# ============================================
# FRONTEND ENDPOINTS
# ============================================

@app.get("/api/slots")
async def get_all_slots():
    """Get all parking slots status"""
    return {
        "slots": list(slots_data.values()),
        "device": device_status["ESP32_001"],
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/slots/{location}")
async def get_slots_by_location(location: str):
    """Get slots filtered by location"""
    filtered = [slot for slot in slots_data.values() if slot["location"] == location]
    return {
        "location": location,
        "slots": filtered,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/summary")
async def get_summary():
    """Get parking summary statistics"""
    total = len(slots_data)
    free = sum(1 for slot in slots_data.values() if slot["status"] == "free")
    occupied = sum(1 for slot in slots_data.values() if slot["status"] == "occupied")
    unknown = sum(1 for slot in slots_data.values() if slot["status"] == "unknown")
    
    return {
        "total": total,
        "free": free,
        "occupied": occupied,
        "unknown": unknown,
        "device": device_status["ESP32_001"],
        "timestamp": datetime.now().isoformat()
    }

# ============================================
# WEBSOCKET FOR REAL-TIME UPDATES
# ============================================

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time updates to frontend"""
    await websocket.accept()
    connected_clients.append(websocket)
    
    # Send initial data
    await websocket.send_json({
        "type": "initial_data",
        "slots": list(slots_data.values()),
        "device": device_status["ESP32_001"]
    })
    
    try:
        while True:
            # Keep connection alive
            data = await websocket.receive_text()
            if data == "ping":
                await websocket.send_text("pong")
    except WebSocketDisconnect:
        if websocket in connected_clients:
            connected_clients.remove(websocket)

# ============================================
# HEALTH CHECK
# ============================================

@app.get("/")
async def root():
    """API Health check"""
    return {
        "status": "online",
        "service": "Smart Parking System API",
        "version": "1.0.0",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "esp32_connected": device_status["ESP32_001"]["online"],
        "websocket_clients": len(connected_clients),
        "slots_monitored": len(slots_data),
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
