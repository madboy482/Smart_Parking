const MOCK = {
  slots: [
    { slot_id: 'TP_S1', label: 'S1 — TP Parking', status: 'occupied', distance: 3.2, location: 'tp_parking', timestamp: new Date().toISOString() },
    { slot_id: 'TP_S2', label: 'S2 — TP Parking', status: 'free', distance: 15.8, location: 'tp_parking', timestamp: new Date().toISOString() },
    { slot_id: 'TP_S3', label: 'S3 — TP Parking', status: 'free', distance: 20.5, location: 'tp_parking', timestamp: new Date().toISOString() },
    { slot_id: 'TP_S4', label: 'S4 — TP Parking', status: 'free', distance: 18.2, location: 'tp_parking', timestamp: new Date().toISOString() }
  ],
  device: { device_id: 'ESP32_001', online: false, last_seen: new Date().toISOString() }
};

const base = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

// Transform backend data to match frontend format
function transformSlotData(backendSlot) {
  return {
    ...backendSlot,
    id: backendSlot.slot_id,
    label: `${backendSlot.slot_id.split('_')[1]} — ${backendSlot.location.replace('_', ' ').toUpperCase()}`,
    distanceCm: backendSlot.distance,
    lastUpdated: backendSlot.timestamp
  };
}

export async function fetchSlots() {
  try {
    const res = await fetch(base + '/api/slots');
    if (!res.ok) throw new Error('Bad response');
    const data = await res.json();
    return data.slots.map(transformSlotData);
  } catch (err) {
    console.warn('Using mock data:', err);
    return MOCK.slots;
  }
}

export async function fetchDevice() {
  try {
    const res = await fetch(base + '/api/esp32/device-status');
    if (!res.ok) throw new Error('Bad response');
    const data = await res.json();
    return {
      id: data.device_id,
      online: data.online,
      lastSeen: data.last_seen
    };
  } catch (err) {
    console.warn('Using mock device data:', err);
    return MOCK.device;
  }
}

export async function fetchSlotHistory(slotId, from, to) {
  try {
    const q = new URLSearchParams({ from, to });
    const res = await fetch(base + `/api/v1/slots/${encodeURIComponent(slotId)}/history?${q.toString()}`);
    if (!res.ok) throw new Error('Bad response');
    return res.json();
  } catch (err) {
    return [];
  }
}

export async function fetchLocations() {
  try {
    const res = await fetch(base + '/api/v1/locations');
    if (!res.ok) throw new Error('Bad response');
    return res.json();
  } catch (err) {
    return [
      { id: 'tp_parking', name: 'TP Parking' },
      { id: 'bel_parking', name: 'BEL Parking' },
      { id: 'tp_ground', name: 'TP Ground' },
      { id: 'dental', name: 'Dental Parking' },
      { id: 'avenue', name: 'Avenue Parking' },
      { id: 'hotel', name: 'SRM Hotel Parking' },
    ];
  }
}

export async function postSettings(payload) {
  try {
    const res = await fetch(base + '/api/v1/settings', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
    return res.ok;
  } catch (err) {
    return false;
  }
}

const api = { fetchSlots, fetchDevice, fetchSlotHistory, fetchLocations, postSettings };
export default api;
