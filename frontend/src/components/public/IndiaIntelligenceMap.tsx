'use client';

import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, Cpu, Radio, Zap, Layers, RefreshCw } from 'lucide-react';

interface MapNode {
  id: string;
  name: string;
  type: string;
  x: number; // percentage in SVG viewBox
  y: number;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'STABLE';
  signal: string;
  telemetry: string;
}

export function IndiaIntelligenceMap() {
  const [activeNode, setActiveNode] = useState<MapNode | null>(null);
  const [pulseIndex, setPulseIndex] = useState(0);

  const nodes: MapNode[] = [
    {
      id: 'ND-01',
      name: 'Delhi NCR — Yamuna Basin Culvert #12',
      type: 'Water & Storm Drainage',
      x: 35.5,
      y: 28.5,
      severity: 'CRITICAL',
      signal: 'Hydraulic Choke Precursor (82% Silt)',
      telemetry: 'Runoff: 4.1 m³/s | Escalation: 18h'
    },
    {
      id: 'GG-02',
      name: 'Gurugram NH-48 Overpass Pier #38',
      type: 'Transportation & Roadway',
      x: 34.0,
      y: 30.5,
      severity: 'HIGH',
      signal: 'Substructure Spalling & Rebar Exposure',
      telemetry: 'Load: 85k PCU/day | Vibration: 12.8Hz'
    },
    {
      id: 'VR-03',
      name: 'Varanasi Ganges Interceptor Trunk Line',
      type: 'Municipal & Sanitation',
      x: 52.0,
      y: 39.5,
      severity: 'MODERATE',
      signal: 'Bedload Sedimentation Baseline',
      telemetry: 'Pressure: 4.2 Bar | DO: 3.8 ppm'
    },
    {
      id: 'NS-04',
      name: 'Nashik Horticultural Agro-Corridor #4',
      type: 'Bio-Security & Agro-Grid',
      x: 30.0,
      y: 53.0,
      severity: 'HIGH',
      signal: 'Alternaria Pathological Cluster (Archive 2)',
      telemetry: 'Spore Dispersion: 93.4% Calibrated'
    },
    {
      id: 'PN-05',
      name: 'Pune Industrial Substation 220kV',
      type: 'Power Distribution',
      x: 31.5,
      y: 57.5,
      severity: 'STABLE',
      signal: 'Thermal Gradient Nominal',
      telemetry: 'Temp: 64.2°C | THD: 2.1%'
    },
    {
      id: 'BL-06',
      name: 'Bengaluru Outer Ring Road Siphon #203',
      type: 'Water & Storm Drainage',
      x: 38.0,
      y: 73.0,
      severity: 'CRITICAL',
      signal: 'Inverted Siphon Hydraulic Lockup',
      telemetry: 'Inflow: 12,400 m³ | Backpressure: HIGH'
    },
    {
      id: 'KL-07',
      name: 'Alappuzha Kuttanad Polder Dyke #7',
      type: 'Bio-Security & Agro-Grid',
      x: 36.5,
      y: 84.5,
      severity: 'HIGH',
      signal: 'Seepage & Saline Infiltration',
      telemetry: 'Salinity: 4.8 ppt | Seepage: 14.2 L/s'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % nodes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [nodes.length]);

  return (
    <div className="relative w-full rounded-2xl bg-[#071326] border border-slate-800 p-6 overflow-hidden shadow-2xl">
      {/* Background Subdued Tech Grid */}
      <div className="absolute inset-0 bg-dark-grid-pattern opacity-40 pointer-events-none" />

      {/* Header HUD Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80 mb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
            Sentinel Geospatial Telemetry Matrix
          </span>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded font-mono">
            Active Nodes: {nodes.length}
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            <span>Critical (2)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>High (3)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Monitored (2)</span>
          </div>
        </div>
      </div>

      {/* Main Map Visual Canvas */}
      <div className="relative w-full aspect-[4/3] max-h-[520px] flex items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full max-h-[500px] select-none"
          style={{ filter: 'drop-shadow(0 0 20px rgba(30, 58, 138, 0.25))' }}
        >
          {/* Conceptual India Outline Polygon */}
          <path
            d="M 33 12 
               L 38 10 L 43 14 L 46 20 L 53 23 L 57 26 L 68 25 L 75 28 L 84 27 L 88 32 L 85 36 L 76 36 L 71 39 L 68 46 L 62 48 L 58 55 L 53 62 L 49 70 L 43 82 L 39 90 L 37 93 L 34 88 L 34 78 L 30 70 L 26 62 L 23 54 L 20 45 L 24 38 L 22 30 L 26 23 L 31 16 Z"
            fill="#0C1D38"
            stroke="#1E3A8A"
            strokeWidth="0.8"
            strokeDasharray="2 1"
            className="transition-colors hover:fill-[#0F2447]"
          />

          {/* Infrastructure Grid Mesh Lines connecting critical corridors */}
          <g stroke="#2563EB" strokeWidth="0.3" strokeOpacity="0.4" strokeDasharray="1 1">
            <line x1="35.5" y1="28.5" x2="34.0" y2="30.5" />
            <line x1="35.5" y1="28.5" x2="52.0" y2="39.5" />
            <line x1="34.0" y1="30.5" x2="30.0" y2="53.0" />
            <line x1="30.0" y1="53.0" x2="31.5" y2="57.5" />
            <line x1="31.5" y1="57.5" x2="38.0" y2="73.0" />
            <line x1="38.0" y1="73.0" x2="36.5" y2="84.5" />
            <line x1="52.0" y1="39.5" x2="38.0" y2="73.0" />
          </g>

          {/* Active Data Stream Packets */}
          <circle cx="35.5" cy="28.5" r="0.8" fill="#60A5FA" className="animate-pulse" />
          <circle cx="38.0" cy="73.0" r="0.8" fill="#EF4444" className="animate-ping" />
          <circle cx="30.0" cy="53.0" r="0.8" fill="#F59E0B" className="animate-pulse" />

          {/* Nodes */}
          {nodes.map((node, i) => {
            const isCritical = node.severity === 'CRITICAL';
            const isHigh = node.severity === 'HIGH';
            const isPulsing = pulseIndex === i;
            const color = isCritical ? '#EF4444' : isHigh ? '#F59E0B' : '#10B981';

            return (
              <g
                key={node.id}
                className="cursor-pointer transition-transform duration-200"
                onClick={() => setActiveNode(node)}
                onMouseEnter={() => setActiveNode(node)}
              >
                {/* Outer radar ripple for pulsing node */}
                {isPulsing && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="4"
                    fill="none"
                    stroke={color}
                    strokeWidth="0.4"
                    opacity="0.7"
                    className="animate-ping"
                  />
                )}

                {/* Node Target Ring */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="2.2"
                  fill="#0B192C"
                  stroke={color}
                  strokeWidth="0.8"
                />

                {/* Core Dot */}
                <circle cx={node.x} cy={node.y} r="1.1" fill={color} />

                {/* Micro Label */}
                <text
                  x={node.x + 3.2}
                  y={node.y + 0.8}
                  fill="#E2E8F0"
                  fontSize="2.1"
                  fontWeight="600"
                  fontFamily="monospace"
                  className="pointer-events-none select-none drop-shadow"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Live Hover Detail Telemetry Card */}
        {activeNode && (
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-[#0A1A33]/95 backdrop-blur-md border border-slate-700/90 rounded-xl p-4 shadow-xl text-xs z-20">
            <div className="flex items-center justify-between pb-2 border-b border-slate-700/70 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-blue-400">{activeNode.id}</span>
                <span className="text-slate-400 font-medium">{activeNode.type}</span>
              </div>
              <span
                className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                  activeNode.severity === 'CRITICAL'
                    ? 'bg-red-950 text-red-300 border border-red-800'
                    : activeNode.severity === 'HIGH'
                    ? 'bg-amber-950 text-amber-300 border border-amber-800'
                    : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                }`}
              >
                {activeNode.severity}
              </span>
            </div>

            <h4 className="font-semibold text-white text-sm mb-1">{activeNode.name}</h4>
            <div className="text-slate-300 mb-2">
              <span className="text-slate-400">Signal: </span>
              <span className="text-amber-300 font-medium">{activeNode.signal}</span>
            </div>

            <div className="p-2 rounded bg-slate-900/80 border border-slate-800 font-mono text-[11px] text-slate-300 flex items-center justify-between">
              <span>{activeNode.telemetry}</span>
              <span className="text-blue-400 flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" /> Live
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Live Sub-Grid Status Feed */}
      <div className="relative z-10 mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-blue-400" />
          <span>Multimodal Inference Engine: Calibrated (MobileNetV2 + Bayesian-Markov)</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span>Ground Truth Source: Archive 2 (175,734 Samples)</span>
        </div>
      </div>
    </div>
  );
}
