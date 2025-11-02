import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { NavContext } from '../App';
import Navbar from '../components/Navbar';

export default function Profile() {
  const { user, updateProfile, logout } = useContext(AuthContext);
  const { navigate } = useContext(NavContext);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [roll, setRoll] = useState(user?.roll || '');

  const save = (e) => {
    e.preventDefault();
    updateProfile({ name, email, roll });
    navigate({ name: 'home' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 relative overflow-hidden">
      <div className="fixed inset-0 bg-mesh-gradient opacity-30 pointer-events-none"></div>
      <div className="fixed top-1/4 -right-20 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none"></div>
      <div className="fixed bottom-1/4 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10">
        <Navbar />

        <div className="p-6 max-w-2xl mx-auto mt-12">
          {!user ? (
            <div className="bg-yellow-50/95 backdrop-blur-xl p-6 rounded-2xl shadow-3d border border-yellow-200 animate-slide-up">
              <div className="flex items-center gap-3">
                <span className="text-3xl">⚠️</span>
                <div>
                  <div className="font-bold text-yellow-800">Not logged in</div>
                  <div className="text-sm text-yellow-700 mt-1">Please log in to view your profile.</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-3d border border-white/20 animate-slide-up">
              <div className="mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-srm-600 to-purple-600 flex items-center justify-center text-4xl font-black text-white shadow-xl">
                    {name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black bg-gradient-to-r from-srm-600 to-purple-600 bg-clip-text text-transparent">
                      Your Profile
                    </h2>
                    <p className="text-gray-600 mt-1">Manage your account information</p>
                  </div>
                </div>
              </div>

              <form onSubmit={save} className="space-y-6">
                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white/50 transition-all duration-300 focus:outline-none focus:border-srm-500 focus:ring-4 focus:ring-srm-500/10 focus:bg-white"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white/50 transition-all duration-300 focus:outline-none focus:border-srm-500 focus:ring-4 focus:ring-srm-500/10 focus:bg-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Roll Number
                  </label>
                  <input
                    value={roll}
                    onChange={e => setRoll(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white/50 transition-all duration-300 focus:outline-none focus:border-srm-500 focus:ring-4 focus:ring-srm-500/10 focus:bg-white"
                    placeholder="Enter your roll number"
                  />
                </div>

                <div className="flex items-center justify-between pt-4 gap-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-srm-600 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    💾 Save Changes
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      navigate({ name: 'login' });
                    }}
                    type="button"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    🚪 Logout
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
                  <span className="text-2xl">ℹ️</span>
                  <div className="flex-1">
                    <div className="font-semibold text-blue-900 text-sm">Account Information</div>
                    <div className="text-xs text-blue-700 mt-1">
                      Your profile is stored locally. Make sure to save your changes before navigating away.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

