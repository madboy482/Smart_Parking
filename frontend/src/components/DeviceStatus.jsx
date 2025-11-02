import React from 'react';

export default function DeviceStatus({ device }) {
  if (!device) return null;
  const online = device.online;
  
  return (
    <div className="group flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-card hover:shadow-glow-green transition-all duration-300 border border-gray-100 hover:border-green-200">
      <div className="relative">
        <div className={`w-4 h-4 rounded-full ${online ? 'bg-gradient-to-br from-green-400 to-green-600 shadow-glow-green' : 'bg-gray-400'} transition-all duration-300`} aria-hidden />
        {online && (
          <>
            <div className="absolute inset-0 w-4 h-4 rounded-full bg-green-400 animate-ping opacity-75"></div>
            <div className="absolute inset-0 w-4 h-4 rounded-full bg-green-400 animate-pulse"></div>
          </>
        )}
      </div>
      <div className="flex-1 text-sm">
        <div className="font-bold text-gray-800 group-hover:text-srm-600 transition-colors">
          {device.id}
        </div>
        <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
          {online ? (
            <>
              <span className="font-semibold text-green-600">● Online</span>
              <span className="text-gray-400">·</span>
              <span>🕐 {new Date(device.lastSeen).toLocaleTimeString()}</span>
            </>
          ) : (
            <span className="text-gray-400">○ Offline</span>
          )}
        </div>
      </div>
      <div className={`px-3 py-1 rounded-lg text-xs font-bold transition-all duration-300 ${
        online 
          ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg' 
          : 'bg-gray-200 text-gray-600'
      }`}>
        {online ? 'ACTIVE' : 'IDLE'}
      </div>
    </div>
  );
}

