export interface QualityAssessment {
  quality: 'good' | 'acceptable' | 'poor';
  ready_for_prediction: boolean;
  blur_score: number;
  laplacian_variance: number;
  brightness_score: number;
  mean_brightness: number;
  exposure_status: string;
  leaf_visibility: number;
  leaf_area_ratio: number;
  is_leaf_detected: boolean;
  warnings: string[];
  recommendation: string;
}

export interface SeverityResult {
  severity_level: 'Healthy' | 'Early' | 'Moderate' | 'Severe';
  affected_area_pct: number;
  lesion_count: number;
  risk_tier: string;
  summary: string;
  annotated_overlay_base64?: string;
}

export interface ExplainabilityResult {
  original_image_base64?: string;
  heatmap_base64?: string;
  overlay_base64?: string;
  focal_points: string[];
  explanation_bullets: string[];
  methodology: string;
}

export interface PredictionItem {
  rank: number;
  crop: string;
  disease: string;
  disease_code: string;
  confidence: number;
  confidence_pct: string;
  is_healthy: boolean;
}

export interface DiseaseKnowledge {
  disease_code: string;
  crop: string;
  common_name: string;
  scientific_name?: string;
  pathogen_type: string;
  description: string;
  symptoms: string[];
  prevention: string[];
  cultural_control: string[];
  organic_management: string[];
  chemical_guidance: string[];
  environmental_factors?: string;
  monitoring_suggestions: string[];
  sources?: string[];
}

export interface AnalysisReport {
  scan_id?: number;
  crop: string;
  disease: string;
  disease_code: string;
  confidence: number;
  confidence_pct: string;
  confidence_tier: string;
  confidence_badge: string;
  confidence_note: string;
  is_healthy: boolean;
  model_version: string;
  top_predictions: PredictionItem[];
  quality: QualityAssessment;
  severity: SeverityResult;
  explainability: ExplainabilityResult;
  disease_knowledge?: DiseaseKnowledge;
  image_url?: string;
  is_demo: boolean;
}

export interface ScanItem {
  id: number;
  crop_detected: string;
  disease_predicted: string;
  confidence: number;
  confidence_tier: string;
  severity_level: string;
  affected_area_pct: number;
  image_url: string;
  quality_status: string;
  is_demo: boolean;
  created_at: string;
}

export interface DashboardOverview {
  total_scans: number;
  healthy_plants: number;
  diseases_detected: number;
  high_risk_plants: number;
  scans_trend: Array<{ day: string; total: number; healthy: number; diseased: number }>;
  disease_distribution: Array<{ name: string; count: number }>;
  severity_distribution: Array<{ severity: string; count: number }>;
  recent_scans: ScanItem[];
}

export interface ChatMessage {
  id?: string;
  role: 'user' | 'assistant';
  message: string;
  sources?: string[];
  disclaimer?: string;
  timestamp?: string;
}

export interface ChatResponse {
  role: string;
  message: string;
  language: string;
  sources: string[];
  scan_context_used: boolean;
  disclaimer: string;
}

export interface DemoSample {
  id: string;
  crop: string;
  expected_disease: string;
  pathogen: string;
  image_url: string;
  description: string;
}

export interface CropRecord {
  id: number;
  name: string;
  variety?: string;
  health_status: string;
  notes?: string;
  created_at: string;
}

export interface AlertRecord {
  id: number;
  title: string;
  message: string;
  alert_type: 'warning' | 'critical' | 'success' | 'info';
  is_read: boolean;
  created_at: string;
}
