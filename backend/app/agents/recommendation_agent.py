from typing import Dict, Any, List

RECOMMENDATION_CATALOG = {
    "Infrastructure": {
        "quick_fix": "Dispatch emergency civil maintenance crew to isolate leaking section and apply temporary sleeve seal.",
        "preventive_actions": [
            {
                "title": "Pressure Reducing Valve (PRV) Array Installation & Pipeline Relining",
                "description": "Install automated PRV downstream of overhead tanks to cap line pressure at 2.5 bar, and deploy internal epoxy spin-cast relining to seal concealed joint deterioration.",
                "preventive_type": "Infrastructure Overhaul",
                "expected_impact": "Eliminates recurring joint burst events and eliminates structural seepage across lower floors.",
                "estimated_cost_level": "Medium",
                "projected_complaint_reduction_pct": 82,
                "target_department": "Estate & Civil Works"
            },
            {
                "title": "Bi-Weekly Acoustic Leak Inspection & Smart Pressure Sensors",
                "description": "Deploy ultrasonic clamp-on sensors at main riser manifolds for continuous pressure differential anomaly detection.",
                "preventive_type": "Predictive Monitoring",
                "expected_impact": "Identifies micro-fractures 7-10 days before visible wall dampness occurs.",
                "estimated_cost_level": "Low",
                "projected_complaint_reduction_pct": 65,
                "target_department": "Maintenance & Sanitation"
            }
        ]
    },
    "Technical Issues": {
        "quick_fix": "Perform soft restart on edge PoE switch and re-bind DHCP leases for affected subnet.",
        "preventive_actions": [
            {
                "title": "Wi-Fi 6 AP Densification & Dynamic Radio Resource Management (RRM)",
                "description": "Deconflict 2.4GHz overlapping channels, enforce 5GHz/6GHz band steering, and add 4 high-density Wi-Fi 6 access points in study and corridor zones.",
                "preventive_type": "Infrastructure Overhaul",
                "expected_impact": "Reduces channel utilization below 45% and eliminates sudden client dissociation during peak transitions.",
                "estimated_cost_level": "Medium",
                "projected_complaint_reduction_pct": 88,
                "target_department": "IT & Systems Infrastructure"
            },
            {
                "title": "Edge PoE Core Switch Redundancy & Load Balancing",
                "description": "Replace overloaded 24-port switch with dual redundant 48-port PoE+ managed switches featuring 10Gbps SFP+ uplinks.",
                "preventive_type": "Hardware Upgrade",
                "expected_impact": "Eliminates switch thermal reboot under peak power draw.",
                "estimated_cost_level": "Medium",
                "projected_complaint_reduction_pct": 78,
                "target_department": "Network Operations Center"
            }
        ]
    },
    "Administration": {
        "quick_fix": "Expedite pending document file through express counter and issue digital acknowledgement.",
        "preventive_actions": [
            {
                "title": "End-to-End Digitized Self-Service Verification Portal with E-Signatures",
                "description": "Replace physical three-tier paper stamping with automated cryptographic e-verification and automated student portal download.",
                "preventive_type": "Workflow Automation",
                "expected_impact": "Reduces certificate turnaround from 11 days to under 4 hours, eliminating in-person queues.",
                "estimated_cost_level": "Low",
                "projected_complaint_reduction_pct": 92,
                "target_department": "Central Administrative Cell"
            }
        ]
    },
    "Financial Issues": {
        "quick_fix": "Manually cross-verify payment gateway transaction ID with bank settlement statement and issue receipt.",
        "preventive_actions": [
            {
                "title": "Real-Time Idempotent Webhook Processing & Automated Reconciliation Daemon",
                "description": "Implement automated 2-minute polling fallback for pending transactions with automated instant SMS/email receipt dispatch.",
                "preventive_type": "Workflow Automation",
                "expected_impact": "Zero unverified debits exceeding 15 minutes; eliminates 95% of fee disputes.",
                "estimated_cost_level": "Low",
                "projected_complaint_reduction_pct": 95,
                "target_department": "Finance & Accounts Section"
            }
        ]
    },
    "Healthcare Services": {
        "quick_fix": "Emergency sanitary audit of dining hall and provision of temporary packaged mineral water dispensers.",
        "preventive_actions": [
            {
                "title": "IoT UV Lamp Intensity Sensor & Mandatory Cold Storage Telemetry",
                "description": "Install automated runtime hour counters on water disinfection units with lockout interlocks and 24/7 cold-room temperature alerts.",
                "preventive_type": "Compliance & IoT Monitoring",
                "expected_impact": "Guarantees 100% adherence to potable water and food safety bacteriological standards.",
                "estimated_cost_level": "Low",
                "projected_complaint_reduction_pct": 94,
                "target_department": "Health Center & Medical Services"
            }
        ]
    }
}

def generate_recommendations(category: str, root_cause_data: Dict[str, Any]) -> List[Dict[str, Any]]:
    """
    Synthesizes actionable resolution protocols for officers and systemic preventive policies
    aimed at permanent repeat prevention.
    """
    cat_data = RECOMMENDATION_CATALOG.get(category, RECOMMENDATION_CATALOG["Infrastructure"])
    return cat_data["preventive_actions"]
