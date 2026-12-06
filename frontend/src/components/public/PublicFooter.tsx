import React from 'react';
import Link from 'next/link';
import { Shield, ExternalLink, Terminal, AlertTriangle } from 'lucide-react';

export function PublicFooter() {
  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mandatory Concept Prototype Notice Box */}
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                Concept Prototype Disclosure & AI Operating Boundary
              </p>
              <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                Bharat Sentinel is an advanced AI-powered decision-support research prototype. It is not an official Government of India system, 
                government-operated portal, or government-endorsed product. All operational models, simulated risk vectors, and predictive alerts are for 
                demonstration and academic evaluation purposes.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <span className="inline-block px-3 py-1 rounded bg-amber-100 text-amber-900 border border-amber-300 font-mono text-[10px] uppercase font-bold">
              Research Prototype
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-emerald-800 flex items-center justify-center text-white">
                <Shield className="w-3.5 h-3.5 text-emerald-200" />
              </div>
              <span className="font-bold text-slate-900 text-sm">BHARAT SENTINEL</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed mb-4">
              National Infrastructure Intelligence Grid. Transforming fragmented multimodal sensor, optical, and civic signals into explainable predictive intelligence.
            </p>
            <div className="text-[11px] font-mono text-slate-500">
              Canonical Dataset: Archive 2 (175,734 Samples)
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">Public Portal</h4>
            <ul className="space-y-2 text-slate-600">
              <li><Link href="/" className="hover:text-emerald-800 transition-colors">Overview</Link></li>
              <li><Link href="/#technology" className="hover:text-emerald-800 transition-colors">Multi-Agent Architecture</Link></li>
              <li><Link href="/#capabilities" className="hover:text-emerald-800 transition-colors">Core Capabilities</Link></li>
              <li><Link href="/#digital-twin" className="hover:text-emerald-800 transition-colors">Digital Twin Grid</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">Command Grid</h4>
            <ul className="space-y-2 text-slate-600">
              <li><Link href="/login" className="hover:text-emerald-800 transition-colors">Institutional Sign In</Link></li>
              <li><Link href="/login?demo=true" className="hover:text-emerald-800 transition-colors">Demo Evaluation Environment</Link></li>
              <li><Link href="/app/overview" className="hover:text-emerald-800 transition-colors">Sentinel Command Centre</Link></li>
              <li><Link href="/app/dataset" className="hover:text-emerald-800 transition-colors">Archive 2 Dataset Explorer</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">Governance & Standards</h4>
            <ul className="space-y-2 text-slate-500">
              <li>Indian Roads Congress (IRC SP:42)</li>
              <li>Central Water Commission (CWC)</li>
              <li>CPWD Maintenance Standards</li>
              <li>ICAR Agro-Ecological Directives</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500">
          <p>© 2026 Bharat Sentinel Grid Research Initiative. Prototype evaluation environment.</p>
          <div className="flex items-center gap-4 mt-2 md:mt-0 font-mono">
            <span>Model: MobileNetV2-v2.0</span>
            <span>•</span>
            <span>Dataset: 175,734 Samples</span>
            <span>•</span>
            <span>Engine: Python 3.13 / FastAPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
