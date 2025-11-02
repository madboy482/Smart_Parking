import React, { useContext } from 'react';
import { NavContext } from '../App';
import SlotContext from '../context/SlotContext';
import Navbar from '../components/Navbar';

export default function Locations() {
  const { navigate } = useContext(NavContext);
  const { slots } = useContext(SlotContext);

  const locations = [
    { id: 'tp_parking', name: 'TP Parking', slug: 'TP Parking', emoji: '🏢', color: 'from-blue-500 to-blue-600' },
    { id: 'bel_parking', name: 'BEL Parking', slug: 'BEL Parking', emoji: '🏫', color: 'from-purple-500 to-purple-600' },
    { id: 'tp_ground', name: 'TP Ground', slug: 'TP Ground', emoji: '⚽', color: 'from-green-500 to-green-600' },
    { id: 'dental', name: 'Dental Parking', slug: 'Dental Parking', emoji: '🦷', color: 'from-teal-500 to-teal-600' },
    { id: 'avenue', name: 'Avenue Parking', slug: 'Avenue Parking', emoji: '🛣️', color: 'from-orange-500 to-orange-600' },
    { id: 'hotel', name: 'SRM Hotel Parking', slug: 'SRM Hotel Parking', emoji: '🏨', color: 'from-pink-500 to-pink-600' },
  ];

  const cards = locations.map((loc, i) => {
    const total = 12 + i * 4;
    const occupied = (i * 3 + (slots?.length || 0)) % total;
    const free = total - occupied;
    return { ...loc, total, free, occupied };
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      <div className="fixed inset-0 bg-mesh-gradient opacity-40 pointer-events-none"></div>
      <div className="fixed top-20 -left-20 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
      
      <div className="relative z-10">
        <Navbar />
        
        <div className="p-6 max-w-6xl mx-auto">
          <div className="mb-8 animate-slide-up">
            <h2 className="text-4xl font-black bg-gradient-to-r from-srm-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Parking Locations
            </h2>
            <p className="text-gray-600">Select a location to view available parking slots</p>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c, idx) => (
              <button
                key={c.id}
                onClick={() => navigate({ name: 'location', locationId: c.id })}
                className="group relative p-6 rounded-2xl bg-white/90 backdrop-blur-sm shadow-card hover:shadow-3d text-left transform transition-all duration-400 hover:scale-105 hover:-translate-y-2 animate-scale-in overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${c.color} opacity-0 group-hover:opacity-10 transition-opacity duration-400`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.color} flex items-center justify-center text-3xl shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        {c.emoji}
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-800">{c.name}</div>
                        <div className="text-xs text-gray-500 font-medium">
                          {c.total} total slots
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
                    <div className="flex-1">
                      <div className="text-2xl font-black text-green-600">{c.free}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Free</div>
                    </div>
                    <div className="w-px h-10 bg-gray-200"></div>
                    <div className="flex-1">
                      <div className="text-2xl font-black text-red-600">{c.occupied}</div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Occupied</div>
                    </div>
                    <div className="flex-shrink-0">
                      <svg className="w-6 h-6 text-gray-400 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
