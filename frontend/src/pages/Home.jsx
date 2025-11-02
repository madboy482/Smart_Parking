import React, { useContext } from 'react';
import Navbar from '../components/Navbar';
import SummaryBar from '../components/SummaryBar';
import SlotGrid from '../components/SlotGrid';
import DeviceStatus from '../components/DeviceStatus';
import SlotContext from '../context/SlotContext';

export default function Home() {
  const { slots, device, lastUpdated } = useContext(SlotContext);

  const summary = {
    free: slots.filter(s => s.status === 'free').length,
    occupied: slots.filter(s => s.status === 'occupied').length,
    total: slots.length,
    lastUpdated
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="fixed inset-0 bg-mesh-gradient opacity-40 pointer-events-none"></div>
      
      {/* Floating orbs */}
      <div className="fixed top-20 -left-20 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div className="fixed bottom-20 -right-20 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10">
        <Navbar />
        
        <div className="p-6 max-w-7xl mx-auto">
          <div className="mt-4 mb-6">
            <SummaryBar summary={summary} />
          </div>

          <main>
            <SlotGrid slots={slots} />
          </main>

          <footer className="mt-8 flex items-center justify-end">
            <DeviceStatus device={device} />
          </footer>
        </div>
      </div>
    </div>
  );
}
