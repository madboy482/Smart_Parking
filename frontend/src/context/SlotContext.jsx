import React, { createContext, useCallback, useEffect, useState, useRef } from 'react';
import * as api from '../utils/api';

export const SlotContext = createContext(null);

export function SlotProvider({ children }) {
  const [slotsMap, setSlotsMap] = useState({});
  const [device, setDevice] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const wsRef = useRef(null);

  const updateSlot = useCallback((payload) => {
    setSlotsMap((prev) => ({
      ...prev,
      [payload.id || payload.slot_id]: {
        ...(prev[payload.id || payload.slot_id] || {}),
        ...payload,
        id: payload.id || payload.slot_id,
        label: payload.label || `${(payload.id || payload.slot_id).split('_')[1]} — ${(payload.location || 'Unknown').replace('_', ' ').toUpperCase()}`,
        status: payload.status,
        distanceCm: payload.distance || payload.distanceCm,
        lastUpdated: payload.timestamp || new Date().toISOString(),
      },
    }));
    setLastUpdated(payload.timestamp || new Date().toISOString());
  }, []);

  // Initial data fetch
  useEffect(() => {
    let mounted = true;
    api.fetchSlots().then((slots) => {
      if (!mounted) return;
      const map = {};
      for (const s of slots || []) map[s.id] = s;
      setSlotsMap(map);
    }).catch(() => {});
    api.fetchDevice().then((d) => { if (mounted) setDevice(d); }).catch(()=>{});
    return () => { mounted = false; };
  }, []);

  // WebSocket connection
  useEffect(() => {
    const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:8000/ws';
    
    const connectWebSocket = () => {
      try {
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          console.log('✅ WebSocket connected to backend');
        };

        ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            
            if (data.type === 'initial_data') {
              // Initial data from backend
              const map = {};
              for (const slot of data.slots || []) {
                const transformed = {
                  ...slot,
                  id: slot.slot_id,
                  label: `${slot.slot_id.split('_')[1]} — ${slot.location.replace('_', ' ').toUpperCase()}`,
                  distanceCm: slot.distance,
                  lastUpdated: slot.timestamp
                };
                map[transformed.id] = transformed;
              }
              setSlotsMap(map);
              if (data.device) {
                setDevice({
                  id: data.device.device_id,
                  online: data.device.online,
                  lastSeen: data.device.last_seen
                });
              }
            } else if (data.type === 'slot_update') {
              // Real-time slot update
              if (data.slots) {
                data.slots.forEach(slot => {
                  updateSlot({
                    id: slot.slot_id,
                    slot_id: slot.slot_id,
                    status: slot.status,
                    distance: slot.distance,
                    distanceCm: slot.distance,
                    location: slot.location,
                    timestamp: slot.timestamp,
                    label: `${slot.slot_id.split('_')[1]} — ${slot.location.replace('_', ' ').toUpperCase()}`
                  });
                });
              }
              if (data.device) {
                setDevice({
                  id: data.device.device_id,
                  online: data.device.online,
                  lastSeen: data.device.last_seen
                });
              }
            }
          } catch (err) {
            console.error('Error parsing WebSocket message:', err);
          }
        };

        ws.onerror = (error) => {
          console.error('❌ WebSocket error:', error);
        };

        ws.onclose = () => {
          console.log('🔌 WebSocket disconnected. Reconnecting in 5s...');
          setTimeout(connectWebSocket, 5000);
        };
      } catch (err) {
        console.error('Failed to connect WebSocket:', err);
        setTimeout(connectWebSocket, 5000);
      }
    };

    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [updateSlot]);

  const refresh = useCallback(async () => {
    const slots = await api.fetchSlots();
    const map = {};
    for (const s of slots || []) map[s.id] = s;
    setSlotsMap(map);
    const d = await api.fetchDevice().catch(()=>null);
    if (d) setDevice(d);
    setLastUpdated(new Date().toISOString());
  }, []);

  const slots = Object.values(slotsMap).sort((a,b)=> (a.id> b.id?1:-1));

  return (
    <SlotContext.Provider value={{ slots, slotsMap, updateSlot, device, lastUpdated, refresh }}>
      {children}
    </SlotContext.Provider>
  );
}

export default SlotContext;
