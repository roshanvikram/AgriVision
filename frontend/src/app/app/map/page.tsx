'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, Layers, Filter, Eye, ShieldAlert, Cpu } from 'lucide-react';
import { IndiaIntelligenceMap } from '@/components/public/IndiaIntelligenceMap';

export default function GeoIntelligenceMapPage() {
  const [layers, setLayers] = useState({
    drainage: true,
    transport: true,
    agroGrid: true,
    power: true,
    hospitals: true,
  });

  const toggleLayer = (layer: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            GEO INTELLIGENCE & SPATIAL SITUATIONAL GRID
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">
            PostGIS GIS Buffers, Critical Infrastructure Overlays & Hydrological Catchment Layers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono bg-blue-100 text-blue-800 px-2.5 py-1 rounded border border-blue-300 font-bold">
            EPSG:4326 (WGS84)
          </span>
        </div>
      </div>

      {/* Layer Toggles Toolbar */}
      <div className="sentinel-card p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-semibold font-mono">
          <Layers className="w-4 h-4 text-blue-600" />
          <span>Active GIS Overlay Layers:</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
          {[
            { key: 'drainage', label: 'Water & Storm Drainage' },
            { key: 'transport', label: 'National Highway Corridors' },
            { key: 'agroGrid', label: 'Bio-Security Agro-Grid (Archive 2)' },
            { key: 'power', label: '220kV Power Sub-Grids' },
            { key: 'hospitals', label: 'Critical Facilities Buffer (1.5km)' },
          ].map((item) => {
            const active = layers[item.key as keyof typeof layers];
            return (
              <button
                key={item.key}
                onClick={() => toggleLayer(item.key as keyof typeof layers)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-sm'
                    : 'bg-slate-100 text-slate-500 border-slate-200 hover:text-slate-800'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map */}
      <div className="sentinel-card p-4">
        <IndiaIntelligenceMap />
      </div>

      {/* Spatial Risk Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="sentinel-card p-4 space-y-2 text-xs">
          <h4 className="font-bold text-slate-900 font-mono uppercase">Drainage Basin Sensitivity</h4>
          <p className="text-slate-600 leading-relaxed">
            East Delhi Yamuna floodplain culverts operating at 82% obstruction capacity. 24h rainfall surge exceeds design threshold by 140%.
          </p>
        </div>

        <div className="sentinel-card p-4 space-y-2 text-xs">
          <h4 className="font-bold text-slate-900 font-mono uppercase">Arterial Freight Interchanges</h4>
          <p className="text-slate-600 leading-relaxed">
            NH-48 Km 38 overpass pier monitoring 85,000 PCU daily load. Structural micro-vibrations logged at 12.8 Hz.
          </p>
        </div>

        <div className="sentinel-card p-4 space-y-2 text-xs">
          <h4 className="font-bold text-slate-900 font-mono uppercase">Agro-Ecological Buffer Zone</h4>
          <p className="text-slate-600 leading-relaxed">
            Nashik horticulture corridor Sector 4 flagged with 93.4% Alternaria foliar pattern match from Archive 2 dataset.
          </p>
        </div>
      </div>

    </div>
  );
}
