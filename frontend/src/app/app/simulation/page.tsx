'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  GitFork, Play, RefreshCw, AlertTriangle, CheckCircle2, 
  ArrowRight, ShieldCheck, DollarSign, Layers 
} from 'lucide-react';
import { runSimulation } from '@/lib/sentinelApi';

export default function WhatIfSimulatorPage() {
  const [assetId, setAssetId] = useState('ASSET-ND-401');
  const [interventionType, setInterventionType] = useState('MAINTENANCE');
  const [weatherMultiplier, setWeatherMultiplier] = useState(1.2);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await runSimulation({
        asset_id: assetId,
        intervention_type: interventionType,
        weather_multiplier: weatherMultiplier,
      });
      setResults(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              WHAT-IF INTERVENTION SIMULATOR
            </h1>
            <span className="badge-saffron font-mono">
              MONTE-CARLO SIMULATION
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            Interactive Scenario Modeling: Cost, Risk Reduction & Collateral Consequence Forecast
          </p>
        </div>

        <span className="text-xs font-mono text-slate-400">
          Engine: <strong className="text-slate-700">MonteCarlo-Markov-v2.8</strong>
        </span>
      </div>

      {/* Simulator Control Matrix */}
      <div className="sentinel-card p-6 space-y-6">
        <h3 className="font-bold text-slate-900 text-sm font-mono uppercase">Simulation Parameters</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Target Asset */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">Target Infrastructure Asset</label>
            <select
              value={assetId}
              onChange={(e) => setAssetId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-blue-500"
            >
              <option value="ASSET-ND-401">Yamuna Basin Storm Drainage Culvert #12</option>
              <option value="ASSET-ND-402">NH-48 Corridor Overpass Pier Support Km 38.4</option>
              <option value="ASSET-NS-801">Godavari Left Bank Agro-Irrigation Grid #4</option>
              <option value="ASSET-BL-203">Outer Ring Road IT Corridor Stormwater Siphon</option>
            </select>
          </div>

          {/* Intervention Strategy */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">Intervention Strategy</label>
            <select
              value={interventionType}
              onChange={(e) => setInterventionType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-blue-500"
            >
              <option value="NO_INTERVENTION">No Intervention (Status Quo)</option>
              <option value="INSPECTION">Inspection & Diagnostic Audit (INR 25k)</option>
              <option value="MAINTENANCE">Scheduled Preventive Maintenance (INR 95k)</option>
              <option value="REPAIR">Emergency Structural Hydro-Repair (INR 1.85L)</option>
              <option value="COMBINED">Combined Emergency Action + Bio-Barrier (INR 2.4L)</option>
            </select>
          </div>

          {/* Weather Multiplier */}
          <div>
            <label className="block text-xs font-mono text-slate-700 mb-1.5 font-semibold">
              Precipitation Stress Factor ({weatherMultiplier}x)
            </label>
            <input
              type="range"
              min="0.8"
              max="2.5"
              step="0.1"
              value={weatherMultiplier}
              onChange={(e) => setWeatherMultiplier(parseFloat(e.target.value))}
              className="w-full mt-2 accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
              <span>Dry (0.8x)</span>
              <span>Monsoon Surge (2.5x)</span>
            </div>
          </div>

        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSimulate}
            disabled={loading}
            className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow transition-colors"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            <span>Run Scenario Simulation</span>
          </button>
        </div>
      </div>

      {/* Simulation Results Display */}
      {results && (
        <div className="space-y-6">
          <div className="p-3.5 rounded-lg bg-slate-900 text-slate-400 text-xs font-mono flex items-center justify-between">
            <span className="text-amber-400 font-bold">{results.disclaimer}</span>
            <span>Asset: {results.asset_id}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="sentinel-card p-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Estimated Budget</span>
              <div className="text-2xl font-extrabold text-slate-900 font-mono mt-1">
                ₹{results.estimated_cost_inr.toLocaleString()}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Dispatched Public Fund</span>
            </div>

            <div className="sentinel-card p-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Risk Reduction</span>
              <div className="text-2xl font-extrabold text-emerald-600 font-mono mt-1">
                {results.expected_risk_reduction_pct > 0 ? `-${results.expected_risk_reduction_pct}%` : `+12% (Worsens)`}
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Markov Projected Impact</span>
            </div>

            <div className="sentinel-card p-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Post-Action Score</span>
              <div className="text-2xl font-extrabold text-blue-600 font-mono mt-1">
                {results.post_intervention_risk_score} <span className="text-xs text-slate-400 font-normal">/ 100</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Stabilized Index</span>
            </div>

            <div className="sentinel-card p-4">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Approval Gate</span>
              <div className="mt-1">
                <span className={results.approval_required ? 'badge-critical' : 'badge-verified'}>
                  {results.approval_required ? 'Dual Officer Approval Mandated' : 'Automatic Clearance'}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Sentinel Guard Policy</span>
            </div>
          </div>

          {/* 14-Day Trajectory Graph */}
          <div className="sentinel-card p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm font-mono uppercase">14-Day Simulated Failure Trajectory</h3>
              <span className="text-xs font-mono text-slate-500">{results.strategy_label}</span>
            </div>

            <div className="h-40 flex items-end justify-between gap-1 pt-6 px-2">
              {results.days_14_risk_trajectory?.map((val: number, i: number) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    style={{ height: `${val}%` }}
                    className={`w-full rounded-t transition-all ${
                      val >= 75 ? 'bg-red-500' : val >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    title={`Day +${i}: ${val}% Risk`}
                  />
                  <span className="text-[9px] font-mono text-slate-400">+{i}</span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-xs text-slate-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span><strong>Recommendation:</strong> {results.recommendation}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
