'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Shield, KeyRound, Lock, User, Building, Mail, 
  CheckCircle2, ArrowRight, ShieldCheck, Globe, Sparkles 
} from 'lucide-react';
import { DEMO_USERS, saveSession, getStoredSession } from '@/lib/sentinelApi';
import { UserRole } from '@/types/sentinel';
import { Language, translations } from '@/lib/i18n';

export default function LoginPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  const [activeAuthTab, setActiveAuthTab] = useState<'login' | 'register'>('login');
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('officer@sentinel.grid');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');
  const [selectedRole, setSelectedRole] = useState<UserRole>('DISTRICT_OFFICER');
  const [rememberDevice, setRememberDevice] = useState(true);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regDept, setRegDept] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<UserRole>('FIELD_INSPECTOR');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleStandardLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const user = DEMO_USERS[selectedRole];
      saveSession(user);
      router.push('/?tab=dashboard');
    }, 400);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const newUser = {
        id: `user-${Date.now()}`,
        name: regName || 'Officer J. K. Sharma',
        email: regEmail || 'officer.dept@sentinel.grid',
        role: regRole,
        organization: regDept || 'Municipal Infrastructure Command',
        zone: 'Ward 18 Central',
        isDemo: true
      };
      saveSession(newUser);
      setSuccessMsg(language === 'ta' ? 'கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது!' : language === 'hi' ? 'खाता सफलतापूर्वक बनाया गया!' : 'Account registered successfully!');
      setTimeout(() => {
        router.push('/?tab=dashboard');
      }, 500);
    }, 400);
  };

  const handleQuickRole = (role: UserRole) => {
    const user = DEMO_USERS[role];
    saveSession(user);
    router.push('/?tab=dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex flex-col justify-between font-sans selection:bg-green-100 selection:text-green-900">
      
      {/* Top Disclaimer Banner */}
      <div className="py-1 px-4 text-center flex items-center justify-center gap-2 bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0"></span>
        <span className="font-semibold text-slate-700 tracking-wider uppercase text-[10px] shrink-0">{t.conceptPrototype}</span>
        <span className="text-slate-400">—</span>
        <span className="truncate">{t.prototypeDisclaimer}</span>
      </div>

      {/* Header Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center text-white shadow-sm shadow-green-800/20 group-hover:scale-105 transition-transform border border-green-700/50">
              <Shield className="w-4.5 h-4.5 text-green-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight leading-none">{t.appName}</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-green-100 text-green-800 border border-green-200 leading-none">AI</span>
              </div>
              <p className="text-[10px] text-slate-500 hidden sm:block font-medium">{t.appTagline}</p>
            </div>
          </Link>

          {/* Language Selector (ENG / TAM / HIN) */}
          <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-medium">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                language === 'en' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ENG
            </button>
            <button
              onClick={() => setLanguage('ta')}
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                language === 'ta' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              TAM
            </button>
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2 py-1 rounded transition-all cursor-pointer ${
                language === 'hi' ? 'bg-green-800 text-white shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              HIN
            </button>
          </div>
        </div>
      </header>

      {/* Main Content: Card in approved UI Structure */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 flex items-center justify-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-start">
          
          {/* Left Column: Context & Overview */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-900 text-xs font-semibold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-green-700 shrink-0" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {t.loginPageTitle}
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed">
              {t.loginPageSubtitle}
            </p>

            {/* Quick 1-Click Role Switcher */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                {t.quickLoginTitle}
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleQuickRole('DISTRICT_OFFICER')}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all text-left group cursor-pointer"
                >
                  <span className="font-bold text-slate-900 block group-hover:text-green-900">{t.roleDistrictOfficer}</span>
                  <span className="text-[10px] text-slate-500 font-mono">IAS • Clearance 4</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickRole('ZONE_OFFICER')}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all text-left group cursor-pointer"
                >
                  <span className="font-bold text-slate-900 block group-hover:text-green-900">{t.roleZonalEngineer}</span>
                  <span className="text-[10px] text-slate-500 font-mono">Ward 18 Lead</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickRole('FIELD_INSPECTOR')}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all text-left group cursor-pointer"
                >
                  <span className="font-bold text-slate-900 block group-hover:text-green-900">{t.roleFieldInspector}</span>
                  <span className="text-[10px] text-slate-500 font-mono">Field Ops Unit</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickRole('SYSTEM_ADMIN')}
                  className="p-2.5 rounded-xl border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all text-left group cursor-pointer"
                >
                  <span className="font-bold text-slate-900 block group-hover:text-green-900">{t.roleSysAdmin}</span>
                  <span className="text-[10px] text-slate-500 font-mono">Telemetry Admin</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span>{t.statGrounded}</span>
            </div>
          </div>

          {/* Right Column: Tabbed Log In / Sign In Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8">
            
            {/* Tabs Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveAuthTab('login')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeAuthTab === 'login'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.loginTab}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveAuthTab('register')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeAuthTab === 'register'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.registerTab}
                </button>
              </div>

              <span className="text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                SSL 256-bit
              </span>
            </div>

            {successMsg && (
              <div className="mb-4 p-3 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* TAB 1: LOG IN */}
            {activeAuthTab === 'login' && (
              <form onSubmit={handleStandardLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.emailLabel}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                      placeholder="officer@sentinel.grid"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                      placeholder="••••••••••••"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Role Clearance
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                  >
                    <option value="DISTRICT_OFFICER">{t.roleDistrictOfficer}</option>
                    <option value="ZONE_OFFICER">{t.roleZonalEngineer}</option>
                    <option value="FIELD_INSPECTOR">{t.roleFieldInspector}</option>
                    <option value="ADMIN">{t.roleSysAdmin}</option>
                  </select>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={(e) => setRememberDevice(e.target.checked)}
                      className="rounded border-slate-300 text-green-800 focus:ring-green-700"
                    />
                    <span>{t.rememberDevice}</span>
                  </label>
                  <span className="text-green-800 font-semibold cursor-pointer hover:underline">
                    Reset Access
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-green-800 hover:bg-green-900 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  {loading ? (
                    <span>{t.analyzingText}</span>
                  ) : (
                    <>
                      <span>{t.loginSubmitBtn}</span>
                      <ArrowRight className="w-4 h-4 text-green-200" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* TAB 2: SIGN IN / REGISTER */}
            {activeAuthTab === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t.nameLabel}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                        placeholder="Er. Ramesh Kumar"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t.deptLabel}
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        required
                        value={regDept}
                        onChange={(e) => setRegDept(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                        placeholder="Public Works / Ward 18"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                      placeholder="officer.dept@sentinel.grid"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t.passwordLabel}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                        placeholder="••••••••••••"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Role
                    </label>
                    <select
                      value={regRole}
                      onChange={(e) => setRegRole(e.target.value as UserRole)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-700/20 focus:border-green-700 bg-slate-50/50"
                    >
                      <option value="ZONE_OFFICER">{t.roleZonalEngineer}</option>
                      <option value="FIELD_INSPECTOR">{t.roleFieldInspector}</option>
                      <option value="DISTRICT_OFFICER">{t.roleDistrictOfficer}</option>
                      <option value="ADMIN">{t.roleSysAdmin}</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-green-800 hover:bg-green-900 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  {loading ? (
                    <span>{t.analyzingText}</span>
                  ) : (
                    <>
                      <span>{t.registerSubmitBtn}</span>
                      <ArrowRight className="w-4 h-4 text-green-200" />
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 border-t border-slate-200 bg-white">
        <p>{t.disclaimer}</p>
      </footer>

    </div>
  );
}
