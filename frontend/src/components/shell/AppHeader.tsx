'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Shield, Bell, Search, User, LogOut, ChevronDown, 
  Activity, CheckCircle2, AlertTriangle, RefreshCw, X 
} from 'lucide-react';
import { UserSession } from '@/types/sentinel';
import { getStoredSession, clearSession, getNotifications, DEMO_USERS, saveSession } from '@/lib/sentinelApi';

export function AppHeader({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const s = getStoredSession() || DEMO_USERS.SYSTEM_ADMIN;
    setSession(s);
    getNotifications().then(setNotifications).catch(() => {});

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setShowSearchModal(true);
      }
      if (e.key === 'Escape') {
        setShowSearchModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    clearSession();
    router.push('/login');
  };

  const handleSwitchRole = (newRole: any) => {
    const user = DEMO_USERS[newRole as keyof typeof DEMO_USERS];
    saveSession(user);
    setSession(user);
    setShowProfileMenu(false);
    window.location.reload();
  };

  return (
    <>
      <header className="bg-[#0A192F] border-b border-slate-800 text-slate-100 sticky top-0 z-40">
        
        {/* Subtle Concept Prototype Banner */}
        <div className="py-1 px-4 text-center bg-[#06101E] border-b border-slate-800 text-[10px] text-slate-400 flex items-center justify-center gap-2 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
          <span className="font-semibold text-amber-400/90 tracking-wider">CONCEPT PROTOTYPE</span>
          <span className="text-slate-600">—</span>
          <span>NOT AN OFFICIAL GOVERNMENT SYSTEM • EVALUATION ENVIRONMENT</span>
        </div>

        <div className="h-14 px-4 sm:px-6 flex items-center justify-between">
          
          {/* Left Brand Area */}
          <div className="flex items-center gap-3">
            <Link href="/app/overview" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <Shield className="w-4 h-4 text-blue-400" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-2">
                  <span className="font-bold tracking-tight text-sm text-white">BHARAT SENTINEL</span>
                  <span className="text-[9px] bg-blue-950 text-blue-300 border border-blue-800/80 px-1.5 py-0.2 rounded font-mono font-medium">COMMAND GRID</span>
                </div>
                <p className="text-[9px] text-slate-400 tracking-wider uppercase font-medium">National Infrastructure Intelligence</p>
              </div>
            </Link>
          </div>

          {/* Center: Global Search Bar with `/` shortcut */}
          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <button
              onClick={() => setShowSearchModal(true)}
              className="w-full bg-[#06101E] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-400 flex items-center justify-between hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-slate-500" />
                <span>Search Incidents, Assets, Corridors, Knowledge...</span>
              </div>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">
                /
              </kbd>
            </button>
          </div>

          {/* Right Header Status & Controls */}
          <div className="flex items-center gap-3">
            
            {/* System Grid Telemetry Status */}
            <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-300">GRID: ONLINE</span>
              <span className="text-slate-600">|</span>
              <span className="text-blue-400">ARCHIVE 2 INGESTED</span>
            </div>

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 relative transition-colors"
                title="Alert Notifications"
              >
                <Bell className="w-4 h-4" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                )}
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#0A192F] border border-slate-700 rounded-xl shadow-2xl py-2 z-50 text-xs">
                  <div className="px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-white font-mono uppercase text-[11px]">Grid Alerts & Notices</span>
                    <span className="text-[10px] text-blue-400 font-mono">Real-Time Feed</span>
                  </div>
                  <div className="divide-y divide-slate-800/80 max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <Link
                        key={n.id}
                        href={n.link}
                        onClick={() => setShowNotifications(false)}
                        className={`block p-3 hover:bg-slate-800/50 transition-colors ${!n.read ? 'bg-blue-950/20' : ''}`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px] mb-0.5">
                          <span className={n.category.includes('Critical') ? 'text-red-400 font-bold' : 'text-blue-400'}>
                            {n.category}
                          </span>
                          <span className="text-slate-500">{n.time}</span>
                        </div>
                        <p className="text-slate-200 text-xs font-medium">{n.title}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Role & User Profile Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors text-left"
              >
                <div className="w-6 h-6 rounded bg-blue-600/30 text-blue-300 flex items-center justify-center font-bold text-xs">
                  {session?.name ? session.name[0] : 'U'}
                </div>
                <div className="hidden sm:block">
                  <div className="text-[11px] font-semibold text-white leading-none">{session?.name || 'Officer'}</div>
                  <div className="text-[9px] font-mono text-blue-400 mt-0.5 leading-none">
                    {session?.role || 'SYSTEM_ADMIN'}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-[#0A192F] border border-slate-700 rounded-xl shadow-2xl p-3 z-50 text-xs space-y-3">
                  <div className="pb-2 border-b border-slate-800">
                    <p className="font-bold text-white">{session?.name}</p>
                    <p className="text-slate-400 font-mono text-[10px]">{session?.email}</p>
                    <div className="mt-1 inline-block px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800 font-mono text-[10px]">
                      Role: {session?.role}
                    </div>
                  </div>

                  {/* Switch Demo Role dynamically for hackathon evaluation */}
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold block mb-1.5">
                      Switch Role (Evaluation Sandbox)
                    </span>
                    <div className="grid grid-cols-1 gap-1">
                      {(['SYSTEM_ADMIN', 'DISTRICT_OFFICER', 'ZONE_OFFICER', 'FIELD_INSPECTOR', 'VIEW_ONLY'] as const).map((r) => (
                        <button
                          key={r}
                          onClick={() => handleSwitchRole(r)}
                          className={`text-left px-2.5 py-1.5 rounded font-mono text-[10px] flex items-center justify-between ${
                            session?.role === r ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          <span>{r}</span>
                          {session?.role === r && <CheckCircle2 className="w-3 h-3" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                    <Link
                      href="/app/settings"
                      onClick={() => setShowProfileMenu(false)}
                      className="text-slate-400 hover:text-white text-[11px]"
                    >
                      Terminal Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-red-400 hover:text-red-300 flex items-center gap-1 font-mono text-[11px]"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Disconnect</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Global Command Search Modal */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
          <div className="bg-[#0A192F] border border-slate-700 rounded-2xl max-w-2xl w-full p-4 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
              <Search className="w-5 h-5 text-blue-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID (e.g. INC-2026-9101, ASSET-ND-401), keyword, or corridor..."
                className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm font-mono"
              />
              <button
                onClick={() => setShowSearchModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="text-[10px] font-mono text-slate-400 uppercase font-semibold">Quick Jump Suggestions</div>
              {[
                { title: 'Yamuna Basin Drainage Culvert #12', type: 'Critical Asset', href: '/app/overview' },
                { title: 'INC-2026-9101 — Severe Culvert Siltation & Flood Vector', type: 'Critical Incident', href: '/app/incidents' },
                { title: 'Archive 2 Canonical Ingestion Explorer (175k Samples)', type: 'Canonical Dataset', href: '/app/dataset' },
                { title: 'What-If Intervention Simulator (Monte Carlo)', type: 'Predictive Tool', href: '/app/simulation' },
                { title: 'Sentinel AI Command Centre (Multi-Agent Trace)', type: 'Agent Console', href: '/app/ai-command' },
                { title: 'Mobile-First Field Incident Intake Portal', type: 'Field Operations', href: '/app/field' },
                { title: 'Before/After Computer Vision Verification', type: 'Resolution Audit', href: '/app/verification' },
              ]
                .filter(item => !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.type.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setShowSearchModal(false)}
                    className="p-2.5 rounded-lg bg-[#06101E] hover:bg-slate-800 border border-slate-800/80 flex items-center justify-between transition-colors"
                  >
                    <span className="text-slate-200 font-medium">{item.title}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-blue-400 border border-slate-700">
                      {item.type}
                    </span>
                  </Link>
                ))}
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>Press ESC to close</span>
              <span>Bharat Sentinel Global Telemetry Bus</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
