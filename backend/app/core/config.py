import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Grievance Root-Cause Intelligence & Repeat-Complaint Prevention"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "grievance_root_cause_intelligence_super_secret_key_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    # Database
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "grievance_intelligence_db")
    DATA_DIR: str = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")
    
    # AI & Agents
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    SIMILARITY_DUPLICATE_THRESHOLD: float = 0.72
    SIMILARITY_RELATED_THRESHOLD: float = 0.45
    REPEAT_RISK_HIGH_THRESHOLD: float = 0.70

    class Config:
        env_file = ".env"

settings = Settings()
