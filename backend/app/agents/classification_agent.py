import re
from typing import Dict, Any

CATEGORY_KEYWORDS = {
    "Infrastructure": ["water", "leakage", "pipe", "toilet", "washroom", "electricity", "power", "light", "fan", "ac", "air condition", "elevator", "lift", "door", "window", "building", "hostel", "room", "cleaning", "sanitation", "garbage", "trash"],
    "Technical Issues": ["wifi", "wi-fi", "internet", "network", "server", "portal", "website", "login", "password", "software", "computer", "system crash", "erp", "database", "printer", "projector", "lan"],
    "Administration": ["delay", "registration", "id card", "certificate", "hall ticket", "admit card", "staff behaviour", "office", "admission", "queue", "approval", "document", "verification"],
    "Financial Issues": ["fee", "payment", "refund", "scholarship", "fine", "receipt", "deduction", "salary", "stipend", "bank", "transaction", "reimbursement"],
    "Academic Issues": ["exam", "grading", "marks", "result", "faculty", "professor", "lecture", "syllabus", "attendance", "timetable", "schedule", "lab equipment", "library", "books"],
    "Healthcare Services": ["doctor", "dispensary", "clinic", "medicine", "first aid", "ambulance", "hygiene", "food poisoning", "mess food", "cafeteria", "water contamination"],
    "Employee-Related": ["leave", "hr", "workplace", "harassment", "overtime", "appraisal", "transfer", "dispute", "workload", "safety equipment"],
    "Public Services": ["transport", "bus", "parking", "security guard", "gate", "cctv", "street light", "road", "drainage"]
}

URGENCY_KEYWORDS = ["urgent", "immediately", "hazard", "danger", "electric shock", "spark", "flooding", "broken glass", "emergency", "fire", "critical", "stopped working completely", "blackout", "asap"]
FRUSTRATION_KEYWORDS = ["repeatedly", "third time", "again and again", "no one cares", "pathetic", "frustrated", "terrible", "worst", "unacceptable", "ignored", "days without", "waste of time"]

def analyze_sentiment(text: str) -> Dict[str, Any]:
    text_lower = text.lower()
    frustration_count = sum(1 for kw in FRUSTRATION_KEYWORDS if kw in text_lower)
    urgency_count = sum(1 for kw in URGENCY_KEYWORDS if kw in text_lower)
    
    # Sentiment calculation
    negative_words = ["broken", "bad", "worst", "failed", "error", "problem", "delay", "poor", "pathetic", "terrible", "dirty", "unhygienic", "leaking", "damaged", "awful"]
    neg_score = sum(1 for w in negative_words if w in text_lower)
    
    sentiment_label = "Negative"
    if frustration_count >= 2 or (frustration_count >= 1 and neg_score >= 3):
        sentiment_label = "Highly Frustrated"
    elif neg_score == 0 and frustration_count == 0:
        sentiment_label = "Neutral"

    return {
        "label": sentiment_label,
        "frustration_detected": frustration_count > 0,
        "urgency_indicator": urgency_count > 0,
        "urgency_score": min(1.0, urgency_count * 0.4 + (0.3 if frustration_count > 0 else 0.0)),
        "frustration_level": "High" if frustration_count >= 2 else ("Medium" if frustration_count == 1 else "Low")
    }

def classify_complaint(title: str, description: str, current_cat: str = None) -> Dict[str, Any]:
    full_text = f"{title} {description}".lower()
    
    scores = {}
    for cat, kws in CATEGORY_KEYWORDS.items():
        score = 0
        for kw in kws:
            if re.search(r'\b' + re.escape(kw) + r'\b', full_text):
                score += 2
            elif kw in full_text:
                score += 1
        scores[cat] = score
    
    sorted_cats = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    best_cat, best_score = sorted_cats[0]
    
    # Fallback or respect provided category if reasonable
    category = best_cat if best_score > 0 else (current_cat or "Infrastructure")
    
    # Determine severity
    sentiment_info = analyze_sentiment(full_text)
    severity = "Medium"
    if sentiment_info["urgency_indicator"] or any(k in full_text for k in ["hazard", "fire", "danger", "electric shock", "flooding", "poisoning"]):
        severity = "Critical"
    elif sentiment_info["label"] == "Highly Frustrated" or best_score >= 4:
        severity = "High"
    elif best_score <= 1:
        severity = "Low"
        
    # Department routing
    dept_map = {
        "Infrastructure": "Estate & Civil Works",
        "Technical Issues": "IT & Systems Infrastructure",
        "Administration": "Central Administrative Cell",
        "Financial Issues": "Finance & Accounts Section",
        "Academic Issues": "Academic Affairs & Dean Office",
        "Healthcare Services": "Health Center & Medical Services",
        "Employee-Related": "Human Resources & Personnel",
        "Public Services": "Campus Security & Facilities Management"
    }
    routed_department = dept_map.get(category, "General Grievance Committee")

    return {
        "category": category,
        "confidence": 0.94 if best_score >= 3 else 0.82 if best_score >= 1 else 0.65,
        "severity": severity,
        "priority": "Critical" if severity == "Critical" else ("High" if severity == "High" else "Medium"),
        "routed_department": routed_department,
        "sentiment": sentiment_info
    }
