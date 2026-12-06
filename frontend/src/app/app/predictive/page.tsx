'use client';

import React from 'react';
import Link from 'next/link';
import { 
  TrendingUp, AlertTriangle, ShieldCheck, 
  ArrowRight, Activity, CloudRain, Clock, History, AlertCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function PredictiveIntelligencePage() {
  const riskTrajectory = [
    { day: 'Day 0 (Current)', risk: 64 },
    { day: 'Day 3', risk: 71 },
    { day: 'Day 7 (Estimate)', risk: 78 },
    { day: 'Day 10', risk: 85 },
    { day: 'Day 14 (Estimate)', risk: 91 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="pb-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-800 border border-green-200 text-xs font-semibold mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-green-700" />
            <span>PREDICTIVE INTELLIGENCE</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            PREDICTIVE INFRASTRUCTURE RISK
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Temporal failure escalation modeling across municipal corridors
          </p>
        </div>

        {/* Prototype Estimate Label */}
        <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold font-mono tracking-wider w-fit">
          AI SIMULATION / PROTOTYPE ESTIMATE
        </div>
      </div>

      {/* Main Predictive Risk Display Card (Section 12) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
        
        {/* Trajectory Sequence: 64 -> 78 -> 91 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center items-center">
          
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Current Risk
            </span>
            <div className="text-4xl font-extrabold text-slate-900 mt-2 font-mono">
              64 <span className="text-xs text-slate-400 font-sans font-normal">/ 100</span>
            </div>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">
              MODERATE
            </span>
          </div>

          <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 relative">
            <div className="hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 text-slate-300 font-bold text-xl">
              →
            </div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              7-Day Estimate
            </span>
            <div className="text-4xl font-extrabold text-amber-700 mt-2 font-mono">
              78 <span className="text-xs text-amber-500 font-sans font-normal">/ 100</span>
            </div>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
              ELEVATED
            </span>
          </div>

          <div className="p-5 rounded-xl bg-red-50 border border-red-200 relative">
            <div className="hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 text-slate-300 font-bold text-xl">
              →
            </div>
            <span className="text-xs font-bold text-red-800 uppercase tracking-wider block">
              14-Day Estimate
            </span>
            <div className="text-4xl font-extrabold text-red-600 mt-2 font-mono">
              91 <span className="text-xs text-red-400 font-sans font-normal">/ 100</span>
            </div>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-red-100 text-red-900 text-[10px] font-bold">
              CRITICAL BREACH
            </span>
          </div>

        </div>

        {/* Temporal Risk Curve Chart */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Risk Escalation Trajectory (Culvert DR-0182)
          </h4>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskTrajectory}>
                <defs>
                  <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
                <YAxis domain={[50, 100]} stroke="#94A3B8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '8px', fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="risk" stroke="#DC2626" strokeWidth={2.5} fillOpacity={1} fill="url(#riskGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Contributing Factors (Section 12) */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Contributing Factors
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <CloudRain className="w-4 h-4 text-blue-600" />
                <span>Rainfall</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                45mm anticipated precipitation in next 48h compounds surface runoff volume by +38%.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Maintenance</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Desilting overdue by 312 days against municipal culvert maintenance schedule.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <History className="w-4 h-4 text-purple-600" />
                <span>Previous Incidents</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                4 prior flooding events recorded along this 150m corridor in the past 24 months.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <span>Condition</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Physical silt ingress choking ~75% cross-sectional aperture with cracking.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <AlertTriangle className="w-4 h-4 text-green-700" />
                <span>Exposure</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                High public impact corridor serving 42,000 residents and adjacent Secondary Hospital.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
