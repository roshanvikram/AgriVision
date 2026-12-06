'use client';

import React, { useState, useMemo } from 'react';
import { Zap, Calendar, TrendingUp, Info, Sun, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface CalendarHeatmapProps {
  language: Language;
}

interface DayData {
  dayNumber: number;
  dateStr: string;
  value: number; // in kWh
  colorClass: string;
  temp: number;
  condition: string;
  incidentCount: number;
}

interface MonthData {
  name: string;
  year: number;
  startDayOfWeek: number; // 0 for Sunday, 1 for Monday...
  days: DayData[];
}

export const CalendarHeatmap: React.FC<CalendarHeatmapProps> = ({ language }) => {
  const t = translations[language];

  const [activeMetric, setActiveMetric] = useState<'energy' | 'stress'>('energy');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [hoveredDay, setHoveredDay] = useState<DayData | null>(null);

  // Color generator based on consumption value
  const getColor = (val: number): string => {
    if (val < 2200) return 'bg-[#15803D] hover:ring-2 hover:ring-emerald-400'; // Dark green (< 2.2K)
    if (val < 3600) return 'bg-[#84CC16] hover:ring-2 hover:ring-lime-300';    // Light green (2.2K - 3.6K)
    if (val < 4400) return 'bg-[#FBBF24] hover:ring-2 hover:ring-amber-300';   // Yellow (3.6K - 4.4K)
    if (val < 5100) return 'bg-[#F97316] hover:ring-2 hover:ring-orange-400';  // Orange (4.4K - 5.1K)
    return 'bg-[#DC2626] hover:ring-2 hover:ring-red-400';                     // Red (> 5.1K)
  };

  // Generate realistic historical calendar dataset matching the screenshot
  const allMonths: MonthData[] = useMemo(() => {
    const monthConfigs = [
      // Row 1
      { name: 'December', year: 2021, startDay: 3, totalDays: 31, baseVal: 1800, tempBase: 18 },
      { name: 'January', year: 2022, startDay: 6, totalDays: 31, baseVal: 1600, tempBase: 15 },
      { name: 'February', year: 2022, startDay: 2, totalDays: 28, baseVal: 1900, tempBase: 20 },
      { name: 'March', year: 2022, startDay: 2, totalDays: 31, baseVal: 2800, tempBase: 28 },
      { name: 'April', year: 2022, startDay: 5, totalDays: 30, baseVal: 3900, tempBase: 36 },

      // Row 2
      { name: 'May', year: 2022, startDay: 0, totalDays: 31, baseVal: 4800, tempBase: 42 },
      { name: 'June', year: 2022, startDay: 3, totalDays: 30, baseVal: 5200, tempBase: 44 },
      { name: 'July', year: 2022, startDay: 5, totalDays: 31, baseVal: 4900, tempBase: 39 },
      { name: 'August', year: 2022, startDay: 1, totalDays: 31, baseVal: 4600, tempBase: 35 },
      { name: 'September', year: 2022, startDay: 4, totalDays: 30, baseVal: 3800, tempBase: 33 },

      // Row 3
      { name: 'October', year: 2022, startDay: 6, totalDays: 31, baseVal: 3200, tempBase: 29 },
      { name: 'November', year: 2022, startDay: 2, totalDays: 30, baseVal: 2400, tempBase: 24 },
      { name: 'December', year: 2022, startDay: 4, totalDays: 31, baseVal: 1900, tempBase: 17 },
      { name: 'January', year: 2023, startDay: 0, totalDays: 31, baseVal: 1700, tempBase: 14 },
      { name: 'February', year: 2023, startDay: 3, totalDays: 28, baseVal: 2200, tempBase: 22 },

      // Row 4
      { name: 'March', year: 2023, startDay: 3, totalDays: 31, baseVal: 3400, tempBase: 30 },
      { name: 'April', year: 2023, startDay: 6, totalDays: 30, baseVal: 4500, tempBase: 38 },
      { name: 'May', year: 2023, startDay: 1, totalDays: 31, baseVal: 5350, tempBase: 43 },
      { name: 'June', year: 2023, startDay: 4, totalDays: 30, baseVal: 4100, tempBase: 39 },
    ];

    return monthConfigs.map((cfg) => {
      const days: DayData[] = [];
      for (let d = 1; d <= cfg.totalDays; d++) {
        // Controlled pseudorandom noise for realistic calendar variance
        const seed = Math.sin(cfg.year * 100 + cfg.startDay * 10 + d) * 10000;
        const variance = (seed - Math.floor(seed)) * 900 - 450;
        const value = Math.max(1200, Math.round(cfg.baseVal + variance));
        const temp = Math.round((cfg.tempBase + (value > 4500 ? 3 : -2)) * 10) / 10;
        
        let condition = 'Nominal Weather';
        let incidentCount = 0;
        if (value > 5100) {
          condition = 'Severe Heatwave / Overload';
          incidentCount = Math.floor((seed - Math.floor(seed)) * 3) + 1;
        } else if (value > 4400) {
          condition = 'High Ambient Temperature';
          incidentCount = Math.random() > 0.6 ? 1 : 0;
        }

        days.push({
          dayNumber: d,
          dateStr: `${cfg.name} ${d}, ${cfg.year}`,
          value,
          colorClass: getColor(value),
          temp,
          condition,
          incidentCount
        });
      }

      return {
        name: cfg.name,
        year: cfg.year,
        startDayOfWeek: cfg.startDay,
        days
      };
    });
  }, []);

  const filteredMonths = useMemo(() => {
    if (selectedYear === 'all') return allMonths;
    return allMonths.filter(m => m.year.toString() === selectedYear);
  }, [allMonths, selectedYear]);

  // Month name translation helper
  const translateMonth = (mName: string) => {
    const monthMap: Record<string, { ta: string; hi: string }> = {
      'January': { ta: 'ஜனவரி', hi: 'जनवरी' },
      'February': { ta: 'பிப்ரவரி', hi: 'फ़रवरी' },
      'March': { ta: 'மார்ச்', hi: 'मार्च' },
      'April': { ta: 'ஏப்ரல்', hi: 'अप्रैल' },
      'May': { ta: 'மே', hi: 'मई' },
      'June': { ta: 'ஜூன்', hi: 'जून' },
      'July': { ta: 'ஜூலை', hi: 'जुलाई' },
      'August': { ta: 'ஆகஸ்ட்', hi: 'अगस्त' },
      'September': { ta: 'செப்டம்பர்', hi: 'सितंबर' },
      'October': { ta: 'அக்டோபர்', hi: 'अक्टूबर' },
      'November': { ta: 'நவம்பர்', hi: 'नवंबर' },
      'December': { ta: 'டிசம்பர்', hi: 'दिसंबर' },
    };

    if (language === 'ta' && monthMap[mName]) return monthMap[mName].ta;
    if (language === 'hi' && monthMap[mName]) return monthMap[mName].hi;
    return mName;
  };

  const dayHeaders = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      
      {/* Header and Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-8 h-8 rounded-lg bg-green-50 border border-green-200 flex items-center justify-center text-green-700">
              <Zap className="w-4 h-4 fill-green-600" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.heatmapTitle}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
            {t.heatmapSubtitle}
          </p>
        </div>

        {/* Year Filter & Metric Toggle */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setSelectedYear('all')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                selectedYear === 'all' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All (2021-23)
            </button>
            <button
              onClick={() => setSelectedYear('2022')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                selectedYear === '2022' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2022
            </button>
            <button
              onClick={() => setSelectedYear('2023')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                selectedYear === '2023' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2023
            </button>
          </div>
        </div>
      </div>

      {/* Legend & Subtitle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <h3 className="text-sm font-bold text-slate-800">
          {t.heatmapByDate}
        </h3>

        {/* Legend Exactly Matching User Image */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#15803D] inline-block"></span>
            <span className="font-mono text-[11px]">{t.heatmapLegendLow}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#84CC16] inline-block"></span>
            <span className="font-mono text-[11px]">{t.heatmapLegendMed}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#FBBF24] inline-block"></span>
            <span className="font-mono text-[11px]">{t.heatmapLegendElevated}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#F97316] inline-block"></span>
            <span className="font-mono text-[11px]">{t.heatmapLegendHigh}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-[#DC2626] inline-block"></span>
            <span className="font-mono text-[11px]">{t.heatmapLegendCritical}</span>
          </div>
        </div>
      </div>

      {/* Multi-Month Calendar Matrix Grid */}
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 min-w-[900px]">
          {filteredMonths.map((m, mIdx) => (
            <div key={`${m.name}-${m.year}-${mIdx}`} className="bg-[#FAFBF9] rounded-2xl p-3.5 border border-slate-200/80 shadow-2xs">
              
              {/* Month & Year Title */}
              <div className="text-center font-bold text-xs text-slate-900 mb-2">
                {translateMonth(m.name)} {m.year}
              </div>

              {/* Day of Week Headers */}
              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono text-slate-400 mb-1.5 font-semibold">
                {dayHeaders.map((dh, dhi) => (
                  <span key={dhi}>{dh}</span>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Empty cells before month start */}
                {Array.from({ length: m.startDayOfWeek }).map((_, emptyIdx) => (
                  <div key={`empty-${emptyIdx}`} className="aspect-square"></div>
                ))}

                {/* Month Days */}
                {m.days.map((day) => (
                  <div
                    key={day.dateStr}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className={`aspect-square rounded-xs cursor-pointer transition-all ${day.colorClass}`}
                    title={`${day.dateStr}: ${day.value.toLocaleString()} kWh (${day.temp}°C)`}
                  />
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Interactive Telemetry Inspection Footer */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Info className="w-4 h-4 text-green-700 shrink-0" />
          <span>{t.heatmapCorrelationNote}</span>
        </div>

        {hoveredDay ? (
          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs font-mono">
            <span className="font-bold text-slate-900">{hoveredDay.dateStr}</span>
            <span className="text-emerald-700 font-extrabold">{hoveredDay.value.toLocaleString()} kWh</span>
            <span className="text-amber-700 font-semibold">{hoveredDay.temp}°C</span>
            {hoveredDay.incidentCount > 0 && (
              <span className="text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-200 text-[10px]">
                {hoveredDay.incidentCount} Alerts
              </span>
            )}
          </div>
        ) : (
          <span className="text-[11px] font-mono text-slate-400 italic">
            Hover over any day square to inspect detailed consumption & weather correlation.
          </span>
        )}
      </div>

    </div>
  );
};
