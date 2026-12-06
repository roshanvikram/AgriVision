'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Shield, BarChart3, History, Layers, Bot, ShieldCheck, 
  Globe, Zap, Activity, TrendingUp, AlertTriangle, Compass, 
  Sliders, Database, User, LogOut, ChevronDown
} from 'lucide-react';
import { Language, translations } from '@/lib/i18n';
import { getStoredSession, clearSession } from '@/lib/sentinelApi';
import { UserSession } from '@/types/sentinel';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  language,
  setLanguage,
  onOpenDemo,
}) => {
  const t = translations[language];
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    setSession(getStoredSession());
    const handleStorageChange = () => setSession(getStoredSession());
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    clearSession();
    setSession(null);
  };

  // Specific navigation items aligned with Section 5 & full i18n
  const navItems = [
    { id: 'landing', label: t.navOverview, icon: Compass },
    { id: 'dashboard', label: t.navDashboard, icon: BarChart3 },
    { id: 'history', label: t.navHistory, icon: History },
    { id: 'predictive', label: t.navPredictive, icon: TrendingUp },
    { id: 'crops', label: t.navCrops, icon: Layers },
    { id: 'field', label: t.navOperations, icon: Sliders },
    { id: 'assistant', label: t.navAssistant, icon: Bot },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Subtle Institutional Prototype Disclaimer Banner */}
      <div className="py-1 px-4 text-center flex items-center justify-center gap-2 bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0"></span>
        <span className="font-semibold text-slate-700 tracking-wider uppercase text-[10px] shrink-0">{t.conceptPrototype}</span>
        <span className="text-slate-400">—</span>
        <span className="truncate">{t.prototypeDisclaimer}</span>
      </div>

      <div className="w-full max-w-[1650px] mx-auto px-3 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 gap-2">
          
          {/* Brand Logo & Name */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            onClick={() => setCurrentTab('landing')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white shadow-sm shadow-green-800/20 group-hover:scale-105 transition-transform border border-green-700/50">
              <Shield className="w-4.5 h-4.5 text-green-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg text-slate-900 tracking-tight leading-none">{t.appName}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-green-100 text-green-800 border border-green-200 leading-none">AI</span>
              </div>
              <p className="text-[10px] text-slate-500 hidden md:block font-medium truncate max-w-[200px] leading-tight mt-0.5">{t.appTagline}</p>
            </div>
          </div>

          {/* Navigation Items (Properly proportioned) */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-green-50 text-green-800 border border-green-200 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-green-700' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Demo / Analyze Incident button, Language selector, Auth, and AI status */}
          <div className="flex items-center gap-2 shrink-0">
            
            {/* Quick Demo Scan Button */}
            <button
              onClick={onOpenDemo}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors shadow-xs cursor-pointer shrink-0"
              title="Demo / Analyze Verified Incident"
            >
              <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
              <span>{t.demoIncidentBtn}</span>
            </button>

            {/* Language Selector (ENG / TAM / HIN) */}
            <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium shrink-0">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${
                  language === 'en' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
                title="English"
              >
                ENG
              </button>
              <button
                onClick={() => setLanguage('ta')}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${
                  language === 'ta' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
                title="தமிழ் (Tamil)"
              >
                TAM
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`px-2 py-1 rounded transition-all cursor-pointer ${
                  language === 'hi' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
                title="हिन्दी (Hindi)"
              >
                HIN
              </button>
            </div>

            {/* Authentication Portal Link / Session Badge */}
            {session ? (
              <div className="flex items-center gap-1.5 pl-2 pr-1.5 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs shadow-2xs shrink-0">
                <div className="w-6 h-6 rounded-full bg-green-800 text-white font-bold text-[10px] flex items-center justify-center">
                  {session.name ? session.name[0] : 'O'}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="font-bold text-slate-900 text-[11px] leading-tight truncate max-w-[100px]">{session.name}</div>
                  <div className="text-[9px] text-slate-500 font-mono leading-tight truncate max-w-[100px]">{session.role}</div>
                </div>
                <button
                  onClick={handleLogout}
                  title={t.signOutBtn}
                  className="p-1 text-slate-400 hover:text-red-600 transition-colors ml-0.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors shadow-2xs cursor-pointer shrink-0"
                title={t.signInBtn}
              >
                <User className="w-3.5 h-3.5 text-slate-500" />
                <span>{t.signInBtn}</span>
              </Link>
            )}

            {/* AI Online Status */}
            <div className="hidden 2xl:flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-50 border border-green-200 text-green-900 text-xs font-semibold shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[11px]">{t.aiOnline}</span>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
