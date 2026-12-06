'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, KeyRound, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 items-center justify-center text-blue-400 mb-3 shadow">
          <Shield className="w-7 h-7 text-blue-400" />
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Reset Terminal Access</h2>
        <p className="text-xs font-mono text-slate-400 uppercase mt-1">Institutional Credential Recovery</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#0A192F] py-8 px-6 sm:px-10 rounded-2xl border border-slate-800 shadow-2xl space-y-4">
          {sent ? (
            <div className="text-center space-y-3 py-4">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold text-white">Recovery Token Dispatched</h3>
              <p className="text-slate-400 text-xs">
                A password reset token has been issued to <span className="font-mono text-blue-300">{email}</span>. Please verify with your nodal network administrator.
              </p>
              <Link href="/login" className="inline-block pt-2 text-xs font-semibold text-blue-400 hover:underline">
                Return to Institutional Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <p className="text-slate-400 text-xs leading-relaxed">
                Provide your registered official or departmental address to receive recovery instructions.
              </p>
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">Official Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="officer@sentinel.grid"
                  className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 font-mono text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-lg transition-colors"
              >
                Send Recovery Instructions
              </button>

              <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
                <Link href="/login" className="text-blue-400 hover:underline">
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
