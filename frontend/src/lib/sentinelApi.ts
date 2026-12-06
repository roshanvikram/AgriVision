import {
  SentinelOverview,
  SentinelIncident,
  SentinelAsset,
  SentinelIntervention,
  SentinelVerification,
  SentinelAuditLog,
  SentinelGovernancePolicy,
  SentinelKnowledgeDoc,
  AICommandResponse,
  CanonicalDatasetMetadata,
  UserSession,
  UserRole
} from '@/types/sentinel';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

// Default Demo User Accounts mapped to Roles
export const DEMO_USERS: Record<UserRole, UserSession> = {
  SYSTEM_ADMIN: {
    id: 'USR-ADM-01',
    name: 'Dr. Amitabh Verma',
    email: 'amitabh.verma@sentinel.grid',
    role: 'SYSTEM_ADMIN',
    organization: 'National Infrastructure Operations Command',
    zone: 'National Headquarter (Apex)',
    isDemo: true,
  },
  DISTRICT_OFFICER: {
    id: 'USR-DST-02',
    name: 'Meenakshi Sundaram, IAS',
    email: 'district.magistrate@sentinel.grid',
    role: 'DISTRICT_OFFICER',
    organization: 'District Disaster & Infrastructure Authority',
    zone: 'East Delhi & Yamuna Basin Sector',
    isDemo: true,
  },
  ZONE_OFFICER: {
    id: 'USR-ZON-03',
    name: 'Er. Rajeshwar Rao',
    email: 'zone.engineer@sentinel.grid',
    role: 'ZONE_OFFICER',
    organization: 'Public Works & Storm Drainage Division IV',
    zone: 'Zone Alpha Rapid Response Corridor',
    isDemo: true,
  },
  FIELD_INSPECTOR: {
    id: 'USR-FLD-04',
    name: 'Kavita Deshmukh',
    email: 'kavita.field@sentinel.grid',
    role: 'FIELD_INSPECTOR',
    organization: 'Bio-Security & Urban Engineering Field Wing',
    zone: 'Nashik Horticultural & Culvert Division',
    isDemo: true,
  },
  VIEW_ONLY: {
    id: 'USR-VIE-05',
    name: 'Audit Observer',
    email: 'observer@sentinel.grid',
    role: 'VIEW_ONLY',
    organization: 'Independent Parliamentary & Technical Audit Body',
    zone: 'National Grid (Read-Only Telemetry)',
    isDemo: true,
  }
};

export function getStoredSession(): UserSession | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('bharat_sentinel_session');
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  return null;
}

export function saveSession(session: UserSession) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('bharat_sentinel_session', JSON.stringify(session));
  }
}

export function clearSession() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('bharat_sentinel_session');
  }
}

// API Endpoints
export async function getSentinelOverview(): Promise<SentinelOverview> {
  const res = await fetch(`${API_BASE}/sentinel/overview`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch Sentinel grid overview');
  return res.json();
}

export async function getSentinelIncidents(params?: { severity?: string; status?: string; category?: string }): Promise<SentinelIncident[]> {
  const sp = new URLSearchParams();
  if (params?.severity) sp.append('severity', params.severity);
  if (params?.status) sp.append('status', params.status);
  if (params?.category) sp.append('category', params.category);
  const res = await fetch(`${API_BASE}/sentinel/incidents?${sp.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch incidents');
  return res.json();
}

export async function getIncidentDetail(id: string): Promise<{
  incident: SentinelIncident;
  asset: SentinelAsset | null;
  interventions: SentinelIntervention[];
  verifications: SentinelVerification[];
}> {
  const res = await fetch(`${API_BASE}/sentinel/incidents/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to load incident detail: ${id}`);
  return res.json();
}

export async function createIncident(payload: {
  title: string;
  category: string;
  asset_id?: string;
  severity: string;
  location_name: string;
  latitude: number;
  longitude: number;
  description: string;
  source?: string;
}): Promise<SentinelIncident> {
  const res = await fetch(`${API_BASE}/sentinel/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to record field incident');
  return res.json();
}

export async function getSentinelAssets(): Promise<SentinelAsset[]> {
  const res = await fetch(`${API_BASE}/sentinel/assets`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch assets');
  return res.json();
}

export async function getAssetDetail(id: string): Promise<{
  asset: SentinelAsset;
  incidents: SentinelIncident[];
  degradation_projection: Array<{ day: string; projected_condition: number; critical_threshold: number }>;
}> {
  const res = await fetch(`${API_BASE}/sentinel/assets/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch asset ${id}`);
  return res.json();
}

export async function getPredictiveIntelligence(): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/predictive`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch predictive intelligence');
  return res.json();
}

export async function runSimulation(payload: {
  asset_id?: string;
  incident_id?: string;
  intervention_type: string;
  weather_multiplier?: number;
  traffic_load_pct?: number;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/simulation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to execute simulation');
  return res.json();
}

export async function executeAICommand(
  query: string,
  incidentId?: string,
  assetId?: string,
  role: string = 'SYSTEM_ADMIN'
): Promise<AICommandResponse> {
  const res = await fetch(`${API_BASE}/sentinel/ai-command`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, incident_id: incidentId, asset_id: assetId, role })
  });
  if (!res.ok) throw new Error('Sentinel AI command failed');
  return res.json();
}

export async function getInterventions(): Promise<SentinelIntervention[]> {
  const res = await fetch(`${API_BASE}/sentinel/interventions`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch interventions');
  return res.json();
}

export async function approveIntervention(id: string, approverName: string = 'Executive Engineer'): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/interventions/${id}/approve?approver_name=${encodeURIComponent(approverName)}`, {
    method: 'POST'
  });
  if (!res.ok) throw new Error('Failed to approve intervention');
  return res.json();
}

export async function verifyRemediation(payload: {
  incident_id: string;
  before_image_url: string;
  after_image_url: string;
  inspector_notes?: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/verification`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Verification failed');
  return res.json();
}

export async function getCanonicalDataset(): Promise<CanonicalDatasetMetadata> {
  const res = await fetch(`${API_BASE}/sentinel/dataset`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch dataset metadata');
  return res.json();
}

export async function reindexDataset(): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/dataset/reindex`, { method: 'POST' });
  if (!res.ok) throw new Error('Reindex failed');
  return res.json();
}

export async function validateDataset(): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/dataset/validate`, { method: 'POST' });
  if (!res.ok) throw new Error('Validate failed');
  return res.json();
}

export async function getModelIntelligence(): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/models`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch model telemetry');
  return res.json();
}

export async function getKnowledgeDocs(query?: string): Promise<SentinelKnowledgeDoc[]> {
  const sp = query ? `?query=${encodeURIComponent(query)}` : '';
  const res = await fetch(`${API_BASE}/sentinel/knowledge${sp}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch knowledge documents');
  return res.json();
}

export async function getAuditLogs(): Promise<SentinelAuditLog[]> {
  const res = await fetch(`${API_BASE}/sentinel/audit`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch audit records');
  return res.json();
}

export async function getGovernance(): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/governance`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch governance status');
  return res.json();
}

export async function getNotifications(): Promise<any[]> {
  const res = await fetch(`${API_BASE}/sentinel/notifications`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch notifications');
  return res.json();
}

export async function getIncidentBriefReport(incidentId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/sentinel/report/${incidentId}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to generate incident brief');
  return res.json();
}
