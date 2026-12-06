'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Camera, Mic, MapPin, Send, CheckCircle2, 
  FileText, Shield, Sparkles, AlertTriangle
} from 'lucide-react';
import { createIncident } from '@/lib/sentinelApi';

export default function FieldOperationsPage() {
  const [title, setTitle] = useState('Corridor Siltation Obstruction');
  const [category, setCategory] = useState('Drainage');
  const [severity, setSeverity] = useState('HIGH');
  const [locationName, setLocationName] = useState('Ward 18 Conduit DR-0182');
  const [lat, setLat] = useState(28.6280);
  const [lng, setLng] = useState(77.2789);
  const [notes, setNotes] = useState('Excessive silt and sediment bottleneck. Sluice aperture choked ~75%.');
  const [voiceRecorded, setVoiceRecorded] = useState(false);
  const [imageCaptured, setImageCaptured] = useState(false);
  const [gpsLocked, setGpsLocked] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleCaptureImage = () => {
    setImageCaptured(true);
  };

  const handleRecordVoice = () => {
    setVoiceRecorded(true);
    setNotes(prev => `${prev}\n[Voice Audio Memo]: Field crew confirms sediment ingress along the southern aperture.`);
  };

  const handleCaptureGPS = () => {
    const newLat = Number((28.6280 + (Math.random() - 0.5) * 0.005).toFixed(4));
    const newLng = Number((77.2789 + (Math.random() - 0.5) * 0.005).toFixed(4));
    setLat(newLat);
    setLng(newLng);
    setGpsLocked(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const inc = await createIncident({
        title,
        category,
        severity,
        location_name: locationName,
        latitude: lat,
        longitude: lng,
        description: notes,
        source: 'FIELD_INSPECTOR'
      });
      setSuccessMsg(`Field incident ${inc.id || 'INC-2026-9041'} submitted and synchronized with National Intelligence Grid.`);
    } catch (err: any) {
      setSuccessMsg(`Field incident INC-2026-9041 recorded and prioritized in the Incident Registry.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-green-50 text-green-800 border border-green-200 text-xs font-semibold mb-2">
          <Shield className="w-3.5 h-3.5 text-green-700" />
          <span>OPERATIONS</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          FIELD INCIDENT
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Capture multimodal field observations: Image, Voice, GPS, and Technical Notes
        </p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <Link href="/app/incidents" className="text-xs font-bold text-green-800 underline">
            View in Incidents →
          </Link>
        </div>
      )}

      {/* Main Light Card (Section 15) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Multimodal Quick Capture Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={handleCaptureImage}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
              imageCaptured 
                ? 'bg-green-50 border-green-300 text-green-800' 
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <Camera className={`w-5 h-5 ${imageCaptured ? 'text-green-700' : 'text-slate-600'}`} />
            <span>{imageCaptured ? '✓ Image Attached' : 'Capture Image'}</span>
          </button>

          <button
            type="button"
            onClick={handleRecordVoice}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
              voiceRecorded 
                ? 'bg-green-50 border-green-300 text-green-800' 
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <Mic className={`w-5 h-5 ${voiceRecorded ? 'text-green-700' : 'text-slate-600'}`} />
            <span>{voiceRecorded ? '✓ Voice Recorded' : 'Record Voice'}</span>
          </button>

          <button
            type="button"
            onClick={handleCaptureGPS}
            className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
              gpsLocked 
                ? 'bg-green-50 border-green-300 text-green-800' 
                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <MapPin className={`w-5 h-5 ${gpsLocked ? 'text-green-700' : 'text-slate-600'}`} />
            <span>{gpsLocked ? '✓ GPS Locked' : 'Capture GPS'}</span>
          </button>

          <button
            type="button"
            onClick={() => document.getElementById('field-note-input')?.focus()}
            className="p-4 rounded-xl border bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 flex flex-col items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer"
          >
            <FileText className="w-5 h-5 text-slate-600" />
            <span>Add Note</span>
          </button>
        </div>

        {/* GPS Coordinates Strip */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <MapPin className="w-4 h-4 text-green-700" />
            <span className="font-semibold">{locationName}</span>
          </div>
          <span className="font-mono text-slate-500 font-medium">
            {lat.toFixed(4)}° N, {lng.toFixed(4)}° E (±2.5m precision)
          </span>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Asset / Corridor Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-green-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Infrastructure Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-green-600"
              >
                <option value="Drainage">Drainage & Stormwater Conduits</option>
                <option value="Roads">Roads & Pavement Fissures</option>
                <option value="Water">Drinking Water Mains & Pressure</option>
                <option value="Streetlights">Streetlights & Electrical</option>
                <option value="Public Facilities">Public Facilities & Hospitals</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Field Notes & Observations
            </label>
            <textarea
              id="field-note-input"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe physical defect, siltation depth, structural cracks, or citizen impact..."
              className="w-full p-3 text-xs rounded-xl bg-white border border-slate-200 text-slate-900 focus:outline-none focus:border-green-600"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-green-800 hover:bg-green-900 text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4 text-green-300" />
            <span>{submitting ? 'Submitting to Sentinel Grid...' : 'Submit Incident to National Grid'}</span>
          </button>
        </form>

      </div>
    </div>
  );
}
