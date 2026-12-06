import { AnalysisReport, DashboardOverview, DemoSample, ScanItem, ChatResponse, CropRecord, AlertRecord } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export async function analyzeLeaf(
  file?: File,
  sampleId?: string,
  cropHint?: string
): Promise<AnalysisReport> {
  const formData = new FormData();
  if (file) {
    formData.append('file', file);
  }
  if (sampleId) {
    formData.append('sample_id', sampleId);
  }
  if (cropHint) {
    formData.append('crop_hint', cropHint);
  }

  const response = await fetch(`${API_BASE}/predict`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Analysis failed' }));
    throw new Error(err.detail || 'Failed to process leaf analysis.');
  }

  return response.json();
}

export async function getDashboard(): Promise<DashboardOverview> {
  const res = await fetch(`${API_BASE}/dashboard`);
  if (!res.ok) throw new Error('Failed to load dashboard metrics');
  return res.json();
}

export async function getDemoSamples(): Promise<DemoSample[]> {
  const res = await fetch(`${API_BASE}/demo/samples`);
  if (!res.ok) throw new Error('Failed to load sample scans');
  return res.json();
}

export async function getScans(query?: string, crop?: string, severity?: string): Promise<ScanItem[]> {
  const params = new URLSearchParams();
  if (query) params.append('search', query);
  if (crop) params.append('crop', crop);
  if (severity) params.append('severity', severity);
  
  const res = await fetch(`${API_BASE}/scans?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch scans');
  return res.json();
}

export async function getScanDetail(id: number): Promise<AnalysisReport> {
  const res = await fetch(`${API_BASE}/scans/${id}`);
  if (!res.ok) throw new Error('Failed to fetch scan detail');
  return res.json();
}

export async function deleteScan(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/scans/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete scan');
}

export async function askAgriSense(
  message: string,
  scanId?: number,
  language: string = 'en',
  history: Array<{ role: string; message: string }> = []
): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, scan_id: scanId, language, history }),
  });
  if (!res.ok) throw new Error('Failed to connect to AgriSense AI');
  return res.json();
}

export async function submitFeedback(
  scanId: number,
  isUseful: boolean,
  category?: string,
  notes?: string
): Promise<void> {
  await fetch(`${API_BASE}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scan_id: scanId, is_useful: isUseful, feedback_category: category, notes }),
  });
}

export async function getCrops(): Promise<CropRecord[]> {
  const res = await fetch(`${API_BASE}/management/crops`);
  if (!res.ok) throw new Error('Failed to fetch crops');
  return res.json();
}

export async function createCrop(name: string, variety?: string, notes?: string): Promise<CropRecord> {
  const res = await fetch(`${API_BASE}/management/crops`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, variety, notes }),
  });
  if (!res.ok) throw new Error('Failed to create crop');
  return res.json();
}

export async function getAlerts(): Promise<AlertRecord[]> {
  const res = await fetch(`${API_BASE}/management/alerts`);
  if (!res.ok) throw new Error('Failed to fetch alerts');
  return res.json();
}

export async function getAdminStats(): Promise<any> {
  const res = await fetch(`${API_BASE}/admin/stats`);
  if (!res.ok) throw new Error('Failed to fetch admin stats');
  return res.json();
}
