# Smart Parking System - Backend Setup

## 🚀 Quick Start Guide

### 1️⃣ Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2️⃣ Start the FastAPI Server

```bash
python main.py
```

The server will start at: **http://localhost:8000**

### 3️⃣ Configure ESP32

1. Open `esp32_smart_parking.ino` in Arduino IDE
2. Install required libraries:
   - **WiFi** (built-in)
   - **HTTPClient** (built-in)
   - **ArduinoJson** (install from Library Manager)

3. **Find your laptop's IP address:**
   - Windows: Run `ipconfig` in cmd, look for "IPv4 Address"
   - Mac/Linux: Run `ifconfig` or `ip addr`

4. **Update the code:**
   ```cpp
   const char* serverUrl = "http://YOUR_LAPTOP_IP:8000/api/esp32/sensor-data";
   // Example: "http://192.168.43.100:8000/api/esp32/sensor-data"
   ```

5. Upload the code to ESP32

---

## 📡 API Endpoints

### ESP32 Endpoints

**POST** `/api/esp32/sensor-data`
- Receive sensor readings from ESP32
- Body: `{"sensor1": 5.2, "sensor2": 3.1, "sensor3": 10.5, "sensor4": 2.8}`

**GET** `/api/esp32/device-status`
- Get ESP32 connection status

### Frontend Endpoints

**GET** `/api/slots`
- Get all parking slots with current status

**GET** `/api/slots/{location}`
- Get slots filtered by location

**GET** `/api/summary`
- Get statistics (total, free, occupied)

**WebSocket** `/ws`
- Real-time updates for frontend

### Health Check

**GET** `/`
- Basic health check

**GET** `/health`
- Detailed system status

---

## 🔧 How It Works

### Data Flow:
```
ESP32 Sensors → WiFi → FastAPI Backend → WebSocket → React Frontend
     ↓
  LED Control
     ↓
ESP8266 (LCD)
```

### Status Logic:
- **Distance < 4 cm** → 🔴 Occupied (Red LED)
- **Distance ≥ 4 cm** → 🟢 Free (Green LED)
- **No reading** → ⚪ Unknown (LEDs off)

---

## 🧪 Testing

### 1. Test Backend Server:
```bash
# Open browser to:
http://localhost:8000
http://localhost:8000/health
http://localhost:8000/api/slots
```

### 2. Test ESP32 Connection:
- Check Serial Monitor at 115200 baud
- Look for WiFi connection confirmation
- Watch for "✅ Data sent to backend" messages

### 3. Test Real-time Updates:
- Open React frontend (http://localhost:3001)
- Place object near sensor
- Watch slot status change in real-time

---

## 🐛 Troubleshooting

### ESP32 can't connect to backend:
1. Make sure laptop and ESP32 are on **same WiFi network**
2. Check firewall settings (allow port 8000)
3. Verify correct IP address in code
4. Test connectivity: `curl http://YOUR_IP:8000`

### No data in frontend:
1. Check backend is running (`http://localhost:8000/health`)
2. Check ESP32 Serial Monitor for errors
3. Verify WebSocket connection in browser console

### Sensors not working:
1. Check wiring connections
2. Verify voltage (sensors need 5V, ESP32 GPIO is 3.3V)
3. Add level shifter if needed

---

## 📊 API Response Examples

### GET /api/slots
```json
{
  "slots": [
    {
      "slot_id": "TP_S1",
      "distance": 3.2,
      "status": "occupied",
      "location": "tp_parking",
      "timestamp": "2025-11-01T10:30:45.123456"
    },
    {
      "slot_id": "TP_S2",
      "distance": 15.8,
      "status": "free",
      "location": "tp_parking",
      "timestamp": "2025-11-01T10:30:45.123456"
    }
  ],
  "device": {
    "device_id": "ESP32_001",
    "online": true,
    "last_seen": "2025-11-01T10:30:45.123456"
  }
}
```

### POST /api/esp32/sensor-data
```json
{
  "success": true,
  "message": "Sensor data received",
  "slots_updated": 4
}
```

---

## 🔐 Security Notes

- This is a development setup
- For production, add authentication
- Use HTTPS instead of HTTP
- Implement rate limiting
- Validate all inputs

---

## 📝 Next Steps

1. ✅ Backend server running
2. ✅ ESP32 sending data
3. 🔄 Update frontend API endpoint
4. 🔄 Test real-time WebSocket updates
5. 🔄 Add more locations/sensors
6. 🔄 Deploy to cloud (optional)
