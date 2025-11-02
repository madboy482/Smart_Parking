import React from 'react';

export default function SummaryBar({ summary }) {
  const { free = 0, occupied = 0, total = 0, lastUpdated } = summary || {};
  
  const stats = [
    { label: 'Free', value: free, gradient: 'bg-gradient-success', icon: '✓', textColor: 'text-green-50' },
    { label: 'Occupied', value: occupied, gradient: 'bg-gradient-danger', icon: '●', textColor: 'text-red-50' },
    { label: 'Total', value: total, gradient: 'bg-gradient-to-r from-gray-600 to-gray-800', icon: '∑', textColor: 'text-gray-50' }
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-slide-up">
      <div className="flex flex-wrap items-center gap-3">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`
              ${stat.gradient} ${stat.textColor}
              px-5 py-2.5 rounded-xl 
              shadow-card hover:shadow-card-hover
              transform transition-all duration-300
              hover:scale-105 hover:-translate-y-1
              animate-scale-in
              relative overflow-hidden
              group
            `}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            {/* Shimmer effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-400 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer" style={{ backgroundSize: '200% 100%' }} />
            
            <div className="relative z-10 flex items-center gap-2">
              <span className="text-xl font-bold">{stat.icon}</span>
              <div>
                <div className="text-xs font-medium opacity-90 uppercase tracking-wider">{stat.label}</div>
                <div className="text-2xl font-black leading-none">{stat.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm animate-fade-in">
        <svg className="w-4 h-4 text-gray-600 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div className="text-xs text-gray-700 font-medium">
          {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Not updated'}
        </div>
      </div>
    </div>
  );
}
