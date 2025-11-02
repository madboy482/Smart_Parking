import React, { useState } from 'react';

export default function SlotCard({ slot, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const isFree = slot.status === 'free';
  const bgClass = isFree ? 'bg-gradient-success' : 'bg-gradient-danger';

  return (
    <button
      onClick={() => onClick?.(slot.id)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        group relative w-full text-left p-6 rounded-2xl 
        ${bgClass} text-white 
        transition-all duration-400 ease-out 
        ${isHovered ? 'shadow-3d scale-105 -translate-y-2' : 'shadow-card'}
        ${isHovered && isFree ? 'shadow-glow-green' : ''}
        ${isHovered && !isFree ? 'shadow-glow-red' : ''}
        focus:outline-none focus:ring-4 focus:ring-srm/40
        overflow-hidden
        animate-scale-in
      `}
      aria-pressed={slot.status === 'occupied'}
      aria-label={`${slot.label} is ${slot.status}`}
    >
      {/* Animated background shimmer */}
      <div className={`
        absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-400
        bg-gradient-to-r from-transparent via-white to-transparent
        ${isHovered ? 'animate-shimmer' : ''}
      `} style={{ backgroundSize: '200% 100%' }} />
      
      {/* Status indicator pulse */}
      <div className={`
        absolute top-3 right-3 w-3 h-3 rounded-full
        ${isFree ? 'bg-green-200' : 'bg-red-200'}
        ${isFree ? 'animate-pulse-slow' : ''}
      `} />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="text-base font-bold tracking-wide">{slot.label}</div>
            <div className="text-xs opacity-90 mt-1.5 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {new Date(slot.lastUpdated).toLocaleTimeString()}
            </div>
          </div>
          <div className={`
            px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider
            ${isFree ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
            transform transition-transform duration-300
            ${isHovered ? 'scale-110' : ''}
          `}>
            {slot.status}
          </div>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <div className="text-4xl font-black leading-none bg-gradient-to-br from-white to-white/70 bg-clip-text">
              {slot.distanceCm}<span className="text-2xl ml-1">cm</span>
            </div>
            <div className="text-xs opacity-80 mt-1 uppercase tracking-wide">Distance</div>
          </div>
          <div className={`
            w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm
            flex items-center justify-center
            transform transition-all duration-300
            ${isHovered ? 'rotate-12 scale-110 bg-white/30' : ''}
            shadow-lg
          `}>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 13l2-4h13l2 4v5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="7" cy="18" r="1" />
              <circle cx="17" cy="18" r="1" />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}
