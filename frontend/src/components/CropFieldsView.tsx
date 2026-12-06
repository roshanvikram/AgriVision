'use client';

import React, { useState, useEffect } from 'react';
import { 
  Layers, Plus, Bell, ShieldCheck, AlertTriangle, MapPin, 
  Calendar, CheckCircle2, Compass, ArrowRight, Shield 
} from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface CropFieldsViewProps {
  language: Language;
  onNewScan: () => void;
}

export const CropFieldsView: React.FC<CropFieldsViewProps> = ({ language, onNewScan }) => {
  const t = translations[language];

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedAssetId, setSelectedAssetId] = useState<string>('DR-0182');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [assetName, setAssetName] = useState<string>('');
  const [assetType, setAssetType] = useState<string>('Drainage');
  const [assetNotes, setAssetNotes] = useState<string>('');

  const [assets, setAssets] = useState([
    { id: 'DR-0182', name: 'Culvert & Stormwater Main #18', type: 'Drainage', condition: 'Degraded', risk: 72, riskPred: 89, overdue: '312 days overdue', notes: 'Severe siltation bottleneck near Secondary Hospital emergency exit.' },
    { id: 'RD-0941', name: 'Arterial Corridor 4th Cross', type: 'Roads', condition: 'Moderate', risk: 54, riskPred: 68, overdue: '45 days overdue', notes: 'Sub-grade micro-fissures and surface pothole expansion.' },
    { id: 'WT-0412', name: 'Drinking Water Trunk Line A', type: 'Water Infrastructure', condition: 'Nominal', risk: 18, riskPred: 22, overdue: 'On Schedule', notes: 'Hydraulic pressure stabilized at 4.2 bar.' },
    { id: 'LT-0310', name: 'Ward 18 Smart Streetlighting', type: 'Streetlights', condition: 'Nominal', risk: 12, riskPred: 14, overdue: 'On Schedule', notes: 'All 48 LED luminaires operating on automated lux sensor.' },
    { id: 'PF-0082', name: 'Central Bus Terminal Catchpit', type: 'Public Facilities', condition: 'Critical', risk: 81, riskPred: 94, overdue: '180 days overdue', notes: 'Solid municipal debris inflow obstructing primary stormwater intake.' },
  ]);

  const alerts = [
    { id: 1, title: 'Critical Risk: Stormwater Culvert DR-0182', message: 'Siltation choke at 65%. 45mm rain forecast creates imminent spillover risk onto arterial transit road.', type: 'critical' },
    { id: 2, title: 'Maintenance Gap: Bus Terminal Catchpit PF-0082', message: 'Trash screen cleaning 180 days overdue against municipal schedule.', type: 'warning' },
    { id: 3, title: 'Nominal Status: Water Main WT-0412', message: 'Acoustic leak telemetry confirms zero structural loss along 2.4km sector.', type: 'info' },
  ];

  const handleCreateAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetName.trim()) return;
    const newA = {
      id: `AST-00${assets.length + 1}`,
      name: assetName,
      type: assetType,
      condition: 'Nominal',
      risk: 25,
      riskPred: 30,
      overdue: 'On Schedule',
      notes: assetNotes || 'Newly registered infrastructure asset.'
    };
    setAssets(prev => [...prev, newA]);
    setIsModalOpen(false);
    setAssetName('');
    setAssetNotes('');
  };

  const filteredAssets = activeCategory === 'ALL' 
    ? assets 
    : assets.filter(a => a.type.toLowerCase().includes(activeCategory.toLowerCase()));

  const selectedAsset = assets.find(a => a.id === selectedAssetId) || assets[0];

  return (
    <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-800 border border-green-200 text-xs font-semibold mb-2">
            <Shield className="w-3.5 h-3.5 text-green-700" />
            <span>INFRASTRUCTURE DIGITAL TWIN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Assets & Zones Digital Twin Registry
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Continuous spatial telemetry across municipal roads, stormwater drains, water mains, lighting, and public facilities
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Infrastructure Asset</span>
        </button>
      </div>

      {/* Smart Infrastructure Risk Alerts */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-600" />
          <span>Smart Spatial Escalation Alerts</span>
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Automated risk triggers synthesized from IoT water gauges, optical defect reports, and maintenance records
        </p>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs ${
                alert.type === 'warning'
                  ? 'bg-amber-50 border-amber-200 text-amber-900'
                  : alert.type === 'critical'
                  ? 'bg-red-50 border-red-200 text-red-900'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              {alert.type === 'warning' || alert.type === 'critical' ? (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              )}
              <div className="flex-1">
                <span className="font-bold block">{alert.title}</span>
                <span className="text-[11px] leading-relaxed block mt-0.5">{alert.message}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 11: DIGITAL TWIN MAP INSIDE EXISTING CARD FRAMEWORK */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-green-700" />
              <span>Ward 18 Spatial Digital Twin Map</span>
            </h3>
            <p className="text-xs text-slate-500">Interactive asset layer within the existing clean light card framework</p>
          </div>

          {/* Asset Category Filters */}
          <div className="flex flex-wrap items-center gap-1 text-xs">
            {['ALL', 'Roads', 'Drainage', 'Water Infrastructure', 'Streetlights', 'Public Facilities'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-green-800 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vector Map Inside Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          <div className="lg:col-span-8 relative rounded-xl bg-[#F1F5F9] aspect-[16/9] overflow-hidden border border-slate-300 p-4 shadow-inner">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
              <defs>
                <pattern id="cardGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#CBD5E1" strokeWidth="0.75" strokeOpacity="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cardGrid)" />
              {/* Roads */}
              <path d="M 30 70 Q 220 110 420 80 T 720 190" fill="none" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" />
              <path d="M 30 70 Q 220 110 420 80 T 720 190" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M 140 20 L 160 270 L 520 250" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
              {/* Drainage */}
              <path d="M 340 40 L 350 280" fill="none" stroke="#0284C7" strokeWidth="4" strokeDasharray="5 3" />
              {/* Water Infrastructure */}
              <path d="M 200 170 L 600 190" fill="none" stroke="#059669" strokeWidth="3" />
              {/* Streetlights */}
              <circle cx="100" cy="85" r="4" fill="#F59E0B" />
              <circle cx="280" cy="98" r="4" fill="#F59E0B" />
              <circle cx="500" cy="115" r="4" fill="#F59E0B" />
            </svg>

            {/* Marker 1: DR-0182 (Critical Drainage) */}
            <div 
              onClick={() => setSelectedAssetId('DR-0182')}
              className="absolute top-[48%] left-[45%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 rounded-full bg-red-500/30 animate-ping"></span>
                <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-white shadow-md flex items-center justify-center text-white text-[9px] font-bold">
                  !
                </div>
              </div>
              <div className="bg-white text-slate-900 border border-slate-300 font-bold text-[10px] px-2 py-0.5 rounded shadow-sm mt-1 whitespace-nowrap">
                DR-0182 (Critical Drain)
              </div>
            </div>

            {/* Marker 2: RD-0941 */}
            <div 
              onClick={() => setSelectedAssetId('RD-0941')}
              className="absolute top-[28%] left-[22%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
            >
              <div className="w-4 h-4 rounded-full bg-amber-500 border-2 border-white shadow-md"></div>
              <div className="bg-white text-slate-800 border border-slate-300 font-medium text-[9px] px-1.5 py-0.5 rounded shadow-xs mt-1 whitespace-nowrap">
                RD-0941 (Road)
              </div>
            </div>

            {/* Marker 3: WT-0412 */}
            <div 
              onClick={() => setSelectedAssetId('WT-0412')}
              className="absolute top-[65%] left-[72%] -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
            >
              <div className="w-4 h-4 rounded-full bg-emerald-600 border-2 border-white shadow-md"></div>
              <div className="bg-white text-slate-800 border border-slate-300 font-medium text-[9px] px-1.5 py-0.5 rounded shadow-xs mt-1 whitespace-nowrap">
                WT-0412 (Water)
              </div>
            </div>

            <div className="absolute bottom-3 left-3 bg-white/95 text-slate-700 font-mono text-[10px] font-semibold px-2.5 py-1 rounded border border-slate-300 shadow-xs">
              COORDINATES: 12.9716° N, 77.5946° E • SENSORS ONLINE: 48
            </div>
          </div>

          {/* Right Selected Asset Details */}
          <div className="lg:col-span-4 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">SELECTED ASSET</span>
                <h4 className="text-base font-extrabold text-slate-900">{selectedAsset.id}</h4>
              </div>
              <span className={`px-2 py-0.5 rounded font-bold font-mono text-[11px] border ${
                selectedAsset.condition === 'Critical' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-800 border-emerald-200'
              }`}>
                {selectedAsset.condition}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Asset Name:</span>
                <span className="font-bold text-slate-800">{selectedAsset.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Asset Type:</span>
                <span className="font-bold text-slate-800">{selectedAsset.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Current Risk Index:</span>
                <span className="font-bold text-red-600 font-mono">{selectedAsset.risk} / 100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">14-Day Predicted Risk:</span>
                <span className="font-bold text-purple-700 font-mono">{selectedAsset.riskPred} / 100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Maintenance Schedule:</span>
                <span className="font-bold text-slate-700">{selectedAsset.overdue}</span>
              </div>
            </div>

            <p className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 text-[11px] leading-relaxed">
              {selectedAsset.notes}
            </p>

            <button
              onClick={onNewScan}
              className="w-full py-2 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <span>Analyze Asset Evidence</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Assets Grid */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">
          Monitored Infrastructure Assets & Structural Risk
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => setSelectedAssetId(asset.id)}
              className={`bg-white rounded-2xl border p-5 shadow-xs flex flex-col justify-between cursor-pointer transition-all ${
                selectedAssetId === asset.id ? 'border-green-600 ring-2 ring-green-600/20' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                    {asset.id}
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                    asset.condition === 'Nominal'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : asset.condition === 'Moderate'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-red-50 text-red-800 border-red-200'
                  }`}>
                    {asset.condition}
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-slate-900 mb-0.5">
                  {asset.name}
                </h4>
                <p className="text-xs text-slate-500 mb-2">
                  Category: <span className="font-semibold text-slate-700">{asset.type}</span>
                </p>

                <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed mb-4">
                  {asset.notes}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  Risk: <strong className="text-slate-800 font-mono">{asset.risk}/100</strong>
                </span>
                <span className="font-semibold text-green-700 hover:text-green-800 flex items-center gap-1">
                  <span>Inspect</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for registering Asset */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Register Infrastructure Asset</h3>
            <p className="text-xs text-slate-500 mb-4">Record asset metadata for continuous digital twin telemetry</p>

            <form onSubmit={handleCreateAsset} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Asset Name / Location</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Stormwater Siphon Culvert #14"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-green-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Infrastructure Category</label>
                <select
                  value={assetType}
                  onChange={(e) => setAssetType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-green-600 focus:outline-hidden"
                >
                  <option value="Roads">Roads & Arterial Corridors</option>
                  <option value="Drainage">Drainage & Stormwater Conduits</option>
                  <option value="Water Infrastructure">Water Supply Mains</option>
                  <option value="Streetlights">Streetlighting & Power Grid</option>
                  <option value="Public Facilities">Public Facilities & Transit Hubs</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Engineering Notes & Maintenance Cycle</label>
                <textarea
                  placeholder="e.g. 1.2m reinforced concrete culvert, annual monsoon desilting cycle"
                  value={assetNotes}
                  onChange={(e) => setAssetNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-green-600 focus:outline-hidden"
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-green-800 text-white font-semibold"
                >
                  Save Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
