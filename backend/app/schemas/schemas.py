from datetime import datetime
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, EmailStr

# Auth Schemas
class UserRegister(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None
    role: Optional[str] = "farmer"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    full_name: Optional[str] = None
    role: str
    created_at: datetime
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Image Quality Assessment
class QualityAssessment(BaseModel):
    quality: str # "good", "acceptable", "poor"
    ready_for_prediction: bool
    blur_score: float
    laplacian_variance: float
    brightness_score: float
    mean_brightness: float
    exposure_status: str
    leaf_visibility: float
    leaf_area_ratio: float
    is_leaf_detected: bool
    warnings: List[str]
    recommendation: str

# Severity Estimation
class SeverityResult(BaseModel):
    severity_level: str # "Healthy", "Early", "Moderate", "Severe"
    affected_area_pct: float
    lesion_count: int
    risk_tier: str
    summary: str
    annotated_overlay_base64: Optional[str] = None

# Explainable AI / Grad-CAM
class ExplainabilityResult(BaseModel):
    original_image_base64: Optional[str] = None
    heatmap_base64: Optional[str] = None
    overlay_base64: Optional[str] = None
    focal_points: List[str]
    explanation_bullets: List[str]
    methodology: str

# Prediction Schemas
class PredictionItem(BaseModel):
    rank: int
    crop: str
    disease: str
    disease_code: str
    confidence: float
    confidence_pct: str
    is_healthy: bool

class AnalysisReport(BaseModel):
    scan_id: Optional[int] = None
    crop: str
    disease: str
    disease_code: str
    confidence: float
    confidence_pct: str
    confidence_tier: str
    confidence_badge: str
    confidence_note: str
    is_healthy: bool
    model_version: str
    top_predictions: List[PredictionItem]
    quality: QualityAssessment
    severity: SeverityResult
    explainability: ExplainabilityResult
    disease_knowledge: Optional[Dict[str, Any]] = None
    image_url: Optional[str] = None
    is_demo: bool = False

# Chat / Assistant
class ChatMessage(BaseModel):
    role: str
    message: str

class ChatRequest(BaseModel):
    message: str
    scan_id: Optional[int] = None
    language: Optional[str] = "en"
    history: Optional[List[ChatMessage]] = []
    api_key: Optional[str] = None

class ChatResponse(BaseModel):
    role: str
    message: str
    language: str
    sources: List[str]
    scan_context_used: bool
    disclaimer: str
    is_grounded: bool = True
    grounding_source: Optional[str] = "Grounded Agronomic Compendium"

# Scan Schemas
class ScanResponse(BaseModel):
    id: int
    crop_detected: str
    disease_predicted: str
    confidence: float
    confidence_tier: str
    severity_level: str
    affected_area_pct: float
    image_url: str
    heatmap_url: Optional[str] = None
    quality_status: str
    is_demo: bool
    created_at: datetime
    class Config:
        from_attributes = True

# Dashboard
class DashboardOverview(BaseModel):
    total_scans: int
    healthy_plants: int
    diseases_detected: int
    high_risk_plants: int
    scans_trend: List[Dict[str, Any]]
    disease_distribution: List[Dict[str, Any]]
    severity_distribution: List[Dict[str, Any]]
    recent_scans: List[ScanResponse]

# Feedback
class FeedbackCreate(BaseModel):
    scan_id: int
    is_useful: bool
    feedback_category: Optional[str] = None
    notes: Optional[str] = None

class FeedbackResponse(BaseModel):
    id: int
    scan_id: int
    is_useful: bool
    feedback_category: Optional[str] = None
    created_at: datetime
    class Config:
        from_attributes = True

# Crop & Farm Management
class FarmCreate(BaseModel):
    name: str
    location: Optional[str] = None
    total_area_acres: Optional[float] = 1.0

class FarmResponse(BaseModel):
    id: int
    name: str
    location: Optional[str] = None
    total_area_acres: float
    created_at: datetime
    class Config:
        from_attributes = True

class FieldCreate(BaseModel):
    farm_id: int
    name: str
    soil_type: Optional[str] = "Loamy"
    area_acres: Optional[float] = 1.0

class FieldResponse(BaseModel):
    id: int
    farm_id: int
    name: str
    soil_type: str
    area_acres: float
    class Config:
        from_attributes = True

class CropCreate(BaseModel):
    name: str
    variety: Optional[str] = None
    field_id: Optional[int] = None
    notes: Optional[str] = None

class CropResponse(BaseModel):
    id: int
    name: str
    variety: Optional[str] = None
    health_status: str
    notes: Optional[str] = None
    created_at: datetime
    class Config:
        from_attributes = True

# Alerts
class AlertResponse(BaseModel):
    id: int
    title: str
    message: str
    alert_type: str
    is_read: bool
    created_at: datetime
    class Config:
        from_attributes = True
