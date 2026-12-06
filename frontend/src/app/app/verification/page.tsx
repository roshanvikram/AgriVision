'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, AlertTriangle, ArrowRight, RefreshCw, 
  UploadCloud, Eye, ShieldCheck, Camera 
} from 'lucide-react';
import { verifyRemediation } from '@/lib/sentinelApi';

export default function VerificationPage() {
  const [incidentId, setIncidentId] = useState('INC-2026-9104');
  const [beforeImage, setBeforeImage] = useState('/api/v1/uploads/samples/sample_corn_leaf_blight.jpg');
  const [afterImage, setAfterImage] = useState('/api/v1/uploads/samples/corn_healthy.jpg');
  const [notes, setNotes] = useState('Post-dredging laser scan confirmed 94% aperture clearance.');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await verifyRemediation({
        incident_id: incidentId,
        before_image_url: beforeImage,
        after_image_url: afterImage,
        inspector_notes: notes,
      });
      setResult(res);
    } catch (err: any) {
      alert(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            BEFORE / AFTER AI RESOLUTION VERIFICATION
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Structural Differential Computer Vision & Closed-Loop Remediation Audit
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded border border-emerald-300 font-bold">
            CV StructuralDiff-v2.0
          </span>
        </div>
      </div>

      {/* Main Verification Card */}
      <div className="sentinel-card p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">Incident Identifier</label>
            <input
              type="text"
              value={incidentId}
              onChange={(e) => setIncidentId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-mono focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1 font-semibold">Inspector Field Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Before and After Image Comparison View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Before */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-red-600">BEFORE REMEDIATION (DEFECT)</span>
              <span className="text-slate-400">Pre-Intervention Evidence</span>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-300 bg-slate-100 aspect-video relative group">
              <img
                src={beforeImage}
                alt="Before"
                className="w-full h-full object-cover"
                onError={(e: any) => { e.target.src = '/favicon.ico'; }}
              />
              <div className="absolute inset-0 bg-red-950/20 pointer-events-none" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-red-900/90 text-white font-mono text-[10px] font-bold">
                82% Choke
              </div>
            </div>
          </div>

          {/* After */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-emerald-600">AFTER REMEDIATION (REPAIRED)</span>
              <span className="text-slate-400">Post-Work Verification</span>
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-300 bg-slate-100 aspect-video relative group">
              <img
                src={afterImage}
                alt="After"
                className="w-full h-full object-cover"
                onError={(e: any) => { e.target.src = '/favicon.ico'; }}
              />
              <div className="absolute inset-0 bg-emerald-950/10 pointer-events-none" />
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-emerald-900/90 text-white font-mono text-[10px] font-bold">
                Cleared & Restored
              </div>
            </div>
          </div>

        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleVerify}
            disabled={loading}
            className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow transition-colors"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>Run AI Verification Audit</span>
          </button>
        </div>
      </div>

      {/* Verification Result Card */}
      {result && (
        <div className="sentinel-card p-6 space-y-6">
          <div className="flex items-start justify-between pb-3 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-blue-600">{result.verification_id}</span>
                <span className="badge-verified">{result.verification_status}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">Resolution Formally Certified</h3>
              <p className="text-xs text-slate-500 mt-0.5 font-mono">Incident {result.incident_id} updated in database to CLOSED / RESOLVED.</p>
            </div>

            <div className="text-right">
              <div className="text-3xl font-extrabold text-emerald-600 font-mono">
                {(result.confidence_score * 100).toFixed(1)}%
              </div>
              <div className="text-[10px] font-mono text-slate-400">Structural Confidence</div>
            </div>
          </div>

          {/* Detected Changes */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 text-xs font-mono uppercase">CV Detected Physical Changes</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {result.detected_changes?.map((ch: string, i: number) => (
                <div key={i} className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200 text-xs text-slate-800 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{ch}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Remaining Issues */}
          {result.remaining_issues && (
            <div className="space-y-1 pt-2 border-t border-slate-100 text-xs">
              <span className="font-mono text-[10px] font-bold text-slate-400 uppercase">Non-Critical Residual Observations:</span>
              <ul className="list-disc list-inside text-slate-600">
                {result.remaining_issues.map((iss: string, i: number) => (
                  <li key={i}>{iss}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-3 rounded bg-slate-900 text-slate-200 text-xs font-mono flex items-center justify-between">
            <span>{result.message}</span>
            <Link href="/app/audit" className="text-blue-400 hover:underline">
              Inspect Audit Log →
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
