import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from app.core.config import settings
from app.models.entities import Base, DiseaseKnowledge
import app.models.sentinel_entities

# Create SQLAlchemy engine
connect_args = {}
if settings.DATABASE_URL.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    echo=False
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    # Ensure upload directory exists
    os.makedirs(settings.STORAGE_DIR, exist_ok=True)
    os.makedirs(os.path.join(settings.STORAGE_DIR, "heatmaps"), exist_ok=True)
    os.makedirs(os.path.join(settings.STORAGE_DIR, "masks"), exist_ok=True)
    os.makedirs(os.path.join(settings.STORAGE_DIR, "samples"), exist_ok=True)
    
    # Create tables
    Base.metadata.create_all(bind=engine)
    
    # Seed default agricultural knowledge if empty
    db = SessionLocal()
    try:
        from app.rag.seed_data import SEED_DISEASES
        count = db.query(DiseaseKnowledge).count()
        if count == 0:
            for item in SEED_DISEASES:
                db_item = DiseaseKnowledge(
                    disease_code=item["disease_code"],
                    crop=item["crop"],
                    common_name=item["common_name"],
                    scientific_name=item.get("scientific_name"),
                    pathogen_type=item.get("pathogen_type", "Fungus"),
                    description=item["description"],
                    symptoms=item["symptoms"],
                    prevention=item["prevention"],
                    cultural_control=item.get("cultural_control", []),
                    organic_management=item.get("organic_management", []),
                    chemical_guidance=item.get("chemical_guidance", []),
                    environmental_factors=item.get("environmental_factors", ""),
                    monitoring_suggestions=item.get("monitoring_suggestions", []),
                    sources=item.get("sources", ["FAO Plant Protection Division", "CABI Digital Library", "ICAR Extension"])
                )
                db.add(db_item)
            db.commit()
    except Exception as e:
        print(f"Warning during seed: {e}")
        db.rollback()
    finally:
        db.close()

# Auto-ensure database structure exists
try:
    init_db()
except Exception:
    pass
