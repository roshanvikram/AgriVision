'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, ChevronRight, Activity, Globe, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export function PublicHeader() {
  const pathname = usePathname();
  const [lang, setLang] = useState<'en' | 'ta' | 'hi'>('en');

  const navLinks = [
    { name: 'Overview', href: '/' },
    { name: 'Technology', href: '/#technology' },
    { name: 'Intelligence', href: '/#intelligence' },
    { name: 'Capabilities', href: '/#capabilities' },
    { name: 'Security', href: '/#security' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Subtle Institutional Prototype Disclaimer */}
      <div className="py-1 px-4 text-center flex items-center justify-center gap-2 bg-slate-50 border-b border-slate-200/80 text-[11px] text-slate-500">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
        <span className="font-semibold text-slate-700 tracking-wider uppercase text-[10px]">Concept Prototype</span>
        <span className="text-slate-400">—</span>
        <span>Not an Official Government System • Decision-Support & Multimodal Research Architecture</span>
      </div>

      <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-800 to-teal-950 flex items-center justify-center text-white shadow-sm shadow-emerald-900/10 group-hover:scale-105 transition-transform border border-emerald-700/40">
            <Shield className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-slate-900 tracking-tight">BHARAT SENTINEL</span>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">AI</span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block font-medium">National Infrastructure Intelligence Grid</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'text-emerald-900 bg-emerald-50/80 border border-emerald-200/70'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: System Online, Language, Enter Sentinel */}
        <div className="flex items-center gap-2.5">
          {/* Header Status: AI System Online */}
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>AI SYSTEM ONLINE</span>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded transition-colors ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('ta')}
              className={`px-2 py-1 rounded transition-colors ${
                lang === 'ta' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="தமிழ்"
            >
              தமிழ்
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`px-2 py-1 rounded transition-colors ${
                lang === 'hi' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="हिन्दी"
            >
              हिन्दी
            </button>
          </div>

          {/* Enter Sentinel Primary Action Button */}
          <Link
            href="/login?demo=true"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all active:scale-[0.99] border border-emerald-700/50"
          >
            <span>Enter Sentinel</span>
            <ArrowRight className="w-4 h-4 text-emerald-200" />
          </Link>
        </div>
      </div>
    </header>
  );
}
