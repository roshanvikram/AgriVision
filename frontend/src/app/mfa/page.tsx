'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, KeyRound, Smartphone, CheckCircle2 } from 'lucide-react';

export default function MFAPage() {
  const router = useRouter();
  const [token, setToken] = useState('');

  const handleMFA = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/app/overview');
  };

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 items-center justify-center text-blue-400 mb-3 shadow">
          <Shield className="w-7 h-7 text-blue-400" />
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Multi-Factor Gateway</h2>
        <p className="text-xs font-mono text-slate-400 uppercase mt-1">Hardware / App Authenticator</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#0A192F] py-8 px-6 sm:px-10 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center gap-3 p-3.5 rounded-lg bg-blue-950/60 border border-blue-800/80">
            <Smartphone className="w-6 h-6 text-blue-400 shrink-0" />
            <p className="text-xs text-slate-300">
              Enter the time-based rotating key from your authenticator app (TOTP).
            </p>
          </div>

          <form onSubmit={handleMFA} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1">6-Digit Security Token</label>
              <input
                type="text"
                required
                maxLength={6}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="492 108"
                className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2.5 text-center text-lg font-mono font-bold tracking-widest text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-lg transition-colors"
            >
              Confirm Terminal Token
            </button>
          </form>

          <div className="text-center text-[11px] text-slate-500 font-mono">
            Evaluating in Demo Sandbox: Any input proceeds directly to Command Center.
          </div>
        </div>
      </div>
    </div>
  );
}
