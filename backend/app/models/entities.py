from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import declarative_base, relationship

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    role = Column(String(50), default="farmer") # "farmer", "agronomist", "admin"
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    farms = relationship("Farm", back_populates="owner", cascade="all, delete-orphan")
    crops = relationship("Crop", back_populates="user", cascade="all, delete-orphan")
    scans = relationship("Scan", back_populates="user", cascade="all, delete-orphan")
    alerts = relationship("Alert", back_populates="user", cascade="all, delete-orphan")

class Farm(Base):
    __tablename__ = "farms"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String(255), nullable=False)
    location = Column(String(255), nullable=True)
    total_area_acres = Column(Float, default=1.0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    owner = relationship("User", back_populates="farms")
    fields = relationship("Field", back_populates="farm", cascade="all, delete-orphan")

class Field(Base):
    __tablename__ = "fields"
    
    id = Column(Integer, primary_key=True, index=True)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    name = Column(String(255), nullable=False)
    soil_type = Column(String(100), default="Loamy")
    area_acres = Column(Float, default=1.0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    farm = relationship("Farm", back_populates="fields")
    crops = relationship("Crop", back_populates="field")

class Crop(Base):
    __tablename__ = "crops"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    field_id = Column(Integer, ForeignKey("fields.id"), nullable=True)
    name = Column(String(100), nullable=False) # e.g. "Tomato", "Apple", "Rice"
    variety = Column(String(100), nullable=True) # e.g. "Roma", "Gala"
    planting_date = Column(DateTime, nullable=True)
    health_status = Column(String(50), default="Healthy") # "Healthy", "Warning", "Critical"
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="crops")
    field = relationship("Field", back_populates="crops")
    scans = relationship("Scan", back_populates="crop")

class Scan(Base):
    __tablename__ = "scans"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    crop_id = Column(Integer, ForeignKey("crops.id"), nullable=True)
    image_filename = Column(String(255), nullable=False)
    image_url = Column(String(500), nullable=False)
    heatmap_url = Column(String(500), nullable=True)
    mask_url = Column(String(500), nullable=True)
    
    # Quality assessment
    is_leaf = Column(Boolean, default=True)
    quality_status = Column(String(50), default="good") # "good", "acceptable", "poor"
    blur_score = Column(Float, default=0.0)
    brightness_score = Column(Float, default=0.0)
    leaf_visibility = Column(Float, default=0.0)
    
    # Prediction
    crop_detected = Column(String(100), nullable=False)
    disease_predicted = Column(String(150), nullable=False)
    confidence = Column(Float, default=0.0)
    confidence_tier = Column(String(50), default="high") # "high", "moderate", "low"
    
    # Severity & Explainability
    severity_level = Column(String(50), default="Healthy") # "Healthy", "Early", "Moderate", "Severe"
    affected_area_pct = Column(Float, default=0.0)
    visual_evidence = Column(JSON, nullable=True) # key visual clues
    
    # Mode & Feedback
    is_demo = Column(Boolean, default=False)
    model_version = Column(String(50), default="AgriVision-MobileNetV2-1.0")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="scans")
    crop = relationship("Crop", back_populates="scans")
    predictions = relationship("Prediction", back_populates="scan", cascade="all, delete-orphan")
    feedbacks = relationship("Feedback", back_populates="scan", cascade="all, delete-orphan")
    conversations = relationship("AIConversation", back_populates="scan", cascade="all, delete-orphan")

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("scans.id"), nullable=False)
    disease_name = Column(String(150), nullable=False)
    confidence = Column(Float, default=0.0)
    rank = Column(Integer, default=1)
    
    scan = relationship("Scan", back_populates="predictions")

class DiseaseKnowledge(Base):
    __tablename__ = "disease_knowledge"
    
    id = Column(Integer, primary_key=True, index=True)
    disease_code = Column(String(100), unique=True, index=True, nullable=False)
    crop = Column(String(100), index=True, nullable=False)
    common_name = Column(String(150), nullable=False)
    scientific_name = Column(String(150), nullable=True)
    pathogen_type = Column(String(50), default="Fungus") # Fungus, Bacteria, Virus, Pests, Abiotic
    description = Column(Text, nullable=False)
    symptoms = Column(JSON, nullable=False) # list of symptom strings
    prevention = Column(JSON, nullable=False) # list of preventive measures
    cultural_control = Column(JSON, nullable=False)
    organic_management = Column(JSON, nullable=False)
    chemical_guidance = Column(JSON, nullable=False)
    environmental_factors = Column(Text, nullable=True)
    monitoring_suggestions = Column(JSON, nullable=False)
    sources = Column(JSON, nullable=True)

class Feedback(Base):
    __tablename__ = "feedback"
    
    id = Column(Integer, primary_key=True, index=True)
    scan_id = Column(Integer, ForeignKey("scans.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    is_useful = Column(Boolean, default=True)
    feedback_category = Column(String(100), nullable=True) # "wrong_disease", "wrong_crop", "poor_image", etc.
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    scan = relationship("Scan", back_populates="feedbacks")

class AIConversation(Base):
    __tablename__ = "ai_conversations"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    scan_id = Column(Integer, ForeignKey("scans.id"), nullable=True)
    role = Column(String(20), nullable=False) # "user", "assistant"
    message = Column(Text, nullable=False)
    language = Column(String(10), default="en") # "en", "ta", "hi"
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    scan = relationship("Scan", back_populates="conversations")

class Alert(Base):
    __tablename__ = "alerts"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    crop_id = Column(Integer, ForeignKey("crops.id"), nullable=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    alert_type = Column(String(50), default="warning") # "warning", "critical", "success", "info"
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    
    user = relationship("User", back_populates="alerts")
