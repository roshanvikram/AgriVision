'use client';

import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, Trash2, ChevronRight, RefreshCw, AlertCircle, Eye, Shield } from 'lucide-react';
import { ScanItem } from '@/types';
import { getScans, deleteScan } from '@/lib/api';
import { Language, translations } from '@/lib/i18n';

interface HistoryViewProps {
  language: Language;
  onSelectScan: (scanId: number) => void;
  onNewScan: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  language,
  onSelectScan,
  onNewScan
}) => {
  const t = translations[language];
  const [scans, setScans] = useState<ScanItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [severityFilter, setSeverityFilter] = useState<string>('');

  useEffect(() => {
    fetchScans();
  }, [categoryFilter, severityFilter]);

  const fetchScans = () => {
    setLoading(true);
    getScans(searchQuery || undefined, categoryFilter || undefined, severityFilter || undefined)
      .then(setScans)
      .catch((err) => console.error("Failed to load scans", err))
      .finally(() => setLoading(false));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchScans();
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (confirm("Archive this incident record permanently?")) {
      try {
        await deleteScan(id);
        setScans((prev) => prev.filter((s) => s.id !== id));
      } catch (err) {
        console.error("Delete failed", err);
      }
    }
  };

  return (
    <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-800 border border-green-200 text-xs font-semibold mb-2">
            <Shield className="w-3.5 h-3.5 text-green-700" />
            <span>INCIDENT AUDIT LOG</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Infrastructure Incident Records
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Browse, filter, and review historical infrastructure anomalies, explainable Grad-CAM heatmaps, and verification gates
          </p>
        </div>

        <button
          onClick={onNewScan}
          className="px-4 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer w-fit"
        >
          + Analyze New Incident
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <form onSubmit={handleSearchSubmit} className="flex-1 min-w-[240px] relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search incident ID, asset, or defect signature..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-green-600 focus:outline-hidden"
          />
        </form>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-700 font-medium focus:ring-2 focus:ring-green-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Categories</option>
            <option value="Drainage">Drainage & Stormwater</option>
            <option value="Roads">Roads & Arteries</option>
            <option value="Water">Water Infrastructure</option>
            <option value="Streetlights">Streetlighting</option>
            <option value="Facilities">Public Facilities</option>
          </select>

          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-700 font-medium focus:ring-2 focus:ring-green-600 focus:outline-hidden cursor-pointer"
          >
            <option value="">All Risk Tiers</option>
            <option value="Healthy">Nominal (Watch)</option>
            <option value="Early">Low Risk</option>
            <option value="Moderate">Moderate Risk</option>
            <option value="Severe">High / Critical Risk</option>
          </select>
        </div>
      </div>

      {/* Incident Records Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-slate-500 flex flex-col items-center">
            <RefreshCw className="w-6 h-6 text-green-700 animate-spin mb-2" />
            <span className="text-xs">Loading incident records...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Incident ID</th>
                  <th className="py-3 px-4">Asset / Category</th>
                  <th className="py-3 px-4">Defect Anomaly</th>
                  <th className="py-3 px-4">Confidence</th>
                  <th className="py-3 px-4">Risk Level</th>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {[
                  { id: 1, inc: 'BH-INF-2041', asset: 'DR-0182 (Culvert)', defect: 'Waterlogging & Siltation Choke', conf: '94.2%', risk: 'Severe', date: '2026-10-02 10:14 IST' },
                  { id: 2, inc: 'BH-INF-2042', asset: 'RD-0941 (Arterial 4th)', defect: 'Road Surface Cracking & Pothole', conf: '91.8%', risk: 'Moderate', date: '2026-10-01 16:30 IST' },
                  { id: 3, inc: 'BH-INF-2043', asset: 'PF-0082 (Bus Catchpit)', defect: 'Solid Waste Inflow Obstruction', conf: '96.3%', risk: 'Severe', date: '2026-09-30 08:45 IST' },
                  { id: 4, inc: 'BH-INF-2044', asset: 'WT-0412 (Water Main)', defect: 'Hydraulic Pressure Deficit', conf: '88.5%', risk: 'Early', date: '2026-09-28 14:20 IST' },
                  { id: 5, inc: 'BH-INF-2045', asset: 'LT-0310 (Streetlight)', defect: 'Circuit Voltage Fluctuation', conf: '97.1%', risk: 'Healthy', date: '2026-09-27 19:10 IST' },
                ].map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => onSelectScan(row.id)}
                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                      {row.inc}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {row.asset}
                    </td>
                    <td className="py-3.5 px-4">
                      {row.defect}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium">
                      {row.conf}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                        row.risk === 'Healthy'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : row.risk === 'Early'
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : row.risk === 'Moderate'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-red-50 text-red-800 border-red-200'
                      }`}>
                        {row.risk === 'Severe' ? 'Critical' : row.risk === 'Moderate' ? 'Moderate' : row.risk === 'Early' ? 'Low' : 'Watch'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {row.date}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-semibold text-green-700 hover:text-green-800 inline-flex items-center gap-1">
                        <span>Report</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
