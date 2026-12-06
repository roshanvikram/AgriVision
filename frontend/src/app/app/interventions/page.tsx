'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Wrench, CheckCircle2, Clock, AlertTriangle, ShieldCheck, 
  ArrowRight, RefreshCw, Send, DollarSign 
} from 'lucide-react';
import { getInterventions, approveIntervention } from '@/lib/sentinelApi';
import { SentinelIntervention } from '@/types/sentinel';

export default function InterventionsPage() {
  const [interventions, setInterventions] = useState<SentinelIntervention[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getInterventions();
      setInterventions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await approveIntervention(id, "Executive Engineer (Zonal Command)");
      setActionSuccess(`Intervention ${id} authorized and dispatched to field crew.`);
      loadData();
      setTimeout(() => setActionSuccess(null), 5000);
    } catch (err: any) {
      alert(err.message || 'Approval failed');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            INTERVENTIONS & OPERATIONAL DISPATCH
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Human-in-the-Loop Authorization, Public Fund Commitments & Field Crew Allocation
          </p>
        </div>

        <button
          onClick={loadData}
          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm transition-colors"
          title="Refresh Queue"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {actionSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{actionSuccess}</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-700">Logged to Audit Trail</span>
        </div>
      )}

      {/* Main Interventions Table */}
      <div className="sentinel-card overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-mono font-bold text-slate-700">
          <span>Active Operations Queue ({interventions.length})</span>
          <span className="text-slate-400">Governance Gateway: Sentinel Guard Active</span>
        </div>

        <div className="divide-y divide-slate-100">
          {interventions.map((int) => (
            <div key={int.id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-blue-600 text-xs">{int.id}</span>
                  <span className="font-bold text-slate-900 text-sm">{int.intervention_type}</span>
                  <span className={
                    int.status === 'APPROVED' ? 'badge-verified' :
                    int.status === 'COMPLETED' ? 'badge-neutral' : 'badge-saffron'
                  }>
                    {int.status}
                  </span>
                </div>

                <p className="text-slate-700 text-xs max-w-2xl leading-relaxed">{int.description}</p>

                <div className="flex items-center gap-4 text-[11px] font-mono text-slate-500 pt-1">
                  <span>Incident Ref: <strong className="text-slate-700">{int.incident_id}</strong></span>
                  <span>•</span>
                  <span>Dispatched Crew: <strong className="text-slate-700">{int.dispatched_crew}</strong></span>
                  <span>•</span>
                  <span>Timeline: <strong className="text-slate-700">{int.timeline_hours} Hours</strong></span>
                </div>
              </div>

              <div className="text-right shrink-0 space-y-2">
                <div className="text-lg font-extrabold text-slate-900 font-mono">
                  ₹{int.cost_estimate_inr.toLocaleString()}
                </div>
                <div className="text-[10px] font-mono text-emerald-600 font-bold">
                  Expected Risk Cut: -{int.expected_risk_reduction_pct}%
                </div>

                {int.status === 'PENDING_APPROVAL' ? (
                  <button
                    onClick={() => handleApprove(int.id)}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-semibold shadow transition-colors flex items-center gap-1.5 ml-auto"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Authorize Deployment</span>
                  </button>
                ) : (
                  <div className="text-xs font-mono text-slate-400 flex items-center gap-1 justify-end">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Authorized</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
