from typing import Dict, Any, List
from app.db.database import get_collection

def generate_relationship_graph() -> Dict[str, Any]:
    """
    Constructs a knowledge network graph linking:
    Complaints -> Root Causes -> Departments -> Preventive Interventions
    """
    complaints_col = get_collection("complaints")
    analysis_col = get_collection("complaint_analysis")
    
    complaints = complaints_col.find(limit=30)
    
    nodes = []
    links = []
    
    node_ids = set()
    
    # Track unique root causes and departments
    def add_node(nid: str, label: str, group: str, size: int, details: str = ""):
        if nid not in node_ids:
            node_ids.add(nid)
            nodes.append({
                "id": nid,
                "label": label,
                "group": group,
                "size": size,
                "details": details
            })

    def add_link(source: str, target: str, relationship: str, strength: float = 1.0):
        links.append({
            "source": source,
            "target": target,
            "relationship": relationship,
            "strength": strength
        })

    for c in complaints:
        cid = c.get("complaint_id", "")
        c_title = c.get("title", "")
        dept = c.get("routed_department", "Unassigned")
        rc_title = c.get("root_cause_title", "Unclassified Anomaly")
        
        # Complaint Node
        add_node(cid, c_title[:24] + "...", "complaint", 12, f"Status: {c.get('status')} | Priority: {c.get('priority')}")
        
        # Department Node
        dept_id = f"dept_{dept}"
        add_node(dept_id, dept, "department", 24, "Responsible Organizational Unit")
        add_link(cid, dept_id, "ASSIGNED_TO", 0.7)
        
        # Root Cause Node
        if rc_title:
            rc_id = f"rc_{rc_title[:20]}"
            add_node(rc_id, rc_title[:28] + "...", "root_cause", 20, rc_title)
            add_link(cid, rc_id, "TRIGGERED_BY", 0.9)
            add_link(rc_id, dept_id, "MANAGED_BY", 0.8)

    # Add core preventive action nodes
    preventive_nodes = [
        {"id": "prev_prv", "label": "PRV Pipeline Overhaul", "dept": "dept_Estate & Civil Works"},
        {"id": "prev_wifi6", "label": "Wi-Fi 6 Dynamic RRM", "dept": "dept_IT & Systems Infrastructure"},
        {"id": "prev_esign", "label": "Automated E-Verification", "dept": "dept_Central Administrative Cell"},
        {"id": "prev_recon", "label": "Gateway Auto-Recon", "dept": "dept_Finance & Accounts Section"}
    ]
    for p in preventive_nodes:
        if p["dept"] in node_ids:
            add_node(p["id"], p["label"], "preventive_action", 16, "High-Impact Preventive Measure")
            add_link(p["dept"], p["id"], "IMPLEMENTS_POLICY", 0.9)

    return {
        "nodes": nodes,
        "links": links
    }
