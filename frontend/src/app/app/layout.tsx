'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Shield, BarChart3, History, Layers, Bot, 
  Globe, Zap, TrendingUp, Sliders
} from 'lucide-react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [language, setLanguage] = useState<'en' | 'ta' | 'hi'>('en');

  // Exact navigation requested in Section 5
  const navItems = [
    { label: 'Overview', href: '/?tab=landing' },
    { label: 'Intelligence', href: '/app/overview' },
    { label: 'Incidents', href: '/app/incidents' },
    { label: 'Predictive', href: '/app/predictive' },
    { label: 'Digital Twin', href: '/app/digital-twin' },
    { label: 'Operations', href: '/app/field' },
    { label: 'Sentinel AI', href: '/app/ai-command' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex flex-col font-sans selection:bg-green-100 selection:text-green-900 text-slate-800">
      
      {/* Approved Light Header (Section 5) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        
        {/* Subtle Institutional Prototype Disclaimer Banner */}
        <div className="py-1 px-4 text-center flex items-center justify-center gap-2 bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="font-semibold text-slate-700 tracking-wider uppercase text-[10px]">Concept Prototype</span>
          <span className="text-slate-400">—</span>
          <span>National Infrastructure Intelligence Grid • Decision Support & Research Prototype</span>
        </div>

        <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo & Name */}
            <Link 
              href="/"
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white shadow-sm shadow-green-800/20 group-hover:scale-105 transition-transform border border-green-700/50">
                <Shield className="w-5 h-5 text-green-300" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg text-slate-900 tracking-tight">BHARAT SENTINEL</span>
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-green-100 text-green-800 border border-green-200">AI</span>
                </div>
                <p className="text-[11px] text-slate-500 hidden sm:block font-medium">National Infrastructure Intelligence Grid</p>
              </div>
            </Link>

            {/* Navigation Items */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = item.href === '/app/overview' 
                  ? pathname === '/app/overview'
                  : pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-green-50 text-green-800 border border-green-200 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Demo / Analyze Incident button, Language selector, and AI status */}
            <div className="flex items-center gap-2.5">
              {/* Demo / Analyze Incident Button */}
              <Link
                href="/?tab=scanner"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors shadow-xs cursor-pointer"
                title="Demo / Analyze Infrastructure Incident"
              >
                <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                <span>Demo / Analyze Incident</span>
              </Link>

              {/* Language Selector */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
                <Globe className="w-3.5 h-3.5 text-slate-500 ml-1" />
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded transition-colors ${
                    language === 'en' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('ta')}
                  className={`px-2 py-1 rounded transition-colors ${
                    language === 'ta' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="தமிழ்"
                >
                  தமிழ்
                </button>
                <button
                  onClick={() => setLanguage('hi')}
                  className={`px-2 py-1 rounded transition-colors ${
                    language === 'hi' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                  title="हिन्दी"
                >
                  हिन्दी
                </button>
              </div>

              {/* AI Online Status */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 border border-green-200 text-green-900 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[11px]">AI Online</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Content Workspace - Preserved Light Design System */}
      <main className="flex-1 w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
