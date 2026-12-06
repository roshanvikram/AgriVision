export type UserRole = 
  | 'SYSTEM_ADMIN' 
  | 'DISTRICT_OFFICER' 
  | 'ZONE_OFFICER' 
  | 'FIELD_INSPECTOR' 
  | 'VIEW_ONLY';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  zone: string;
  isDemo: boolean;
  avatarUrl?: string;
}

export interface SentinelAsset {
  id: string;
  name: string;
  asset_type: string;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  condition_score: number;
  age_years: number;
  criticality: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  last_inspected: string;
  failure_probability_14d: number;
  telemetry?: Record<string, any>;
}

export interface SentinelIncident {
  id: string;
  title: string;
  category: string;
  asset_id?: string;
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
  status: 'DETECTED' | 'TRIAGED' | 'IN_PROGRESS' | 'INTERVENED' | 'VERIFIED_RESOLVED' | 'CLOSED';
  reported_at: string;
  source: string;
  risk_score: number;
  predicted_escalation_hours: number;
  location_name: string;
  latitude: number;
  longitude: number;
  description: string;
  evidence_urls?: string[];
  affected_exposure_estimate?: string;
  root_cause_chain?: string[];
  assigned_team: string;
  approved_by?: string;
}

export interface SentinelIntervention {
  id: string;
  incident_id: string;
  intervention_type: string;
  description: string;
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'DISPATCHED' | 'COMPLETED' | 'REJECTED';
  cost_estimate_inr: number;
  expected_risk_reduction_pct: number;
  dispatched_crew: string;
  timeline_hours: number;
  created_at: string;
}

export interface SentinelVerification {
  id: string;
  incident_id: string;
  before_image_url: string;
  after_image_url: string;
  detected_changes?: string[];
  confidence_score: number;
  remaining_issues?: string[];
  verification_status: 'RESOLUTION_VERIFIED' | 'REVIEW_REQUIRED' | 'REJECTED';
  inspector_notes?: string;
  verified_at: string;
}

export interface SentinelAuditLog {
  id: string;
  timestamp: string;
  user_email: string;
  role: string;
  agent: string;
  action: string;
  model: string;
  version: string;
  input_summary?: string;
  output_summary?: string;
  confidence: number;
  approval_status: string;
  security_level: string;
  details?: string;
  actor?: string;
  hash_signature?: string;
}

export interface SentinelGovernancePolicy {
  id: string;
  agent_name: string;
  risk_threshold_review: number;
  risk_threshold_block: number;
  human_approval_required: boolean;
  policy_description: string;
  status: string;
}

export interface SentinelKnowledgeDoc {
  id: string;
  title: string;
  category: string;
  source: string;
  citation: string;
  excerpt: string;
  guidelines?: string[];
}

export interface AgentTraceStep {
  agent: string;
  status: string;
  timestamp: string;
  output: string;
}

export interface AICommandResponse {
  query: string;
  analysis: string;
  recommendations: string[];
  citations: Array<{ source: string; section: string; doc: string }>;
  execution_trace: AgentTraceStep[];
  risk_level: string;
  suggested_action?: string;
}

export interface PredictiveSignal {
  signal_id: string;
  asset_name: string;
  type: string;
  probability_14d: number;
  severity: string;
  location: string;
  escalation_time: string;
  contributing_factor: string;
}

export interface SentinelOverview {
  status: string;
  system_timestamp: string;
  disclaimer: string;
  kpis: {
    infrastructure_health_score: number;
    critical_risks: number;
    active_incidents: number;
    predictive_alerts: number;
    pending_approvals: number;
    verified_resolutions: number;
    total_monitored_assets: number;
  };
  predictive_signals: PredictiveSignal[];
  recent_incidents: SentinelIncident[];
  agents: Array<{
    name: string;
    status: string;
    latency_ms: number;
    version: string;
  }>;
}

export interface CanonicalDatasetMetadata {
  dataset_name: string;
  canonical_source: string;
  status: string;
  is_default: boolean;
  total_samples: number;
  total_train_samples: number;
  total_val_samples: number;
  total_classes: number;
  total_crops: number;
  archive_size_gb: number;
  last_indexed: string;
  active_model: string;
  dataset_health: {
    missing_values: number;
    corrupted_images: number;
    duplicate_ratio: string;
    color_space: string;
    resolution_standard: string;
  };
  classes: Array<{
    class_index: number;
    id: string;
    raw_folder: string;
    crop: string;
    disease: string;
    scientific_name: string;
    pathogen_type: string;
    is_healthy: boolean;
    train_samples: number;
    val_samples: number;
    total_samples: number;
  }>;
  sample_previews: Array<{
    filename: string;
    url: string;
    class_hint: string;
    dataset_source: string;
  }>;
}
