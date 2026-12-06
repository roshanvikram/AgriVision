import React from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, Award, Compass, Layers, CheckCircle2, Cpu } from 'lucide-react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <span className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">ABOUT THE PLATFORM</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            Institutional Origins & Architectural Mission
          </h1>
          <p className="text-slate-300 text-lg mt-4 leading-relaxed">
            Bharat Sentinel is an advanced decision-support prototype engineered to explore how next-generation AI and distributed telemetry can elevate municipal and national public works from reactive crisis management into predictive infrastructure intelligence.
          </p>
        </div>

        <div className="space-y-12 text-slate-300 text-sm leading-relaxed">
          {/* Institutional Concept Prototype Box */}
          <div className="p-5 rounded-xl bg-amber-950/30 border border-amber-800/80 text-amber-200/90 text-xs">
            <strong className="text-amber-300 uppercase tracking-wider block mb-1">Academic & Hackathon Research Prototype</strong>
            This software system is developed exclusively as a conceptual proof-of-value. It is not an official government platform or operated by any statutory authority of India. Datasets such as Archive 2 (175,734 agro-pathological samples) provide grounded scientific validation for its computer vision and multi-agent correlation layers.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-400" />
                The Core Mandate
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Critical public infrastructure—from urban arterial cross-drainage culverts and highway flyover substructures to rural bio-security agro-grids—is routinely stressed by climate anomalies and cyclic wear. Bharat Sentinel aggregates continuous telemetry, identifies structural and pathological precursors, and delivers explainable action plans before failures disrupt civil life.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Canonical Data Heritage
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                The platform adopts Archive 2 (New Plant Diseases Augmented Dataset) as its primary canonical asset telemetry source. By training edge-optimized backbones on over 140,000 raw training images and 35,000 validation records across 38 pathological classes, it establishes ground-truth reliability for agricultural and bio-defense surveillance corridors.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-950/60 to-slate-900 border border-blue-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Experience Sentinel Command</h3>
              <p className="text-slate-300 text-xs mt-1">Explore real-time multi-agent orchestration, simulated 14-day risk trajectories, and closed-loop verification.</p>
            </div>
            <Link
              href="/login?demo=true"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider shrink-0 transition-colors"
            >
              <span>Launch Demo Environment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
