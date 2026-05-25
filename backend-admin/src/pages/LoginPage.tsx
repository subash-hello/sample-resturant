import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Login failed');
      } else {
        login(data.token);
      }
    } catch {
      setError('Cannot connect to server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 relative overflow-hidden font-sans">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 blur-[180px] rounded-full animate-pulse transition-all duration-1000" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Branding Section */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-tr from-red-600 to-orange-500 rounded-[2rem] shadow-2xl shadow-red-900/30 flex items-center justify-center mx-auto mb-6 transform hover:rotate-6 transition-transform duration-500">
            <span className="text-white font-bold italic text-4xl font-serif leading-none pt-2">R</span>
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">ROYAL <span className="text-orange-500">SPICE</span></h1>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 bg-white/10"></div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em]">Administrator</p>
            <div className="h-px w-8 bg-white/10"></div>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-[#0F0F0F] border border-white/5 rounded-[2.5rem] p-10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl relative">
          <div className="absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
          
          <h2 className="text-xl font-bold text-white mb-8 tracking-tight">System Authentication</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Secure Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@royalspice.com"
                className="w-full bg-white/5 border border-white/5 text-white rounded-2xl px-6 py-4 text-sm outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 placeholder-gray-800 font-medium"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Access Token</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/5 text-white rounded-2xl px-6 py-4 text-sm outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300 placeholder-gray-800 font-medium"
              />
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl px-5 py-3.5 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white font-black rounded-2xl py-4.5 text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-xl shadow-red-900/30 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98] mt-4"
            >
              {loading ? 'Authenticating...' : 'Establish Connection'}
            </button>
          </form>

          <div className="mt-10 flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity duration-500">
            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Master Credentials</p>
            <div className="flex gap-4">
              <code className="text-[10px] text-gray-500 bg-black/40 px-2 py-1 rounded">admin@royalspice.com</code>
              <code className="text-[10px] text-gray-500 bg-black/40 px-2 py-1 rounded">admin123</code>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-[10px] text-gray-700 font-bold uppercase tracking-[0.4em] mt-12">
          &copy; 2026 Royal Spice &bull; Internal Access Only
        </p>
      </div>
    </div>
  );
}
