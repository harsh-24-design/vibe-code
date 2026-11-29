from typing import Dict, Any, List
from app.db.database import get_collection

def investigate_context(category: str, location: str, text: str) -> Dict[str, Any]:
    """
    Gathers historical context, previous resolutions, and recurring failure modes
    for the specific category and location.
    """
    complaints_col = get_collection("complaints")
    resolutions_col = get_collection("resolutions")
    
    # Historical complaints in the same category or location
    category_complaints = complaints_col.find({"category": category})
    location_complaints = complaints_col.find({"location": location}) if location else []
    
    # Check for past resolutions in this space
    past_resolutions = resolutions_col.find({"assigned_department": {"$ne": ""}})
    
    # Calculate historical repeat rate in this category
    total_cat = len(category_complaints)
    reopened_count = sum(1 for c in category_complaints if c.get("status") in ["Reopened", "Under Investigation"])
    reopened_rate = (reopened_count / total_cat) if total_cat > 0 else 0.15

    # Identify recurring patterns
    keywords_found = []
    text_lower = text.lower()
    for kw in ["water pressure", "ac compressor", "switch", "access point", "bandwidth", "drainage", "plumber", "transformer", "chiller", "server overload"]:
        if kw in text_lower:
            keywords_found.append(kw)

    return {
        "historical_complaint_count": total_cat,
        "location_frequency": len(location_complaints),
        "category_recurrence_rate": round(reopened_rate, 2),
        "detected_subsystem_keywords": keywords_found,
        "previous_resolution_count": len(past_resolutions),
        "investigation_status": "Complete"
    }
