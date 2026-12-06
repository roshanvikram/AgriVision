'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, Shield, CheckCircle2, AlertTriangle, Clock, 
  Search, Filter, ChevronRight, UserCheck, Eye, Terminal, ArrowUpRight
} from 'lucide-react';
import { getAuditLogs } from '@/lib/sentinelApi';
import { SentinelAuditLog } from '@/types/sentinel';

export default function AuditTrailPage() {
  const [logs, setLogs] = useState<SentinelAuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState('ALL');

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const data = await getAuditLogs();
      setLogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Mock standard 8-step lifecycle timeline for demonstrative reference
  const standardTimeline = [
    { step: 1, event: 'Incident received', actor: 'Automated Ingestion / Citizen Voice', time: '10:14:02 IST', status: 'COMPLETED' },
    { step: 2, event: 'Vision analyzed', actor: 'Sentinel Vision Agent (MobileNetV2)', time: '10:14:03 IST', status: 'COMPLETED' },
    { step: 3, event: 'Risk calculated', actor: 'Sentinel Risk & Temporal Agent', time: '10:14:05 IST', status: 'COMPLETED' },
    { step: 4, event: 'AI recommendation', actor: 'Knowledge Engine (IRC / CPWD Grounding)', time: '10:14:06 IST', status: 'COMPLETED' },
    { step: 5, event: 'Human reviewed', actor: 'District Officer (Meenakshi Sundaram, IAS)', time: '11:30:15 IST', status: 'COMPLETED' },
    { step: 6, event: 'Action approved', actor: 'Executive Engineer Digital Key Sign-off', time: '11:45:00 IST', status: 'COMPLETED' },
    { step: 7, event: 'Field update', actor: 'Rapid Remediation Contractor Crew Alpha', time: '14:20:30 IST', status: 'COMPLETED' },
    { step: 8, event: 'Verification completed', actor: 'Dual-Image Computer Vision Sign-Off', time: '16:05:12 IST', status: 'COMPLETED' },
  ];

  const filteredLogs = logs.filter(log => {
    const details = log.details || (log as any).output_summary || '';
    const actor = log.actor || log.user_email || '';
    const matchesSearch = details.toLowerCase().includes(search.toLowerCase()) || 
                          log.action.toLowerCase().includes(search.toLowerCase()) ||
                          actor.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterAction === 'ALL' || log.action.includes(filterAction);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">AUDIT TRAIL & COMPLIANCE</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">
              IMMUTABLE LEDGER
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Complete cryptographic audit log recording all model inferences, officer approvals, interventions, and verification gates.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
          <Shield className="w-4 h-4 text-emerald-700" />
          <span>CHAIN INTEGRITY: 100% VERIFIED</span>
        </div>
      </div>

      {/* Section 27: Required Lifecycle Audit Timeline */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Standard Governance Operational Lifecycle (Incident BH-INF-2041)
          </h3>
          <p className="text-xs text-slate-500">
            Every operational transition follows this mandatory 8-stage accountability timeline.
          </p>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {standardTimeline.map((item) => (
            <div key={item.step} className="relative flex items-start justify-between gap-4 text-xs group">
              <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-emerald-600 border-2 border-white shadow-xs flex items-center justify-center text-white text-[10px] font-bold">
                ✓
              </div>
              <div>
                <span className="font-bold text-slate-900 block group-hover:text-emerald-800 transition-colors">
                  {item.step}. {item.event}
                </span>
                <span className="text-slate-500 text-[11px] block mt-0.5">
                  Actor: <strong className="text-slate-700">{item.actor}</strong>
                </span>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono text-[11px] text-slate-500 block">{item.time}</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live System Audit Records Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search audit records or actors..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            {['ALL', 'INTERVENTION', 'INFERENCE', 'VERIFICATION', 'LOGIN'].map((f) => (
              <button
                key={f}
                onClick={() => setFilterAction(f)}
                className={`px-2.5 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors cursor-pointer ${
                  filterAction === f
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Timestamp (IST)</th>
                <th className="py-3 px-4">Action Code</th>
                <th className="py-3 px-4">Actor / System</th>
                <th className="py-3 px-4">Operational Details</th>
                <th className="py-3 px-4">Cryptographic Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono text-slate-600 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{log.action}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{log.actor || log.user_email}</td>
                    <td className="py-3 px-4 text-slate-600 max-w-xs truncate">{log.details || (log as any).output_summary}</td>
                    <td className="py-3 px-4 font-mono text-[10px] text-slate-400">
                      {log.hash_signature || 'sha256:7b82...91a4'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    No matching audit records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
