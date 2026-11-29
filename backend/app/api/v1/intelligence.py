from fastapi import APIRouter, HTTPException
from typing import Dict, Any
from app.db.database import get_collection
from app.agents.classification_agent import classify_complaint
from app.agents.duplicate_agent import detect_duplicates

router = APIRouter(prefix="/intelligence", tags=["Intelligence"])

@router.get("/{complaint_id}")
def get_intelligence_report(complaint_id: str):
    analysis_col = get_collection("complaint_analysis")
    record = analysis_col.find_one({"complaint_id": complaint_id})
    if not record:
        raise HTTPException(status_code=404, detail="Intelligence report not generated for this complaint")
    return record

@router.post("/pre-check")
def real_time_precheck(payload: Dict[str, str]):
    """
    Called by the submission UI as the user types:
    Instantly returns predicted category, severity, and flags if an identical or similar
    complaint has already been registered recently!
    """
    title = payload.get("title", "")
    description = payload.get("description", "")
    
    if len(title.strip()) < 5:
        return {"category": None, "duplicates": []}
        
    classification = classify_complaint(title, description)
    duplicates = detect_duplicates(title, description)
    
    return {
        "predicted_category": classification["category"],
        "confidence": classification["confidence"],
        "severity": classification["severity"],
        "urgency_detected": classification["sentiment"]["urgency_indicator"],
        "duplicates": duplicates[:3]
    }
