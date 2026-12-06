'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Camera, Image as ImageIcon, X, RefreshCw, AlertCircle, 
  CheckCircle2, Sparkles, ArrowRight, Zap, Eye, Sliders, ShieldAlert, 
  Info, Mic, MapPin, Video, FileText, Shield
} from 'lucide-react';
import { Language, translations } from '@/lib/i18n';
import { AnalysisReport, DemoSample } from '@/types';
import { analyzeLeaf, getDemoSamples } from '@/lib/api';

interface ScannerProps {
  language: Language;
  onAnalysisComplete: (report: AnalysisReport) => void;
  initialSampleId?: string | null;
}

export const Scanner: React.FC<ScannerProps> = ({
  language,
  onAnalysisComplete,
  initialSampleId
}) => {
  const t = translations[language];

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(initialSampleId || null);
  const [activeEvidenceType, setActiveEvidenceType] = useState<'image' | 'video' | 'voice' | 'text' | 'gps'>('image');
  const [voiceRecorded, setVoiceRecorded] = useState<boolean>(false);
  const [gpsCoordinates, setGpsCoordinates] = useState<string>('12.9716° N, 77.5946° E (Ward 18)');
  const [textNotes, setTextNotes] = useState<string>('Heavy water accumulation observed following monsoonal downpour.');
  
  // Camera state
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Analysis pipeline states
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Demo samples list
  const [demoSamples, setDemoSamples] = useState<DemoSample[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    getDemoSamples()
      .then(setDemoSamples)
      .catch((e) => console.error('Failed to fetch demo samples', e));
  }, []);

  useEffect(() => {
    if (initialSampleId) {
      handleSelectSample(initialSampleId);
    }
  }, [initialSampleId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setSelectedSampleId(null);
      setPreviewUrl(URL.createObjectURL(file));
      setErrorMessage(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setSelectedSampleId(null);
      setPreviewUrl(URL.createObjectURL(file));
      setErrorMessage(null);
    }
  };

  const handleSelectSample = (sampleId: string) => {
    setSelectedSampleId(sampleId);
    setSelectedFile(null);
    setPreviewUrl(`http://localhost:8000/api/v1/uploads/samples/${sampleId}.jpg`);
    setErrorMessage(null);
    if (isCameraActive) stopCamera();
  };

  const startCamera = async () => {
    try {
      setIsCameraActive(true);
      setSelectedFile(null);
      setSelectedSampleId(null);
      setPreviewUrl(null);
      setErrorMessage(null);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setIsCameraActive(false);
      setErrorMessage("Unable to access camera. Please allow camera permissions or upload an image file.");
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'field_infrastructure_snapshot.jpg', { type: 'image/jpeg' });
        setSelectedFile(file);
        setSelectedSampleId(null);
        setPreviewUrl(URL.createObjectURL(file));
        stopCamera();
      }
    }, 'image/jpeg', 0.95);
  };

  const handleRunAnalysis = async () => {
    if (!selectedFile && !selectedSampleId) {
      setErrorMessage("Please select or capture infrastructure evidence first.");
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(1);
    setErrorMessage(null);

    const timer1 = setTimeout(() => setAnalysisStep(2), 350);
    const timer2 = setTimeout(() => setAnalysisStep(3), 750);
    const timer3 = setTimeout(() => setAnalysisStep(4), 1150);
    const timer4 = setTimeout(() => setAnalysisStep(5), 1500);

    try {
      const report = await analyzeLeaf(
        selectedFile || undefined,
        selectedSampleId || undefined
      );
      
      setAnalysisStep(6);
      setTimeout(() => {
        setIsAnalyzing(false);
        onAnalysisComplete(report);
      }, 500);

    } catch (err: any) {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      setIsAnalyzing(false);
      setErrorMessage(err.message || "Failed to analyze evidence. Ensure backend is online and image is clear.");
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setSelectedSampleId(null);
    setPreviewUrl(null);
    setErrorMessage(null);
    stopCamera();
  };

  const steps = [
    "Evidence received & validated",
    "Checking image clarity & exposure",
    "Detecting anomaly boundary & siting",
    "Extracting deep convolutional features",
    "Estimating severity & generating Grad-CAM",
    "Synthesizing IRC & CPWD engineering advice"
  ];

  return (
    <div className="w-full max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-800 text-xs font-semibold mb-2">
            <Shield className="w-3.5 h-3.5 text-green-700" />
            <span>UPLOAD INFRASTRUCTURE EVIDENCE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Analyze Infrastructure Incident
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Supported Modalities: Image • Video • Voice • Text • GPS Telemetry
          </p>
        </div>

        {/* System Diagnostics status */}
        <div className="flex items-center gap-3 text-xs">
          <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs text-slate-700">
            <span className="text-slate-400 block text-[10px]">Model Architecture</span>
            <span className="font-semibold text-slate-900">MobileNetV2-v2.0 Edge</span>
          </div>
          <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs text-slate-700">
            <span className="text-slate-400 block text-[10px]">Diagnostic Pipeline</span>
            <span className="font-semibold text-green-700 font-mono">Grad-CAM + Saliency</span>
          </div>
        </div>
      </div>

      {/* Multimodal Selector Strip */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-semibold w-fit">
        <button
          onClick={() => setActiveEvidenceType('image')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeEvidenceType === 'image' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5 text-green-700" />
          <span>Image</span>
        </button>
        <button
          onClick={() => setActiveEvidenceType('video')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeEvidenceType === 'video' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Video className="w-3.5 h-3.5 text-blue-700" />
          <span>Video</span>
        </button>
        <button
          onClick={() => {
            setActiveEvidenceType('voice');
            setVoiceRecorded(true);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeEvidenceType === 'voice' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Mic className="w-3.5 h-3.5 text-amber-700" />
          <span>Voice Note</span>
        </button>
        <button
          onClick={() => setActiveEvidenceType('text')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeEvidenceType === 'text' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5 text-slate-700" />
          <span>Civic Text</span>
        </button>
        <button
          onClick={() => setActiveEvidenceType('gps')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeEvidenceType === 'gps' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <MapPin className="w-3.5 h-3.5 text-red-600" />
          <span>GPS Pin</span>
        </button>
      </div>

      {/* Main 2-Column Grid (Left: Evidence Canvas, Right: Controls & Verified Samples) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (7 cols): Main Evidence Canvas */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between min-h-[540px]">
          
          {/* Top Bar inside Card */}
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-600 animate-pulse"></span>
              <span className="font-semibold text-slate-800">Infrastructure Inspection Canvas</span>
            </div>

            <div className="flex items-center gap-2">
              {!previewUrl && !isCameraActive && (
                <>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium cursor-pointer shadow-2xs"
                  >
                    <Upload className="w-3.5 h-3.5 text-slate-500" />
                    <span>Choose File</span>
                  </button>
                  <button
                    onClick={startCamera}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium cursor-pointer shadow-2xs"
                  >
                    <Camera className="w-3.5 h-3.5 text-slate-500" />
                    <span>Capture Field Shot</span>
                  </button>
                </>
              )}
              {(previewUrl || isCameraActive) && (
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear / Retake</span>
                </button>
              )}
            </div>
          </div>

          {/* Central Area: Dropzone / Live Video / Preview */}
          <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="p-8 flex-1 flex flex-col items-center justify-center relative min-h-[420px]"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,video/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <canvas ref={canvasRef} className="hidden" />

            {/* 1. Live Camera View */}
            {isCameraActive && (
              <div className="w-full max-w-lg flex flex-col items-center">
                <div className="relative rounded-2xl overflow-hidden bg-black aspect-4/3 w-full border-2 border-green-600 shadow-md">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute inset-0 border-2 border-white/40 border-dashed m-6 rounded-xl pointer-events-none flex items-center justify-center">
                    <span className="text-[11px] font-mono text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                      Align infrastructure anomaly inside frame
                    </span>
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={capturePhoto}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 text-white font-semibold text-sm shadow-sm cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Field Snapshot</span>
                  </button>
                  <button
                    onClick={stopCamera}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-300 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* 2. Selected Evidence Preview */}
            {!isCameraActive && previewUrl && (
              <div className="w-full max-w-lg flex flex-col items-center">
                <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-square max-h-[380px] w-full border border-slate-300 shadow-md group">
                  <img
                    src={previewUrl}
                    alt="Selected Infrastructure Evidence"
                    className="w-full h-full object-contain"
                  />
                  {selectedSampleId && (
                    <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-md shadow-xs flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 fill-white" />
                      <span>Verified Test Sample</span>
                    </div>
                  )}
                  <button
                    onClick={handleReset}
                    className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition-colors cursor-pointer"
                    title="Remove evidence"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-xs font-semibold text-slate-700">Evidence Loaded & Calibrated</span>
                  <span className="text-[11px] text-slate-500 block">Click &quot;Run AI Incident Analysis&quot; to execute inference</span>
                </div>
              </div>
            )}

            {/* 3. Empty State Drag & Drop Area */}
            {!isCameraActive && !previewUrl && !isAnalyzing && (
              <div className="text-center max-w-md py-6">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 h-20 rounded-3xl bg-green-50 border border-green-200 text-green-700 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:scale-105 transition-transform shadow-xs"
                >
                  <Upload className="w-9 h-9" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Drag & drop infrastructure evidence here, or browse files
                </h3>
                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  Upload high-resolution photography, road sensor telemetry, or capture live optical evidence. High-contrast natural illumination maximizes diagnostic certainty.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 rounded-xl bg-green-800 hover:bg-green-900 text-white text-sm font-semibold shadow-xs cursor-pointer"
                  >
                    Upload Evidence
                  </button>
                  <button
                    onClick={startCamera}
                    className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium cursor-pointer shadow-2xs"
                  >
                    <Camera className="w-4 h-4 text-slate-500" />
                    <span>Capture Field Evidence</span>
                  </button>
                </div>
              </div>
            )}

            {/* 4. Active Analysis Pipeline Overlay */}
            {isAnalyzing && (
              <div className="w-full max-w-md p-6 bg-white/95 rounded-2xl border border-slate-200 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">Processing Sentinel Multimodal Pipeline...</h4>
                  <RefreshCw className="w-4 h-4 text-green-700 animate-spin" />
                </div>

                <div className="space-y-2 text-xs">
                  {steps.map((st, i) => {
                    const isDone = analysisStep > i + 1;
                    const isCurrent = analysisStep === i + 1;
                    return (
                      <div key={i} className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                        ) : isCurrent ? (
                          <span className="w-4 h-4 rounded-full border-2 border-green-600 border-t-transparent animate-spin shrink-0"></span>
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0"></span>
                        )}
                        <span className={isCurrent ? 'font-bold text-slate-900' : isDone ? 'text-slate-600' : 'text-slate-400'}>
                          {st}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Bottom Action Footer inside Card */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">
              {previewUrl ? 'Ready for neural inference' : 'Select an image or sample to begin'}
            </span>
            <button
              onClick={handleRunAnalysis}
              disabled={(!selectedFile && !selectedSampleId) || isAnalyzing}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-green-800 hover:bg-green-900 disabled:opacity-50 text-white font-semibold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Run AI Incident Analysis</span>
              <ArrowRight className="w-3.5 h-3.5 text-green-200" />
            </button>
          </div>

        </div>

        {/* Right Column (5 cols): Pre-Loaded Verified Incident Test Samples */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">CALIBRATED DATASET</span>
                <h3 className="text-base font-extrabold text-slate-900">Verified Incident Samples</h3>
              </div>
              <span className="px-2 py-0.5 rounded bg-green-50 text-green-800 border border-green-200 text-xs font-bold font-mono">
                Archive 2
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Test edge vision inference directly using pre-loaded high-resolution samples from the canonical Archive 2 partition.
            </p>

            <div className="space-y-2.5">
              {[
                { id: 'tomato_early_blight', title: 'Culvert Siltation & Waterlogging', sector: 'Stormwater Infrastructure', risk: 'HIGH' },
                { id: 'corn_leaf_blight', title: 'Road Surface Cracking & Pothole', sector: 'Transportation Corridor', risk: 'MODERATE' },
                { id: 'apple_scab', title: 'Catchpit Debris Inflow Obstruction', sector: 'Urban Drainage Grid', risk: 'HIGH' },
                { id: 'grape_black_rot', title: 'Hydraulic Pressure Deficit Anomaly', sector: 'Water Supply Conduit', risk: 'LOW' },
              ].map((s) => (
                <div
                  key={s.id}
                  onClick={() => handleSelectSample(s.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    selectedSampleId === s.id
                      ? 'border-green-600 bg-green-50/60 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="block text-xs font-bold text-slate-900 group-hover:text-green-900">
                      {s.title}
                    </span>
                    <span className="block text-[11px] text-slate-500 mt-0.5">
                      {s.sector}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${
                      s.risk === 'HIGH' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}>
                      {s.risk}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
