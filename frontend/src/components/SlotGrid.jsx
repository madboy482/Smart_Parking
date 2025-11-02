import React from 'react';
import SlotCard from './SlotCard';

export default function SlotGrid({ slots, onSlotClick }) {
  if (!slots || slots.length === 0) return (
    <div className="p-6 text-center text-sm text-gray-500">No slots available — connect your ESP32 or check backend.</div>
  );

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {slots.map(s => (
        <SlotCard key={s.id} slot={s} onClick={onSlotClick} />
      ))}
    </div>
  );
}
