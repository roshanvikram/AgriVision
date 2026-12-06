import React from 'react';
import Link from 'next/link';
import { Lock, Shield, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import { PublicHeader } from '@/components/public/PublicHeader';
import { PublicFooter } from '@/components/public/PublicFooter';

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-[#0A192F] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <PublicHeader />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="text-blue-400 font-mono text-xs uppercase tracking-widest font-semibold">SECURITY & GOVERNANCE</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            Institutional Trust & AI Safety Framework
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
            Bharat Sentinel incorporates defense-in-depth security principles across role-based access control, cryptographic auditability, and hard AI safety guardrails.
          </p>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-400" />
              Role-Based Access Control (RBAC)
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Enforces strict access boundaries: System Admin (full access), District Officer (regional operations & approval), Zone Officer (tactical dispatch), Field Inspector (mobile evidence capture), and View Only (read-only audit). Route protection is enforced at both the FastAPI backend and Next.js frontend middleware.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-400" />
              Sentinel Guard Multi-Tier Policy
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Every autonomous action is evaluated against three gating tiers:
              <br />• <strong>ALLOW:</strong> Routine sensor telemetry queries and historical aggregations execute seamlessly.
              <br />• <strong>REVIEW:</strong> Model confidence below 85% or interventions above INR 1,00,000 mandate human-in-the-loop authorization.
              <br />• <strong>BLOCK:</strong> Autonomous public evacuation notices or unauthorized budgetary commitments are strictly prevented by immutable code gateways.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-400" />
              Cryptographic Audit Logging
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              All agent outputs, model versions (e.g. MobileNetV2-Archive2), confidence scores, and officer review decisions are appended to an immutable SQLite/PostgreSQL audit trail with ISO timestamps for post-incident review.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/login?demo=true"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs uppercase tracking-wider px-8 py-3.5 rounded-lg shadow-lg transition-colors"
          >
            <span>Review Live Governance Guard in Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
