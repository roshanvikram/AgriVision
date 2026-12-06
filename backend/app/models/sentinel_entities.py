from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, JSON
from app.models.entities import Base

class SentinelAsset(Base):
    __tablename__ = "sentinel_assets"
    
    id = Column(String(50), primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    asset_type = Column(String(100), nullable=False)
    district = Column(String(100), nullable=False)
    state = Column(String(100), default="Delhi NCR")
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    condition_score = Column(Float, default=78.5)
    age_years = Column(Float, default=4.5)
    criticality = Column(String(50), default="HIGH")
    last_inspected = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    failure_probability_14d = Column(Float, default=0.24)
    telemetry = Column(JSON, nullable=True)

class SentinelIncident(Base):
    __tablename__ = "sentinel_incidents"
    
    id = Column(String(50), primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)
    asset_id = Column(String(50), nullable=True)
    severity = Column(String(50), default="MODERATE") # CRITICAL, HIGH, MODERATE, LOW
    status = Column(String(50), default="DETECTED") # DETECTED, TRIAGED, IN_PROGRESS, INTERVENED, VERIFIED_RESOLVED, CLOSED
    reported_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    source = Column(String(100), default="ARCHIVE_2_INSPECTION")
    risk_score = Column(Float, default=72.0)
    predicted_escalation_hours = Column(Integer, default=48)
    location_name = Column(String(255), nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    description = Column(Text, nullable=False)
    evidence_urls = Column(JSON, nullable=True)
    affected_exposure_estimate = Column(String(255), nullable=True)
    root_cause_chain = Column(JSON, nullable=True)
    assigned_team = Column(String(100), default="Zone Alpha Rapid Response")
    approved_by = Column(String(100), nullable=True)

class SentinelIntervention(Base):
    __tablename__ = "sentinel_interventions"
    
    id = Column(String(50), primary_key=True, index=True)
    incident_id = Column(String(50), nullable=False, index=True)
    intervention_type = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    status = Column(String(50), default="PENDING_APPROVAL")
    cost_estimate_inr = Column(Float, default=125000.0)
    expected_risk_reduction_pct = Column(Float, default=65.0)
    dispatched_crew = Column(String(100), default="District Public Works Division IV")
    timeline_hours = Column(Integer, default=24)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class SentinelVerification(Base):
    __tablename__ = "sentinel_verifications"
    
    id = Column(String(50), primary_key=True, index=True)
    incident_id = Column(String(50), nullable=False, index=True)
    before_image_url = Column(String(500), nullable=False)
    after_image_url = Column(String(500), nullable=False)
    detected_changes = Column(JSON, nullable=True)
    confidence_score = Column(Float, default=0.92)
    remaining_issues = Column(JSON, nullable=True)
    verification_status = Column(String(50), default="RESOLUTION_VERIFIED") # RESOLUTION_VERIFIED, REVIEW_REQUIRED
    inspector_notes = Column(Text, nullable=True)
    verified_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class SentinelAuditLog(Base):
    __tablename__ = "sentinel_audit_logs"
    
    id = Column(String(50), primary_key=True, index=True)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    user_email = Column(String(255), default="operator.admin@sentinel.grid")
    role = Column(String(50), default="SYSTEM_ADMIN")
    agent = Column(String(100), default="Sentinel-Orchestrator-v4")
    action = Column(String(100), nullable=False)
    model = Column(String(100), default="Bharat-RiskEngine-v2.1")
    version = Column(String(50), default="v2.1-calibrated")
    input_summary = Column(Text, nullable=True)
    output_summary = Column(Text, nullable=True)
    confidence = Column(Float, default=0.94)
    approval_status = Column(String(50), default="AUTOMATIC_LOGGED")
    security_level = Column(String(50), default="PROT_RESTRICTED")

class SentinelGovernancePolicy(Base):
    __tablename__ = "sentinel_governance_policies"
    
    id = Column(String(50), primary_key=True, index=True)
    agent_name = Column(String(100), nullable=False)
    risk_threshold_review = Column(Float, default=65.0)
    risk_threshold_block = Column(Float, default=85.0)
    human_approval_required = Column(Boolean, default=True)
    policy_description = Column(Text, nullable=False)
    status = Column(String(50), default="ACTIVE")

class SentinelKnowledgeDoc(Base):
    __tablename__ = "sentinel_knowledge_docs"
    
    id = Column(String(50), primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(100), nullable=False)
    source = Column(String(255), nullable=False)
    citation = Column(String(255), nullable=False)
    excerpt = Column(Text, nullable=False)
    guidelines = Column(JSON, nullable=True)
