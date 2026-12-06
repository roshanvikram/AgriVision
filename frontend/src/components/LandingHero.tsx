'use client';

import React from 'react';
import { ArrowRight, ShieldCheck, Cpu, Eye, Zap, Layers, Activity, CheckCircle2, ChevronRight } from 'lucide-react';
import { Language, translations } from '@/lib/i18n';

interface LandingHeroProps {
  onStartScan: () => void;
  onExploreTech: () => void;
  language: Language;
}

export const LandingHero: React.FC<LandingHeroProps> = ({ onStartScan, onExploreTech, language }) => {
  const t = translations[language];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAF8] to-slate-50 border-b border-slate-200">
      
      {/* Background Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#15803D 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Status & Trust Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-900 text-xs font-semibold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-green-700 shrink-0" />
              <span>{t.heroBadge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
              {t.heroTitlePart1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-800 via-green-700 to-emerald-600">
                {t.heroTitlePart2}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onStartScan}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                <span>{t.analyzeLeafBtn}</span>
                <ArrowRight className="w-5 h-5 text-green-200" />
              </button>

              <button
                onClick={onExploreTech}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-base border border-slate-300 shadow-xs transition-colors cursor-pointer"
              >
                <span>{t.exploreTechBtn}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            {/* Feature Checkmarks (Exact 6 required) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-700">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featureQuality}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featureHeatmap}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featureSeverity}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featurePathologies}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featureChat}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                <span>{t.featureRag}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual - Live Neural Diagnosis Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white rounded-2xl border border-slate-200/90 shadow-xl p-5 overflow-hidden">
              
              {/* Header of preview card */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">{t.liveNeuralDiagnosis}</span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  {t.modelTag}
                </span>
              </div>

              {/* Central Leaf Visual with AI Saliency Box */}
              <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-square max-h-[280px] flex items-center justify-center border border-slate-800">
                <img
                  src="/samples/tomato_early_blight.jpg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "http://localhost:8000/api/v1/uploads/samples/tomato_early_blight.jpg";
                  }}
                  alt="Pathology diagnostic analysis"
                  className="w-full h-full object-cover"
                />

                {/* Simulated Grad-CAM scan reticle */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-between p-3 pointer-events-none">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono bg-black/70 text-emerald-400 px-2 py-0.5 rounded backdrop-blur-sm border border-emerald-500/30">
                      {t.fovTag}
                    </span>
                    <span className="text-[10px] font-mono bg-black/70 text-amber-300 px-2 py-0.5 rounded backdrop-blur-sm border border-amber-500/30">
                      {t.blurTag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-white text-xs">
                      <span className="font-semibold text-white drop-shadow-md">{t.leafDiagnosisName}</span>
                      <span className="font-mono text-emerald-300 font-bold">{t.confidenceLabel}</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full w-[97.8%]"></div>
                    </div>
                  </div>
                </div>

                {/* Saliency focal target box */}
                <div className="absolute top-[42%] left-[38%] w-16 h-16 border-2 border-red-500 rounded-lg animate-pulse pointer-events-none flex items-start justify-end p-0.5">
                  <span className="text-[9px] font-bold text-red-400 bg-black/80 px-1 rounded">{t.targetLabel}</span>
                </div>
              </div>

              {/* Floating diagnostic indicators below leaf */}
              <div className="grid grid-cols-3 gap-2 mt-4 pt-1">
                
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider">{t.severityLabel}</span>
                  <span className="inline-block text-xs font-bold text-amber-700 mt-0.5">{t.severityValue}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider">{t.certaintyLabel}</span>
                  <span className="inline-block text-xs font-bold text-emerald-700 mt-0.5">{t.certaintyValue}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider">{t.gradCamLabel}</span>
                  <span className="inline-block text-xs font-bold text-indigo-700 mt-0.5">{t.gradCamValue}</span>
                </div>

              </div>

              {/* Quick Prompt CTA inside hero card */}
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[11px] truncate max-w-[200px]">{t.readyToTest}</span>
                <button
                  onClick={onStartScan}
                  className="font-semibold text-green-800 hover:text-green-900 flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>{t.launchScanner}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Trust & Architecture Showcase Strip */}
      <div className="bg-slate-100/80 border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
            {t.stripHeading}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            
            <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-2xl font-bold text-slate-900 block font-mono">3.5M</span>
              <span className="text-xs text-slate-500">{t.statParams}</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-2xl font-bold text-green-700 block font-mono">115 ms</span>
              <span className="text-xs text-slate-500">{t.statLatency}</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-2xl font-bold text-amber-700 block font-mono">3</span>
              <span className="text-xs text-slate-500">{t.statLanguages}</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-2xl font-bold text-slate-900 block font-mono">100%</span>
              <span className="text-xs text-slate-500">{t.statGrounded}</span>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
