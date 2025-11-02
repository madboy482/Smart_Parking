import React, { useContext } from 'react';
import SlotContext from '../context/SlotContext';
import { AuthContext } from '../context/AuthContext';
import { NavContext } from '../App';

export default function Navbar() {
  const { lastUpdated, refresh } = useContext(SlotContext);
  const { user, logout } = useContext(AuthContext);
  const { navigate } = useContext(NavContext);

  const navLinks = [
    { label: 'Locations', route: 'locations', icon: '📍' },
    { label: 'Dashboard', route: 'home', icon: '🏠' }
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-white/70 border-b border-gray-200/50 shadow-sm animate-slide-up">
      <div className="flex items-center justify-between py-4 px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white font-bold text-xl shadow-glow-sm">
              S
            </div>
            <div>
              <div className="text-xl font-black bg-gradient-to-r from-srm-600 to-srm-500 bg-clip-text text-transparent">
                Smart Parking
              </div>
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">SRM Institute</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2 ml-6">
            {navLinks.map(link => (
              <button
                key={link.route}
                onClick={() => navigate({ name: link.route })}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-srm-50 hover:text-srm-600 transition-all duration-200 hover:scale-105"
              >
                <span className="mr-1">{link.icon}</span>
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={refresh}
            title="Refresh snapshot"
            className="p-2.5 rounded-xl bg-gradient-to-br from-srm-500 to-srm-600 text-white hover:shadow-glow-sm transform hover:scale-110 transition-all duration-300 hover:rotate-180"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-3-6.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 text-xs text-gray-600">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow"></div>
            <span className="font-medium">
              {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'Live'}
            </span>
          </div>

          {user ? (
            <div className="flex items-center gap-2 pl-3 border-l border-gray-300">
              <div className="hidden sm:block text-right mr-2">
                <div className="text-sm font-semibold text-gray-800">{user.name}</div>
                <div className="text-[10px] text-gray-500">{user.roll || 'Student'}</div>
              </div>
              <button
                onClick={() => navigate({ name: 'profile' })}
                className="w-9 h-9 rounded-full bg-gradient-primary text-white font-bold flex items-center justify-center hover:shadow-glow-sm transform hover:scale-110 transition-all duration-300"
              >
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate({ name: 'login' });
                }}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                title="Logout"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate({ name: 'login' })}
              className="px-5 py-2 rounded-xl bg-gradient-primary text-white font-semibold shadow-card hover:shadow-glow-sm transform hover:scale-105 transition-all duration-300"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
