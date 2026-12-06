import React from 'react';
import Link from 'next/link';
import { Compass, Users, TrendingUp, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function ImpactPage() {
  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">CIVIC & ECONOMIC VALUE</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            Impact Intelligence & Exposure Analysis
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
            Measuring the tangible benefits of early intervention across municipal flood mitigation, transportation continuity, and agricultural crop health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-3xl font-extrabold text-blue-400 font-mono">18 Hours</div>
            <h4 className="font-bold text-white text-sm mt-1">Lead Time Advantage</h4>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Early warning of cross-drainage culvert choking provides municipal teams with an 18-hour preparation window before monsoon inundation occurs.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-3xl font-extrabold text-emerald-400 font-mono">78% Risk Cut</div>
            <h4 className="font-bold text-white text-sm mt-1">Preventive Maintenance ROI</h4>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Proactive desilting costing INR 1.85L prevents emergency carriageway reconstruction historically costing upwards of INR 22L.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <div className="text-3xl font-extrabold text-amber-400 font-mono">42,000+</div>
            <h4 className="font-bold text-white text-sm mt-1">Protected Civic Exposure</h4>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed">
              Simulated buffer analysis protects commuters and ensures vital arterial access to regional emergency trauma centers.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400 font-mono">
          <strong className="text-slate-200">Data Honesty Standard:</strong> Population impact figures represent potential exposure calculated through radial GIS catchment buffers, not verified Census counts.
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/login?demo=true"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-lg transition-colors"
          >
            <span>Launch Sentinel Command</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
