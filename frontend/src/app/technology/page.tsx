import React from 'react';
import Link from 'next/link';
import { Cpu, Terminal, Layers, ArrowRight, ShieldCheck, Database, GitBranch, Activity, Eye, Zap } from 'lucide-react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function TechnologyPage() {
  const agents = [
    { name: 'Vision Agent', tech: 'PyTorch MobileNetV2 + Grad-CAM', role: 'Analyzes optical scans, surface spalling, and Archive 2 foliar lesions.' },
    { name: 'Voice / Audio Agent', tech: 'Acoustic Feature Extraction', role: 'Processes inspector audio field notes and ultrasonic echo frequency resonance.' },
    { name: 'Geo-Spatial Agent', tech: 'PostGIS Spatial Buffers', role: 'Correlates failure coordinates with catchment basins and population grids.' },
    { name: 'Risk Engine Agent', tech: 'Bayesian Markov Simulation', role: 'Computes probability of failure across 7-day and 14-day lead windows.' },
    { name: 'History Agent', tech: 'ARIMA Time-Series Regressors', role: 'Evaluates 10-year monsoon recurrence logs and cyclic component fatigue.' },
    { name: 'Root Cause Agent', tech: 'Directed Acyclic Causal Graph', role: 'Traces symptom chain: Silt Inflow → Valve Lock → Carriageway Flooding.' },
    { name: 'Impact Agent', tech: 'Critical Asset Radial Proximity', role: 'Measures exposure to trauma hospitals, schools, and highway PCU volumes.' },
    { name: 'Knowledge Agent', tech: 'RAG Embeddings Vector Store', role: 'Grounds recommendations in Indian Roads Congress (IRC) and CPWD manuals.' },
    { name: 'Intervention Agent', tech: 'Multi-Objective Cost Optimizer', role: 'Generates trade-offs between routine desilting vs structural overhaul.' },
    { name: 'Verification Agent', tech: 'Structural Difference CV', role: 'Compares before/after remediation imagery to verify physical clearance.' },
    { name: 'Audit Agent', tech: 'Cryptographic Immutable Log', role: 'Records every model run, confidence score, and human sign-off.' },
    { name: 'Safety Agent (Guard)', tech: 'Hard-Coded Rule Gateways', role: 'Enforces budget caps (INR 1L) and prevents unapproved emergency directives.' }
  ];

  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PublicHeader />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">SYSTEM ARCHITECTURE</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            12-Agent Modular Intelligence Grid
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
            Bharat Sentinel rejects monolithic black-box AI. It orchestrates a constellation of specialized micro-agents coordinated by the Sentinel Orchestrator.
          </p>
        </div>

        {/* Real Modular Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {agents.map((agent) => (
            <div key={agent.name} className="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800/80 mb-2">
                <span className="font-bold text-white text-sm">{agent.name}</span>
                <span className="text-[10px] font-mono bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800">
                  {agent.tech}
                </span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{agent.role}</p>
            </div>
          ))}
        </div>

        {/* Machine Learning Pipeline Specification */}
        <div className="p-8 rounded-2xl bg-[#071326] border border-slate-800 space-y-6 mb-16">
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-blue-400" />
            <div>
              <h3 className="text-xl font-bold text-white">Edge Computer Vision & Calibrated Inference Pipeline</h3>
              <p className="text-slate-400 text-xs font-mono">MobileNetV2 Backbone • 224x224 TensorRT Input • Temperature-Scaled Softmax</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Pre-Flight Quality:</span>
              <p className="text-white font-bold mt-1">Variance of Laplacian & HSV Luminance Thresholding</p>
            </div>
            <div className="p-4 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Canonical Dataset:</span>
              <p className="text-white font-bold mt-1">Archive 2 (175,734 Samples across 38 Classes)</p>
            </div>
            <div className="p-4 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Explainability Saliency:</span>
              <p className="text-white font-bold mt-1">Grad-CAM Convolutional Gradient Backprop</p>
            </div>
            <div className="p-4 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-400">Mean Edge Latency:</span>
              <p className="text-emerald-400 font-bold mt-1">42.5 ms on CPU / TensorRT Accelerated</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/login?demo=true"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-lg transition-colors"
          >
            <span>Test Real Agents in Sentinel Command</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
