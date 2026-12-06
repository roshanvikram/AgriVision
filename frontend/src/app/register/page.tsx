'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, KeyRound, ArrowRight, CheckCircle2 } from 'lucide-react';
import { saveSession } from '@/lib/sentinelApi';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    org: 'Municipal Public Works Authority',
    zone: 'Northern Central Corridor',
    password: '',
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    saveSession({
      id: `USR-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      role: 'DISTRICT_OFFICER',
      organization: formData.org,
      zone: formData.zone,
      isDemo: true,
    });
    router.push('/mfa');
  };

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 items-center justify-center text-blue-400 mb-3 shadow">
          <Shield className="w-7 h-7 text-blue-400" />
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Enroll Terminal Credentials</h2>
        <p className="text-xs font-mono text-slate-400 uppercase mt-1">Bharat Sentinel Command Network</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#0A192F] py-8 px-6 sm:px-10 rounded-2xl border border-slate-800 shadow-2xl space-y-4">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Full Official Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Dr. Anandita Sharma"
                className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Official Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="anandita.s@sentinel.grid"
                className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Designated Division / Agency</label>
              <input
                type="text"
                required
                value={formData.org}
                onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">Create Password</label>
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••••••"
                className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2 mt-2"
            >
              <span>Proceed to Multi-Factor Verification</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
            Already have credentials?{' '}
            <Link href="/login" className="text-blue-400 hover:underline font-semibold">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
