from fastapi import APIRouter, HTTPException, Depends, Query, status
from typing import List, Optional, Dict, Any
from datetime import datetime, timezone
import uuid

from app.models.schemas import ComplaintCreate, ActionPlanUpdate, ResolutionVerification
from app.api.v1.auth import get_current_user
from app.db.database import get_collection
from app.agents.orchestrator import orchestrator

router = APIRouter(prefix="/complaints", tags=["Complaints"])

@router.get("/")
def list_complaints(
    category: Optional[str] = None,
    status: Optional[str] = None,
    priority: Optional[str] = None,
    search: Optional[str] = None,
    limit: int = 50
):
    complaints_col = get_collection("complaints")
    query = {}
    if category and category != "All":
        query["category"] = category
    if status and status != "All":
        query["status"] = status
    if priority and priority != "All":
        query["priority"] = priority
        
    docs = complaints_col.find(query, sort=[("created_at", -1)], limit=limit)
    
    if search:
        search_lower = search.lower()
        docs = [d for d in docs if search_lower in d.get("title", "").lower() or search_lower in d.get("description", "").lower() or search_lower in d.get("complaint_id", "").lower()]

    return docs

@router.get("/{complaint_id}")
def get_complaint(complaint_id: str):
    complaints_col = get_collection("complaints")
    c = complaints_col.find_one({"complaint_id": complaint_id})
    if not c:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    # Also fetch analysis if available
    analysis_col = get_collection("complaint_analysis")
    analysis = analysis_col.find_one({"complaint_id": complaint_id})
    
    return {
        "complaint": c,
        "intelligence": analysis
    }

@router.post("/")
def create_complaint(complaint_in: ComplaintCreate, current_user: Optional[dict] = Depends(get_current_user)):
    complaints_col = get_collection("complaints")
    
    complaint_count = complaints_col.count_documents()
    complaint_id = f"CMP-2026-{1000 + complaint_count + 1}"
    
    user_id = current_user.get("user_id", "anonymous") if (current_user and not complaint_in.is_anonymous) else "anonymous"
    user_name = current_user.get("name", "Anonymous Citizen") if (current_user and not complaint_in.is_anonymous) else "Anonymous Citizen"

    now_iso = datetime.now(timezone.utc).isoformat()
    complaint_doc = {
        "complaint_id": complaint_id,
        "user_id": user_id,
        "user_name": user_name,
        "title": complaint_in.title,
        "description": complaint_in.description,
        "category": complaint_in.category or "Infrastructure",
        "location": complaint_in.location or "Main Campus",
        "status": "Submitted",
        "is_anonymous": complaint_in.is_anonymous,
        "attachment_urls": complaint_in.attachment_urls or [],
        "created_at": now_iso,
        "updated_at": now_iso
    }
    
    complaints_col.insert_one(complaint_doc)
    
    # Trigger Multi-Agent Intelligence Orchestrator pipeline
    try:
        analysis_result = orchestrator.process_complaint(complaint_doc)
    except Exception as e:
        analysis_result = {"error": f"Orchestration failure: {str(e)}"}
        
    return {
        "message": "Complaint registered successfully and analyzed by AI Orchestrator",
        "complaint_id": complaint_id,
        "status": "Submitted",
        "intelligence_summary": {
            "category": complaint_doc.get("category"),
            "priority": complaint_doc.get("priority"),
            "repeat_risk_score": complaint_doc.get("repeat_risk_score"),
            "root_cause_title": complaint_doc.get("root_cause_title")
        }
    }

@router.patch("/{complaint_id}/status")
def update_status(complaint_id: str, payload: Dict[str, Any]):
    new_status = payload.get("status")
    if not new_status:
        raise HTTPException(status_code=400, detail="Status is required")
        
    complaints_col = get_collection("complaints")
    updated = complaints_col.update_one(
        {"complaint_id": complaint_id},
        {"$set": {"status": new_status, "updated_at": datetime.now(timezone.utc).isoformat()}}
    )
    if not updated:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return {"message": "Status updated successfully", "complaint_id": complaint_id, "status": new_status}

@router.post("/{complaint_id}/action-plan")
def submit_action_plan(complaint_id: str, action_data: ActionPlanUpdate):
    complaints_col = get_collection("complaints")
    resolutions_col = get_collection("resolutions")
    
    complaint = complaints_col.find_one({"complaint_id": complaint_id})
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    res_id = f"RES-{uuid.uuid4().hex[:8]}"
    res_doc = {
        "resolution_id": res_id,
        "complaint_id": complaint_id,
        "assigned_department": complaint.get("routed_department", "Estate & Civil Works"),
        "action_taken": action_data.action_taken,
        "preventive_measure": action_data.preventive_measure,
        "verification_evidence": action_data.verification_evidence,
        "resolution_date": datetime.now(timezone.utc).isoformat(),
        "verification_status": "Pending Citizen Verification"
    }
    resolutions_col.insert_one(res_doc)
    
    new_status = "Resolved" if action_data.mark_resolved else "Action Plan Approved"
    complaints_col.update_one(
        {"complaint_id": complaint_id},
        {"$set": {
            "status": new_status,
            "action_taken": action_data.action_taken,
            "preventive_measure": action_data.preventive_measure,
            "updated_at": datetime.now(timezone.utc).isoformat()
        }}
    )
    
    return {"message": "Action plan recorded successfully", "resolution_id": res_id, "new_status": new_status}

@router.post("/{complaint_id}/verify")
def verify_resolution(complaint_id: str, verification: ResolutionVerification):
    complaints_col = get_collection("complaints")
    resolutions_col = get_collection("resolutions")
    
    complaint = complaints_col.find_one({"complaint_id": complaint_id})
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    if verification.is_satisfactory:
        new_status = "Verified & Closed"
    else:
        new_status = "Reopened"  # Automatic reopen on failed resolution feedback!
        
    complaints_col.update_one(
        {"complaint_id": complaint_id},
        {"$set": {
            "status": new_status,
            "verification_rating": verification.rating,
            "verification_feedback": verification.feedback_notes,
            "updated_at": datetime.now(timezone.utc).isoformat()
        }}
    )
    
    resolutions_col.update_one(
        {"complaint_id": complaint_id},
        {"$set": {
            "verification_status": "Verified Satisfactory" if verification.is_satisfactory else "Failed - Complaint Reopened",
            "user_rating": verification.rating,
            "feedback": verification.feedback_notes
        }}
    )
    
    return {
        "message": f"Verification submitted. Complaint marked as '{new_status}'",
        "complaint_id": complaint_id,
        "status": new_status
    }
