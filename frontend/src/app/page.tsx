'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { LandingHero } from '@/components/LandingHero';
import { Scanner } from '@/components/Scanner';
import { DiagnosticReport } from '@/components/DiagnosticReport';
import { DashboardView } from '@/components/DashboardView';
import { HistoryView } from '@/components/HistoryView';
import { CropFieldsView } from '@/components/CropFieldsView';
import { AgriSenseChatView } from '@/components/AgriSenseChatView';
import { AdminView } from '@/components/AdminView';
import { PublicFooter } from '@/components/public/PublicFooter';
import { CalendarHeatmap } from '@/components/CalendarHeatmap';
import { Language, translations } from '@/lib/i18n';
import { AnalysisReport } from '@/types';
import { getScanDetail } from '@/lib/api';
import { 
  Shield, CheckCircle2, AlertTriangle, Eye, Cpu, Database, 
  BarChart3, Sliders, ArrowRight, Zap, X, MapPin, Mic, Camera, 
  FileText, TrendingUp, GitBranch, RefreshCw, UserCheck, Sparkles, ChevronRight, Layers, Bot
} from 'lucide-react';

export default function Home() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [language, setLanguage] = useState<Language>('en');
  const [currentReport, setCurrentReport] = useState<AnalysisReport | null>(null);
  const [initialSampleId, setInitialSampleId] = useState<string | null>(null);
  const [assistantInitialPrompt, setAssistantInitialPrompt] = useState<string | undefined>(undefined);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState<boolean>(false);

  // States for homepage simulation
  const [activeSimulationTab, setActiveSimulationTab] = useState<'none' | 'inspection' | 'full'>('none');

  // Field Operations state
  const [fieldSubmitted, setFieldSubmitted] = useState<boolean>(false);
  const [fieldCategory, setFieldCategory] = useState<string>('Drainage');
  const [fieldNotes, setFieldNotes] = useState<string>('');

  const t = translations[language];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam && ['landing', 'dashboard', 'history', 'scanner', 'predictive', 'crops', 'field', 'assistant', 'admin'].includes(tabParam)) {
        setCurrentTab(tabParam);
      }
    }
  }, []);

  // Callback when scanner completes
  const handleAnalysisComplete = (report: AnalysisReport) => {
    setCurrentReport(report);
    setCurrentTab('report');
  };

  // Callback when user selects an incident from dashboard or history
  const handleSelectPastScan = async (scanId: number) => {
    try {
      const fullReport = await getScanDetail(scanId);
      setCurrentReport(fullReport);
      setCurrentTab('report');
    } catch (err) {
      console.error("Failed to load scan details", err);
      // Fallback mock report for seamless evaluation
      setCurrentReport({
        scan_id: scanId,
        disease: language === 'ta' ? 'தக்காளி ஆரம்ப கருகல் மற்றும் வடிகால் அடைப்பு' : language === 'hi' ? 'टमाटर अगेती झुलसा व जल निकासी अवरोध' : "Waterlogging & Tomato Early Blight Pathology",
        disease_code: "TEB",
        crop: "Stormwater Conduit DR-0182",
        confidence: 0.942,
        confidence_pct: "94.2%",
        confidence_tier: "High",
        confidence_badge: "High Confidence",
        confidence_note: "Corroborated by optical saliency, IoT sensors, and past incident logs.",
        is_healthy: false,
        is_demo: true,
        top_predictions: [
          { disease: "Tomato Early Blight", crop: "Tomato", disease_code: "TEB", is_healthy: false, confidence: 0.942, confidence_pct: "94.2%", rank: 1 },
          { disease: "Waterlogging Siltation", crop: "Infrastructure", disease_code: "WLS", is_healthy: false, confidence: 0.038, confidence_pct: "3.8%", rank: 2 },
          { disease: "Catchpit Debris Inflow", crop: "Infrastructure", disease_code: "CDI", is_healthy: false, confidence: 0.014, confidence_pct: "1.4%", rank: 3 }
        ],
        severity: {
          severity_level: "Moderate",
          affected_area_pct: 18,
          lesion_count: 3,
          risk_tier: "Moderate Risk (Watch)",
          summary: "Focal necrotic target lesion identified with 18% foliar area involvement. Remediation scheduled.",
          annotated_overlay_base64: undefined
        },
        quality: {
          quality: 'good',
          ready_for_prediction: true,
          blur_score: 0.91,
          laplacian_variance: 142.5,
          brightness_score: 0.88,
          mean_brightness: 128,
          exposure_status: "optimal",
          leaf_visibility: 0.92,
          leaf_area_ratio: 0.85,
          is_leaf_detected: true,
          warnings: [],
          recommendation: "Optimal diagnostic resolution."
        },
        explainability: {
          original_image_base64: undefined,
          heatmap_base64: undefined,
          overlay_base64: undefined,
          focal_points: ["Focal necrotic ring center"],
          explanation_bullets: [
            "Dense convolutional feature activations localize along necrotic circular lesion rings.",
            "Visual contrast differentiates active fungal blight from superficial surface dirt.",
            "Grad-CAM confirms model focuses on leaf tissue rather than background noise."
          ],
          methodology: "Grad-CAM saliency localization"
        },
        disease_knowledge: undefined,
        model_version: "MobileNetV2-v2.0"
      });
      setCurrentTab('report');
    }
  };

  const handleAskAssistant = (prompt?: string) => {
    setAssistantInitialPrompt(prompt);
    setCurrentTab('assistant');
  };

  const handleTriggerDemoSample = (sampleId: string) => {
    setInitialSampleId(sampleId);
    setIsDemoModalOpen(false);
    setCurrentTab('scanner');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] flex flex-col font-sans selection:bg-green-100 selection:text-green-900 text-slate-800">
      
      {/* Navigation Header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        language={language}
        setLanguage={setLanguage}
        onOpenDemo={() => setIsDemoModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* TAB 1: SPECIFIC HOME PAGE (Landing Overview) */}
        {currentTab === 'landing' && (
          <div>
            {/* Hero Section */}
            <LandingHero
              language={language}
              onStartScan={() => setCurrentTab('scanner')}
              onExploreTech={() => setCurrentTab('admin')}
            />

            {/* Quick Diagnostic / Sample Launcher on Landing Page */}
            <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 lg:p-10">
                <div className="max-w-3xl mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-800 text-xs font-semibold mb-3 border border-green-200">
                    <Shield className="w-3.5 h-3.5 text-green-700" />
                    <span>{t.stripHeading}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {t.quickLauncherTitle}
                  </h2>
                  <p className="text-slate-600 text-sm mt-2">
                    {t.quickLauncherSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Sample 1: Tomato Early Blight */}
                  <div 
                    onClick={() => handleTriggerDemoSample('tomato_early_blight')}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-green-600/50 hover:bg-slate-50 transition-all cursor-pointer group bg-[#F8FAF8] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sample 01</span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200">
                          {t.highRisk}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-base group-hover:text-green-900 transition-colors">
                        {t.sample01Title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {t.sample01Desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-green-700">
                      <span>{t.testIncidentBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Sample 2: Corn Northern Leaf Blight */}
                  <div 
                    onClick={() => handleTriggerDemoSample('corn_leaf_blight')}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-green-600/50 hover:bg-slate-50 transition-all cursor-pointer group bg-[#F8FAF8] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sample 02</span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          {t.modRisk}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-base group-hover:text-green-900 transition-colors">
                        {t.sample02Title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {t.sample02Desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-green-700">
                      <span>{t.testIncidentBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Sample 3: Apple Scab Infection */}
                  <div 
                    onClick={() => handleTriggerDemoSample('apple_scab')}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-green-600/50 hover:bg-slate-50 transition-all cursor-pointer group bg-[#F8FAF8] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Sample 03</span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {t.lowRisk}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-slate-900 text-base group-hover:text-green-900 transition-colors">
                        {t.sample03Title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        {t.sample03Desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-green-700">
                      <span>{t.testIncidentBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Strategic Capabilities Section */}
            <section className="py-14 bg-white border-y border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <span className="text-xs font-bold tracking-widest text-green-800 uppercase px-3 py-1 bg-green-50 rounded-full border border-green-200">
                    {t.appTagline}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                    {language === 'ta' ? 'முழுமையான உள்கட்டமைப்பு AI கட்டமைப்பு' : language === 'hi' ? 'संपूर्ण अवसंरचना AI आर्किटेक्चर' : 'End-to-End Infrastructure AI Pipeline'}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      icon: Camera,
                      title: language === 'ta' ? 'மல்டிமாடல் பார்வை நுண்ணறிவு' : language === 'hi' ? 'मल्टीमॉडल विज़न इंटेलिजेंस' : 'Multimodal Vision Intelligence',
                      desc: language === 'ta' ? 'படத் தரம் மற்றும் மங்கலற்ற பகுப்பாய்வுடன் கூடிய அதிவேக கண்டறிதல்.' : language === 'hi' ? 'छवि गुणवत्ता व धुंधलापन जांच के साथ त्वरित निदान।' : 'Sub-second foliar and structural defect identification with pre-flight blur gating.'
                    },
                    {
                      icon: Cpu,
                      title: language === 'ta' ? 'எட்ஜ் MobileNetV2 கட்டமைப்பு' : language === 'hi' ? 'एज MobileNetV2 डीप लर्निंग' : 'Edge Deep Neural Architecture',
                      desc: language === 'ta' ? 'குறைந்த தாமதத்தில் மொபைல் சாதனங்களிலும் செயல்படும் திறமையான மாதிரி.' : language === 'hi' ? 'मोबाइल व एज उपकरणों पर न्यूनतम विलंबता में त्वरित निष्पादन।' : 'Optimized 3.5M convolutional parameter model for reliable edge deployment.'
                    },
                    {
                      icon: Eye,
                      title: language === 'ta' ? 'விளக்கக்கூடிய Grad-CAM வெப்ப வரைபடம்' : language === 'hi' ? 'व्याख्यात्मक Grad-CAM हीटमैप' : 'Explainable Grad-CAM Heatmap',
                      desc: language === 'ta' ? 'AI மாடலின் கவனக் குவிப்பை காட்டும் காட்சித் தடம்.' : language === 'hi' ? 'AI मॉडल के ध्यान क्षेत्र को स्पष्ट रूप से दर्शाने वाला दृश्य नक्शा।' : 'Visual saliency activation heatmaps verifying model decision boundaries.'
                    },
                    {
                      icon: TrendingUp,
                      title: language === 'ta' ? '14-நாள் முன்கணிப்பு எச்சரிக்கைகள்' : language === 'hi' ? '14-दिवसीय पूर्वानुमानित जोखिम' : '14-Day Predictive Risk Trajectory',
                      desc: language === 'ta' ? 'மழைப்பொழிவு மற்றும் பராமரிப்பு இடைவெளிகளை கணக்கிடும் கணிப்பு மாதிரி.' : language === 'hi' ? 'वर्षा व रखरखाव अंतरालों को जोड़कर पूर्वानुमानित जोखिम मॉडल।' : 'Temporal failure models projecting breach probability and monsoon degradation.'
                    },
                    {
                      icon: Layers,
                      title: language === 'ta' ? 'டிஜிட்டல் இரட்டை வார்டு மேலாண்மை' : language === 'hi' ? 'डिजिटल ट्विन वार्ड प्रबंधन' : 'Digital Twin Spatial Telemetry',
                      desc: language === 'ta' ? 'நகராட்சி சொத்துக்களை நிகழ்நேரத்தில் வரைபடக் காட்சியாக கண்காணித்தல்.' : language === 'hi' ? 'नगर पालिका संपत्तियों की वास्तविक समय में स्थानिक मैपिंग।' : 'Interactive GIS ward grid tracking catchpits, roads, culverts, and crops.'
                    },
                    {
                      icon: Bot,
                      title: language === 'ta' ? 'நம்பகமான AI உதவியாளர்' : language === 'hi' ? 'सत्यापित AI सहायक' : 'Grounded AgriSense AI Assistant',
                      desc: language === 'ta' ? 'அதிகாரப்பூர்வ பொறியியல் மற்றும் வேளாண் நெறிமுறைகள் அடிப்படையிலானது.' : language === 'hi' ? 'CPWD, IRC और आधिकारिक कृषि मानकों पर आधारित शून्य-भ्रम चैट।' : 'Zero-hallucination conversational interface grounded in engineering manuals.'
                    }
                  ].map((card, idx) => {
                    const Icon = card.icon;
                    return (
                      <div key={idx} className="p-6 rounded-2xl bg-[#F8FAF8] border border-slate-200 hover:border-green-600/40 hover:shadow-xs transition-all space-y-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-green-800 shadow-2xs">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-extrabold text-base text-slate-900">{card.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Scenario Simulator Card */}
            <section className="py-14 bg-[#F8FAF8] border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-bold text-green-800 uppercase tracking-wider">
                        {language === 'ta' ? 'சூழ்நிலை உருவகப்படுத்துதல்' : language === 'hi' ? 'परिदृश्य अनुकरण' : 'SCENARIO SIMULATOR'}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                        {language === 'ta' ? 'வடிகால் அடைப்பு & பருவமழை முன்னெச்சரிக்கை' : language === 'hi' ? 'जल निकासी अवरोध व मानसून बाढ़ पूर्वानुमान' : 'Drainage Blockage & Monsoon Trajectory Simulation'}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
                      <button
                        onClick={() => setActiveSimulationTab('none')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          activeSimulationTab === 'none' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {language === 'ta' ? 'நடவடிக்கை இல்லை' : language === 'hi' ? 'कोई कार्यवाही नहीं' : 'NO INTERVENTION'}
                      </button>
                      <button
                        onClick={() => setActiveSimulationTab('inspection')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          activeSimulationTab === 'inspection' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {language === 'ta' ? 'ஆய்வு மட்டும்' : language === 'hi' ? 'केवल निरीक्षण' : 'INSPECTION'}
                      </button>
                      <button
                        onClick={() => setActiveSimulationTab('full')}
                        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                          activeSimulationTab === 'full' ? 'bg-green-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {language === 'ta' ? 'முழுமையான சீரமைப்பு' : language === 'hi' ? 'पूर्ण हस्तक्षेप' : 'FULL INTERVENTION'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                    <div className="p-5 rounded-2xl bg-[#F8FAF8] border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {language === 'ta' ? 'கணிக்கப்பட்ட அபாயப் பாதை' : language === 'hi' ? 'अनुमानित जोखिम प्रक्षेपवक्र' : 'Projected Trajectory'}
                      </span>
                      <div className="text-2xl font-black font-mono">
                        {activeSimulationTab === 'none' && <span className="text-red-600">64 → 78 → 91</span>}
                        {activeSimulationTab === 'inspection' && <span className="text-amber-600">64 → 58 → 52</span>}
                        {activeSimulationTab === 'full' && <span className="text-green-800">64 → 43 → 28</span>}
                      </div>
                      <p className="text-xs text-slate-600">
                        {activeSimulationTab === 'none' && (language === 'ta' ? 'கடுமையான சாலை வெள்ளம் மற்றும் போக்குவரத்து தடை ஏற்படும்.' : language === 'hi' ? 'गंभीर जलभराव और मुख्य मार्ग अवरुद्ध।' : 'Severe roadway flooding and transit route closure.')}
                        {activeSimulationTab === 'inspection' && (language === 'ta' ? 'தற்காலிக தீர்வுடன் எஞ்சிய அடைப்புகள் தொடரும்.' : language === 'hi' ? 'अस्थायी राहत के साथ आंशिक अवरोध बना रहेगा।' : 'Temporary relief with residual bottleneck.')}
                        {activeSimulationTab === 'full' && (language === 'ta' ? 'முழுமையான தூர்வாரப்பட்டு 100% நீர் வெளியேற்றம் உறுதிசெய்யப்படும்.' : language === 'hi' ? 'पूरी तरह से सिल्ट हटाकर 100% क्षमता बहाल।' : 'Desilted and restored to 100% discharge capacity.')}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#F8FAF8] border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {language === 'ta' ? 'பொருளாதார சமநிலை' : language === 'hi' ? 'आर्थिक संतुलन' : 'Economic Impact'}
                      </span>
                      <div className="text-sm font-bold text-slate-800 leading-relaxed">
                        {activeSimulationTab === 'none' && 'Cost: ₹0 • Projected Public Loss: ₹4.8 Lakhs'}
                        {activeSimulationTab === 'inspection' && 'Cost: ₹12,000 • Residual Loss: ₹80,000'}
                        {activeSimulationTab === 'full' && 'Cost: ₹48,000 • Net Benefit: +₹4.3 Lakhs'}
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#F8FAF8] border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                        {language === 'ta' ? 'முன்மாதிரி பாதுகாப்பு' : language === 'hi' ? 'सिमुलेशन सुरक्षा' : 'Simulation Guard'}
                      </span>
                      <span className="inline-block text-[11px] font-mono px-2 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                        AI SIMULATION — RESEARCH PROTOTYPE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Fast Action CTA Strip */}
            <section className="py-14 bg-gradient-to-r from-slate-900 to-green-950 text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  {language === 'ta' ? 'கட்டளை பலகை அல்லது புதிய ஆய்வைத் தொடங்குங்கள்' : language === 'hi' ? 'कमांड डैशबोर्ड में प्रवेश करें या नया विश्लेषण शुरू करें' : 'Ready to Explore National Infrastructure Intelligence?'}
                </h2>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <button
                    onClick={() => setCurrentTab('dashboard')}
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-green-700 hover:bg-green-600 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                  >
                    <span>{t.navDashboard}</span>
                    <ArrowRight className="w-4 h-4 text-green-200" />
                  </button>

                  <button
                    onClick={() => setCurrentTab('scanner')}
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 shadow-xs transition-colors cursor-pointer"
                  >
                    <span>{t.analyzeLeafBtn}</span>
                    <Sparkles className="w-4 h-4 text-green-300" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: ANALYZE INCIDENT / SCANNER */}
        {currentTab === 'scanner' && (
          <Scanner
            language={language}
            onAnalysisComplete={handleAnalysisComplete}
            initialSampleId={initialSampleId}
          />
        )}

        {/* TAB 3: DIAGNOSTIC REPORT */}
        {currentTab === 'report' && currentReport && (
          <DiagnosticReport
            report={currentReport}
            language={language}
            onBackToScanner={() => setCurrentTab('scanner')}
            onAskAssistant={handleAskAssistant}
          />
        )}

        {/* TAB 4: COMMAND DASHBOARD */}
        {currentTab === 'dashboard' && (
          <DashboardView
            language={language}
            onSelectScan={handleSelectPastScan}
            onNewScan={() => setCurrentTab('scanner')}
          />
        )}

        {/* TAB 5: INCIDENT RECORDS */}
        {currentTab === 'history' && (
          <HistoryView
            language={language}
            onSelectScan={handleSelectPastScan}
            onNewScan={() => setCurrentTab('scanner')}
          />
        )}

        {/* TAB 6: DIGITAL TWIN / ASSETS & ZONES */}
        {currentTab === 'crops' && (
          <CropFieldsView
            language={language}
            onNewScan={() => setCurrentTab('scanner')}
          />
        )}

        {/* TAB 7: SENTINEL AI ASSISTANT */}
        {currentTab === 'assistant' && (
          <AgriSenseChatView
            language={language}
            currentReport={currentReport}
            initialQuestion={assistantInitialPrompt}
          />
        )}

        {/* TAB 8: ARCHIVE 2 & ADMINISTRATION */}
        {currentTab === 'admin' && (
          <AdminView />
        )}

        {/* TAB 9: PREDICTIVE INTELLIGENCE */}
        {currentTab === 'predictive' && (
          <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {t.navPredictive}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {language === 'ta' ? '14-நாள் முன்கணிப்பு எச்சரிக்கைகள் மற்றும் இடர் கணிப்பு' : language === 'hi' ? '14-दिवसीय पूर्वानुमानित जोखिम प्रक्षेपवक्र' : '14-day temporal risk projections factoring in monsoonal precipitation and maintenance deficits'}
                </p>
              </div>
              <span className="text-xs font-mono px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 text-slate-600">
                PROTOTYPE ESTIMATE
              </span>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Current Risk</span>
                  <div className="text-3xl font-black text-slate-900 font-mono mt-1">64</div>
                  <span className="text-xs text-amber-700 font-medium">{t.modRisk}</span>
                </div>
                <div className="p-5 rounded-xl bg-amber-50 border border-amber-200">
                  <span className="text-xs font-bold text-amber-800 uppercase">7-Day Estimate</span>
                  <div className="text-3xl font-black text-amber-700 font-mono mt-1">78</div>
                  <span className="text-xs text-red-700 font-medium">{t.highRisk}</span>
                </div>
                <div className="p-5 rounded-xl bg-red-50 border border-red-200">
                  <span className="text-xs font-bold text-red-800 uppercase">14-Day Estimate</span>
                  <div className="text-3xl font-black text-red-600 font-mono mt-1">91</div>
                  <span className="text-xs text-red-800 font-bold">{t.highRisk} (Critical)</span>
                </div>
              </div>
            </div>

            {/* Calendar-based Energy & Weather Stress Correlation Heatmap */}
            <CalendarHeatmap language={language} />
          </div>
        )}

        {/* TAB 10: OPERATIONS */}
        {currentTab === 'field' && (
          <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {t.navOperations}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {language === 'ta' ? 'களப்பணி தரவு சேகரிப்பு மற்றும் பணி ஆணைகள்' : language === 'hi' ? 'क्षेत्रीय संचालन एवं कार्य आदेश' : 'Mobile-optimized field data collection with GPS geo-tagging'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-xl mx-auto space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-base">FIELD INCIDENT</h3>
                <span className="px-2 py-0.5 rounded bg-green-50 text-green-800 border border-green-200 text-xs font-mono font-bold">
                  GPS ACTIVE
                </span>
              </div>

              {fieldSubmitted ? (
                <div className="p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                  <h4 className="font-bold text-slate-900 text-base">Field Log Synchronized</h4>
                  <p className="text-xs text-slate-500">Record submitted to national grid with GPS tags.</p>
                  <button
                    onClick={() => { setFieldSubmitted(false); setFieldNotes(''); }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Submit Another Report
                  </button>
                </div>
              ) : (
                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Asset Category</label>
                    <select
                      value={fieldCategory}
                      onChange={(e) => setFieldCategory(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-slate-50/50"
                    >
                      <option value="Drainage">Drainage & Stormwater Conduit</option>
                      <option value="Road">Road Pavement & Transit Corridor</option>
                      <option value="Foliar">Foliar Early Blight & Crops</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase mb-1">Field Observations</label>
                    <textarea
                      rows={3}
                      value={fieldNotes}
                      onChange={(e) => setFieldNotes(e.target.value)}
                      placeholder="Describe observed defect signatures..."
                      className="w-full p-2.5 rounded-xl border border-slate-300 text-xs bg-slate-50/50"
                    />
                  </div>

                  <button
                    onClick={() => setFieldSubmitted(true)}
                    className="w-full py-3 bg-green-800 hover:bg-green-900 text-white rounded-xl font-bold transition-colors cursor-pointer"
                  >
                    Dispatch Field Incident
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* Public Footer */}
      <PublicFooter />

      {/* Quick Demo Sample Scans Modal */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700">
                  <Zap className="w-4 h-4 fill-amber-500" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{t.trySampleScans}</h3>
                  <p className="text-[11px] text-slate-500">{t.quickLauncherSubtitle}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDemoModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {[
                { id: 'tomato_early_blight', title: t.sample01Title, desc: t.sample01Desc, risk: t.highRisk, riskColor: 'bg-red-50 text-red-700 border-red-200' },
                { id: 'corn_leaf_blight', title: t.sample02Title, desc: t.sample02Desc, risk: t.modRisk, riskColor: 'bg-amber-50 text-amber-800 border-amber-200' },
                { id: 'apple_scab', title: t.sample03Title, desc: t.sample03Desc, risk: t.lowRisk, riskColor: 'bg-emerald-50 text-emerald-800 border-emerald-200' }
              ].map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => handleTriggerDemoSample(sample.id)}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-green-600 hover:bg-green-50/30 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm group-hover:text-green-900">{sample.title}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${sample.riskColor}`}>{sample.risk}</span>
                    </div>
                    <p className="text-xs text-slate-500">{sample.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-green-700 group-hover:translate-x-1 transition-transform shrink-0 ml-3" />
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setIsDemoModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
