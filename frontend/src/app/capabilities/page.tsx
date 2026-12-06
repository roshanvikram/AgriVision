import React from 'react';
import Link from 'next/link';
import { Layers, ShieldCheck, ArrowRight, Activity, Eye, Zap, Compass, RefreshCw } from 'lucide-react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function CapabilitiesPage() {
  const capabilities = [
    { title: 'Predictive Early Warning (7 & 14 Day)', desc: 'Monte-Carlo Markov simulation forecasts asset structural collapse, hydraulic backpressure, and foliar disease outbreaks days ahead.' },
    { title: 'Infrastructure Digital Twin', desc: 'Real-time telemetry aggregation for bridges, culverts, highway piers, and agro-irrigation grids with continuous health curves.' },
    { title: 'Interactive Geo Intelligence Map', desc: 'Dense geospatial situational awareness mapping critical risk vectors against hospitals, arterial roads, and population clusters.' },
    { title: 'Sentinel AI Command Centre', desc: 'Natural language investigation console executing actual multi-agent tool calls with verifiable execution traces.' },
    { title: 'What-If Intervention Simulator', desc: 'Simulate the exact cost and risk-reduction trade-offs of routine inspection, maintenance, or emergency engineering overhaul.' },
    { title: 'Mobile Field Operations Portal', desc: 'Field-ready interface for field inspectors to capture high-res camera evidence, voice notes, and GPS coordinates with offline sync.' },
    { title: 'Computer Vision Verification', desc: 'Automated pre-and-post remediation image comparison certifying physical aperture clearance before work order sign-off.' },
    { title: 'Grounded Engineering Knowledge (RAG)', desc: 'Instant retrieved citations from IRC SP:42, CPWD Maintenance manuals, and ICAR bio-security technical bulletins.' }
  ];

  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PublicHeader />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">CORE CAPABILITIES</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            Institutional Decision-Support Capabilities
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
            Engineered to provide public administrators and municipal engineers with actionable foresight, not raw data dumps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {capabilities.map((c, i) => (
            <div key={c.title} className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
              <span className="text-xs font-mono font-bold text-blue-400">0{i + 1}</span>
              <h3 className="text-lg font-bold text-white mt-1 mb-2">{c.title}</h3>
              <p className="text-slate-400 text-xs leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-8 rounded-2xl bg-[#061122] border border-blue-900/60 text-center space-y-4">
          <h3 className="text-2xl font-bold text-white">Experience All Capabilities Live</h3>
          <p className="text-slate-400 text-xs max-w-xl mx-auto">Access the interactive demonstration environment equipped with calibrated telemetry and synthetic operational scenarios.</p>
          <div className="pt-2">
            <Link
              href="/login?demo=true"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-lg transition-colors"
            >
              <span>Launch Demo Application</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
