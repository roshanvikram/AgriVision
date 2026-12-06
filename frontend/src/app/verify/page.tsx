'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, KeyRound, CheckCircle2 } from 'lucide-react';

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const handleChange = (index: number, val: string) => {
    if (val.length > 1) val = val[val.length - 1];
    const newCode = [...code];
    newCode[index] = val;
    setCode(newCode);

    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/app/overview');
  };

  return (
    <div className="min-h-screen bg-[#071120] text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/40 items-center justify-center text-blue-400 mb-3 shadow">
          <Shield className="w-7 h-7 text-blue-400" />
        </Link>
        <h2 className="text-2xl font-extrabold text-white">Terminal Verification</h2>
        <p className="text-xs font-mono text-slate-400 uppercase mt-1">One-Time Security Passcode</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#0A192F] py-8 px-6 sm:px-10 rounded-2xl border border-slate-800 shadow-2xl space-y-6 text-center">
          <p className="text-slate-400 text-xs">
            Enter the 6-digit cryptographic verification key dispatched to your terminal session.
          </p>

          <form onSubmit={handleVerify} className="space-y-6">
            <div className="flex justify-center gap-2">
              {code.map((digit, i) => (
                <input
                  key={i}
                  id={`otp-${i}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  className="w-11 h-12 text-center text-lg font-mono font-bold bg-[#06101E] border border-slate-800 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-lg shadow-lg transition-colors"
            >
              Verify & Enter Grid
            </button>
          </form>

          <div className="text-[11px] text-slate-500 font-mono">
            Demo bypass key: Any 6 digits will validate.
          </div>
        </div>
      </div>
    </div>
  );
}
