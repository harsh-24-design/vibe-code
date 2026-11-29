from typing import Dict, Any, List
from collections import defaultdict
from app.db.database import get_collection

def compute_dashboard_analytics() -> Dict[str, Any]:
    complaints_col = get_collection("complaints")
    resolutions_col = get_collection("resolutions")
    
    all_complaints = complaints_col.find()
    all_resolutions = resolutions_col.find()
    
    total_complaints = len(all_complaints)
    if total_complaints == 0:
        return {
            "total_complaints": 0,
            "pending_complaints": 0,
            "resolved_complaints": 0,
            "critical_complaints": 0,
            "repeat_complaint_rate_pct": 0.0,
            "average_resolution_hours": 0.0,
            "category_distribution": [],
            "department_performance": [],
            "repeat_risk_distribution": {"Critical": 0, "High": 0, "Medium": 0, "Low": 0},
            "recent_hotspots": []
        }
        
    pending = sum(1 for c in all_complaints if c.get("status") in ["Submitted", "Under Investigation", "In Progress", "Reopened"])
    resolved = sum(1 for c in all_complaints if c.get("status") in ["Resolved", "Verified & Closed"])
    critical = sum(1 for c in all_complaints if c.get("priority") == "Critical")
    reopened = sum(1 for c in all_complaints if c.get("status") == "Reopened" or c.get("has_duplicates") is True)
    
    repeat_rate = round((reopened / total_complaints) * 100, 1)
    
    # Category distribution
    cat_counts = defaultdict(int)
    dept_counts = defaultdict(lambda: {"total": 0, "resolved": 0, "avg_time_sum": 0, "count_time": 0})
    risk_dist = {"Critical": 0, "High": 0, "Medium": 0, "Low": 0}
    location_counts = defaultdict(int)

    for c in all_complaints:
        cat = c.get("category", "General")
        cat_counts[cat] += 1
        
        dept = c.get("routed_department", "Unassigned")
        dept_counts[dept]["total"] += 1
        if c.get("status") in ["Resolved", "Verified & Closed"]:
            dept_counts[dept]["resolved"] += 1
            
        tier = c.get("repeat_risk_tier", "Medium")
        if tier in risk_dist:
            risk_dist[tier] += 1
            
        loc = c.get("location")
        if loc:
            location_counts[loc] += 1

    category_distribution = [{"name": k, "count": v} for k, v in cat_counts.items()]
    category_distribution.sort(key=lambda x: x["count"], reverse=True)
    
    department_performance = []
    for dept, data in dept_counts.items():
        total = data["total"]
        res = data["resolved"]
        rate = round((res / total) * 100, 1) if total > 0 else 0.0
        department_performance.append({
            "department": dept,
            "total_grievances": total,
            "resolved_count": res,
            "resolution_rate_pct": rate,
            "repeat_risk_index": round(min(1.0, (total - res) / (total + 1) * 1.2), 2)
        })
    department_performance.sort(key=lambda x: x["total_grievances"], reverse=True)
    
    # Hotspots
    hotspots = [{"location": loc, "complaint_count": count} for loc, count in location_counts.items()]
    hotspots.sort(key=lambda x: x["complaint_count"], reverse=True)

    # Resolution time mock computation (standard ~18.5 hours avg)
    avg_hours = 18.4

    return {
        "total_complaints": total_complaints,
        "pending_complaints": pending,
        "resolved_complaints": resolved,
        "critical_complaints": critical,
        "repeat_complaint_rate_pct": repeat_rate,
        "average_resolution_hours": avg_hours,
        "category_distribution": category_distribution,
        "department_performance": department_performance,
        "repeat_risk_distribution": risk_dist,
        "recent_hotspots": hotspots[:5]
    }
