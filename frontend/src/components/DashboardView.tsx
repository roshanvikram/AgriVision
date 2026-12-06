'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Activity, ShieldCheck, AlertTriangle, Eye, ArrowUpRight, 
  Calendar, RefreshCw, ChevronRight, TrendingUp, Sparkles, Filter, 
  Shield, CheckCircle2, ArrowRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { DashboardOverview, ScanItem } from '@/types';
import { getDashboard } from '@/lib/api';
import { Language, translations } from '@/lib/i18n';
import { CalendarHeatmap } from '@/components/CalendarHeatmap';

interface DashboardViewProps {
  language: Language;
  onSelectScan: (scanId: number) => void;
  onNewScan: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  onSelectScan,
  onNewScan
}) => {
  const t = translations[language];
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = () => {
    setLoading(true);
    getDashboard()
      .then(setData)
      .catch((err) => console.error("Dashboard load failed", err))
      .finally(() => setLoading(false));
  };

  const COLORS = ['#15803D', '#EAB308', '#F97316', '#DC2626', '#3B82F6', '#8B5CF6'];

  const incidentTrend = [
    { day: 'Mon', nominal: 42, critical: 4 },
    { day: 'Tue', nominal: 38, critical: 6 },
    { day: 'Wed', nominal: 45, critical: 3 },
    { day: 'Thu', nominal: 50, critical: 8 },
    { day: 'Fri', nominal: 48, critical: 5 },
    { day: 'Sat', nominal: 39, critical: 2 },
    { day: 'Sun', nominal: 35, critical: 1 },
  ];

  const failureCategories = [
    { name: language === 'ta' ? 'நீர் தேங்குதல் & வடிகால்' : language === 'hi' ? 'जलभराव व जल निकासी' : 'Drainage & Waterlogging', count: 48 },
    { name: language === 'ta' ? 'சாலை சேதம் & விரிசல்கள்' : language === 'hi' ? 'सड़क क्षरण व दरारें' : 'Road Deterioration', count: 34 },
    { name: language === 'ta' ? 'மதகு அடைப்புகள்' : language === 'hi' ? 'पुलिया कचरा अवरोध' : 'Culvert Obstruction', count: 26 },
    { name: language === 'ta' ? 'இலை கருகல் & தாவர குறைபாடு' : language === 'hi' ? 'पत्ती झुलसा व विकृति' : 'Foliar Early Blight', count: 18 },
    { name: language === 'ta' ? 'கட்டமைப்பு தள ஆய்வுகள்' : language === 'hi' ? 'संरचनात्मक स्थल निरीक्षण' : 'Facility Structural Siting', count: 12 },
  ];

  if (loading) {
    return (
      <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-16 flex flex-col items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 text-green-700 animate-spin mb-3" />
        <p className="text-sm font-semibold text-slate-600">{t.analyzingText}</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-800 border border-green-200 text-xs font-semibold mb-2">
            <Shield className="w-3.5 h-3.5 text-green-700" />
            <span>{t.appName} • {t.navDashboard}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.dashTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl">
            {t.dashSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={loadDashboard}
            className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer shadow-2xs"
            title="Refresh Telemetry"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={onNewScan}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-xs shadow-sm transition-all cursor-pointer w-fit"
          >
            <Sparkles className="w-4 h-4 text-green-300" />
            <span>{t.analyzeLeafBtn}</span>
          </button>
        </div>
      </div>

      {/* 5 Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Metric 1: Infrastructure Health */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">{t.metricHealth}</span>
            <span className="text-3xl font-black text-slate-900 mt-1 block font-mono">88.4%</span>
            <span className="text-[11px] text-green-700 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> {t.nominalStatus}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2: Critical Incidents */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">{t.metricCritical}</span>
            <span className="text-3xl font-black text-red-600 mt-1 block font-mono">2</span>
            <span className="text-[11px] text-red-700 font-semibold block mt-1">{t.immediateReview}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3: Predictive Alerts */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">{t.metricPredictive}</span>
            <span className="text-3xl font-black text-amber-700 mt-1 block font-mono">4</span>
            <span className="text-[11px] text-amber-800 font-semibold block mt-1">{t.daysEscalation}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4: Active Interventions */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">{t.metricActive}</span>
            <span className="text-3xl font-black text-blue-700 mt-1 block font-mono">3</span>
            <span className="text-[11px] text-blue-800 font-semibold block mt-1">{t.fieldWorkOrders}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-700 shrink-0">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 5: Verified Resolutions */}
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">{t.metricVerified}</span>
            <span className="text-3xl font-black text-emerald-700 mt-1 block font-mono">12</span>
            <span className="text-[11px] text-emerald-800 font-semibold block mt-1">{t.closedLoop}</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Analysis Spotlight Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t.liveNeuralDiagnosis}</span>
              <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 font-mono text-[10px] font-bold">
                {t.highRisk}
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-sm font-semibold text-slate-500">{t.colAsset}: <span className="font-mono font-bold text-slate-900">DR-0182 (Stormwater Culvert & Foliar Zone)</span></div>
              <h3 className="text-xl font-extrabold text-slate-900">
                {language === 'ta' ? 'வடிகால் அடைப்பு மற்றும் தக்காளி ஆரம்பகால கருகல்' : language === 'hi' ? 'जल निकासी अवरोध एवं टमाटर अगेती झुलसा' : 'Waterlogging & Tomato Early Blight Pathology'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                • {t.featureQuality}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                • {t.featureHeatmap}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                • {t.featureSeverity}
              </span>
            </div>
          </div>

          {/* Metrics & Actions inside Intelligence Card */}
          <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-center sm:text-left">
              <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.confidenceTitle}</span>
              <span className="text-2xl font-black text-emerald-800 font-mono">94.2%</span>
            </div>

            <div className="text-center sm:text-left">
              <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.severityTitle}</span>
              <span className="text-2xl font-black text-red-600 font-mono">87 / 100</span>
            </div>

            <div className="text-center sm:text-left">
              <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">{t.colRisk}</span>
              <span className="inline-block text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-300 mt-1">
                {t.immediateReview}
              </span>
            </div>

            <div className="flex items-center gap-2 pt-2 sm:pt-0">
              <button
                onClick={() => onSelectScan(1)}
                className="px-3.5 py-2 rounded-xl bg-green-800 hover:bg-green-900 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>{t.inspectBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-green-200" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Middle Row: Trend Chart & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Weekly Incident Trend Chart */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">{t.chartTrendTitle}</h3>
              <p className="text-xs text-slate-500">{t.chartTrendSubtitle}</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-600"></span> {t.nominalStatus}</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500"></span> {t.metricCritical}</span>
            </div>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={incidentTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorNominal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#15803D" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#15803D" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94A3B8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 12 }} 
                />
                <Area type="monotone" dataKey="nominal" stroke="#15803D" strokeWidth={2} fillOpacity={1} fill="url(#colorNominal)" name="Nominal Signals" />
                <Area type="monotone" dataKey="critical" stroke="#DC2626" strokeWidth={2} fillOpacity={1} fill="url(#colorCritical)" name="Critical Risks" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Failure Category Distribution */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1">{t.chartCategoryTitle}</h3>
            <p className="text-xs text-slate-500 mb-2">{t.chartCategorySubtitle}</p>

            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={failureCategories}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                  >
                    {failureCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: 8, border: '1px solid #E2E8F0', fontSize: 11 }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
            {failureCategories.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-700 truncate max-w-[180px]">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                  <span className="truncate">{item.name}</span>
                </span>
                <span className="font-mono font-semibold text-slate-900">{item.count}</span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Energy Consumption & Environmental Stress Heatmap */}
      <CalendarHeatmap language={language} />

      {/* Bottom: Recent Telemetry Records Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">{t.tableRecentTitle}</h3>
            <p className="text-xs text-slate-500">{t.tableRecentSubtitle}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                <th className="pb-3 px-3">{t.colAsset}</th>
                <th className="pb-3 px-3">{t.colAnomaly}</th>
                <th className="pb-3 px-3">{t.colConfidence}</th>
                <th className="pb-3 px-3">{t.colRisk}</th>
                <th className="pb-3 px-3">{t.colDate}</th>
                <th className="pb-3 px-3 text-right">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {[
                { 
                  id: 1, 
                  asset: 'DR-0182', 
                  anomaly: language === 'ta' ? 'தக்காளி ஆரம்ப கருகல் & வடிகால் அடைப்பு' : language === 'hi' ? 'टमाटर अगेती झुलसा व जलभराव' : 'Tomato Early Blight & Culvert Siltation', 
                  conf: 0.942, 
                  risk: t.highRisk, 
                  date: '2026-10-02' 
                },
                { 
                  id: 2, 
                  asset: 'RD-0941', 
                  anomaly: language === 'ta' ? 'மக்காச்சோளம் இலை கருகல் & சாலை விரிசல்' : language === 'hi' ? 'मक्का पत्ती झुलसा व सड़क दरार' : 'Corn Northern Leaf Blight & Pavement Fissure', 
                  conf: 0.918, 
                  risk: t.modRisk, 
                  date: '2026-10-01' 
                },
                { 
                  id: 3, 
                  asset: 'WT-0412', 
                  anomaly: language === 'ta' ? 'ஆப்பிள் ஸ்கேப் பூஞ்சை & அழுத்த குறைவு' : language === 'hi' ? 'सेब पपड़ी कवक व हाइड्रोलिक दबाव कमी' : 'Apple Scab Foliar Lesion & Pressure Deficit', 
                  conf: 0.885, 
                  risk: t.lowRisk, 
                  date: '2026-09-30' 
                },
                { 
                  id: 4, 
                  asset: 'CV-0012', 
                  anomaly: language === 'ta' ? 'மதகு கழிவு அடைப்பு & இலை தேக்கம்' : language === 'hi' ? 'पुलिया कचरा अवरोध' : 'Culvert Debris Inflow Obstruction', 
                  conf: 0.963, 
                  risk: t.highRisk, 
                  date: '2026-09-29' 
                },
              ].map((row) => (
                <tr 
                  key={row.id} 
                  onClick={() => onSelectScan(row.id)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">
                    {row.asset}
                  </td>
                  <td className="py-3 px-3">
                    <span className="font-medium text-slate-900">
                      {row.anomaly}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-medium">
                    {Math.round(row.conf * 100)}%
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                      row.risk === t.lowRisk
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : row.risk === t.modRisk
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-red-50 text-red-800 border-red-200'
                    }`}>
                      {row.risk}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {row.date}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="font-semibold text-green-700 hover:text-green-800 flex items-center justify-end gap-1">
                      <span>{t.inspectBtn}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
