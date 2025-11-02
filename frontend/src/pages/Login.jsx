import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { NavContext } from '../App';
import { ToastContext } from '../context/ToastContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const { navigate } = useContext(NavContext);
  const { success } = useContext(ToastContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [roll, setRoll] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await login({ name, email, roll });
    success(`Welcome, ${name}!`);
    navigate({ name: 'home' });
  };

  const skipLogin = () => {
    // Create a guest user
    login({ name: 'Guest User', email: 'guest@srmist.edu.in', roll: 'GUEST' });
    navigate({ name: 'home' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-30"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      
      <form 
        onSubmit={submit} 
        className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-3d animate-scale-in border border-white/50"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-primary text-white text-3xl font-bold shadow-glow-sm mb-4">
            S
          </div>
          <h2 className="text-2xl font-black bg-gradient-to-r from-srm-600 to-purple-600 bg-clip-text text-transparent">
            Student Portal
          </h2>
          <p className="text-sm text-gray-600 mt-1">Create your profile or sign in</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input
              required
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-srm-500 focus:ring-4 focus:ring-srm-100 transition-all outline-none"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-srm-500 focus:ring-4 focus:ring-srm-100 transition-all outline-none"
              placeholder="your.email@srmist.edu.in"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Roll Number</label>
            <input
              value={roll}
              onChange={e => setRoll(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-srm-500 focus:ring-4 focus:ring-srm-100 transition-all outline-none"
              placeholder="RA1234567890123"
            />
          </div>
        </div>

        <div className="flex items-center justify-between mt-8 gap-3">
          <button
            type="submit"
            className="flex-1 px-6 py-3.5 rounded-xl bg-gradient-primary text-white font-bold shadow-card hover:shadow-glow-sm transform hover:scale-105 transition-all duration-300"
          >
            Continue →
          </button>
          <button
            type="button"
            onClick={skipLogin}
            className="px-6 py-3.5 rounded-xl text-gray-600 font-semibold hover:bg-gray-100 transition-all duration-200"
          >
            Skip
          </button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-6">
          By continuing, you agree to use this service for parking management at SRM.
        </p>
      </form>
    </div>
  );
}
