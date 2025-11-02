import React, { useContext } from 'react';
import { NavContext } from '../App';
import SlotGrid from '../components/SlotGrid';
import SlotContext from '../context/SlotContext';
import SummaryBar from '../components/SummaryBar';
import Navbar from '../components/Navbar';

export default function LocationDetail({ locationId }) {
  const { navigate } = useContext(NavContext);
  const { slots } = useContext(SlotContext);

  const filtered = slots.map((s, idx) => ({ ...s, location: idx % 2 === 0 ? 'tp_parking' : 'bel_parking' }))
    .filter(s => (locationId ? s.location === locationId : true));

  const location = {
    tp_parking: { name: 'TP Parking', emoji: '🏢', color: 'from-blue-500 to-blue-600' },
    bel_parking: { name: 'BEL Parking', emoji: '🏫', color: 'from-purple-500 to-purple-600' },
    tp_ground: { name: 'TP Ground', emoji: '⚽', color: 'from-green-500 to-green-600' },
    dental: { name: 'Dental Parking', emoji: '🦷', color: 'from-teal-500 to-teal-600' },
    avenue: { name: 'Avenue Parking', emoji: '🛣️', color: 'from-orange-500 to-orange-600' },
    hotel: { name: 'SRM Hotel Parking', emoji: '🏨', color: 'from-pink-500 to-pink-600' },
  }[locationId] || { name: locationId || 'All Locations', emoji: '🅿️', color: 'from-gray-500 to-gray-600' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      <div className="fixed inset-0 bg-mesh-gradient opacity-40 pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10">
        <Navbar />
        
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header with back button */}
          <div className="mb-6 animate-slide-up">
            <button
              onClick={() => navigate({ name: 'locations' })}
              className="group flex items-center gap-2 text-gray-600 hover:text-srm-600 transition-colors mb-4"
            >
              <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
              <span className="font-medium">Back to locations</span>
            </button>
            
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${location.color} flex items-center justify-center text-4xl shadow-xl animate-bounce-subtle`}>
                {location.emoji}
              </div>
              <div>
                <h2 className="text-4xl font-black bg-gradient-to-r from-srm-600 to-purple-600 bg-clip-text text-transparent">
                  {location.name}
                </h2>
                <p className="text-gray-600 mt-1">{filtered.length} parking slots available</p>
              </div>
            </div>
          </div>

          {/* Summary bar */}
          <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <SummaryBar slots={filtered} />
          </div>

          {/* Slot grid */}
          <div className="mt-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="mb-4">
              <h3 className="text-xl font-bold text-gray-800">Parking Slots</h3>
              <p className="text-sm text-gray-500 mt-1">Click on a slot to view details or reserve</p>
            </div>
            <SlotGrid slots={filtered} />
          </div>
        </div>
      </div>
    </div>
  );
}

