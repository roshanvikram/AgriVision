import os
from typing import List
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "AgriVision AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    
    # Server
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
        "*"
    ]
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "")
    
    # Security
    JWT_SECRET: str = os.getenv("JWT_SECRET", "agrivision_ai_production_secret_key_change_in_prod_2026_super_safe")
    JWT_ALGORITHM: str = os.getenv("JWT_ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))
    
    # ML & CV Thresholds
    CONFIDENCE_HIGH: float = float(os.getenv("CONFIDENCE_HIGH_THRESHOLD", "0.85"))
    CONFIDENCE_MODERATE: float = float(os.getenv("CONFIDENCE_MODERATE_THRESHOLD", "0.60"))
    IMAGE_BLUR_THRESHOLD: float = float(os.getenv("IMAGE_BLUR_THRESHOLD", "60.0"))
    IMAGE_MIN_LEAF_RATIO: float = float(os.getenv("IMAGE_MIN_LEAF_RATIO", "0.15"))
    
    # Storage
    STORAGE_DIR: str = os.getenv("STORAGE_DIR", "")
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        if not self.STORAGE_DIR:
            if os.path.exists("./backend/uploads"):
                self.STORAGE_DIR = os.path.abspath("./backend/uploads")
            else:
                self.STORAGE_DIR = os.path.abspath("./uploads")
        if not self.DATABASE_URL:
            if os.path.exists("./backend"):
                db_path = os.path.abspath("./backend/agrivision.db").replace("\\", "/")
            else:
                db_path = os.path.abspath("./agrivision.db").replace("\\", "/")
            self.DATABASE_URL = f"sqlite:///{db_path}"
    
    class Config:
        case_sensitive = True

settings = Settings()
