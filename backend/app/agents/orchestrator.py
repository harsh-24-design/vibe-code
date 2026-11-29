from datetime import datetime, timezone
from typing import Dict, Any, List
from app.agents.classification_agent import classify_complaint
from app.agents.duplicate_agent import detect_duplicates
from app.agents.investigation_agent import investigate_context
from app.agents.root_cause_agent import analyze_root_cause
from app.agents.prediction_agent import calculate_repeat_risk
from app.agents.recommendation_agent import generate_recommendations
from app.agents.explainability_agent import generate_xai_explanation
from app.db.database import get_collection

class MultiAgentOrchestrator:
    """
    Orchestrates the multi-agent intelligence pipeline:
    Orchestrator -> Classification Agent -> Duplicate Detection Agent ->
    Investigation Agent -> Root Cause Agent -> Prediction Agent ->
    Recommendation Agent -> Explainability Agent -> Final Intelligence Report
    """
    def __init__(self):
        pass

    def process_complaint(self, complaint: Dict[str, Any]) -> Dict[str, Any]:
        execution_trace = []
        now_str = datetime.now(timezone.utc).isoformat()
        complaint_id = complaint.get("complaint_id", "")
        title = complaint.get("title", "")
        description = complaint.get("description", "")
        location = complaint.get("location", "Main Campus")
        user_cat = complaint.get("category")

        # Step 1: Orchestrator Initiated
        execution_trace.append({
            "agent": "AI Orchestrator Agent",
            "action": f"Ingested complaint [{complaint_id}]. Initialized workflow graph.",
            "timestamp": now_str
        })

        # Step 2: Classification Agent
        classification_result = classify_complaint(title, description, user_cat)
        sentiment_result = classification_result["sentiment"]
        execution_trace.append({
            "agent": "Classification Agent",
            "action": f"Identified category: '{classification_result['category']}', Severity: '{classification_result['severity']}', Priority: '{classification_result['priority']}'. Sentiment: '{sentiment_result['label']}'.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 3: Duplicate Detection Agent
        duplicates = detect_duplicates(title, description, current_complaint_id=complaint_id)
        execution_trace.append({
            "agent": "Duplicate Detection Agent",
            "action": f"Queried vector index. Discovered {len(duplicates)} similar/related incident records.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 4: Investigation Agent
        investigation_result = investigate_context(classification_result["category"], location, f"{title} {description}")
        execution_trace.append({
            "agent": "Investigation Agent",
            "action": f"Retrieved historical metrics: {investigation_result['historical_complaint_count']} domain tickets, category recurrence rate {int(investigation_result['category_recurrence_rate'] * 100)}%.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 5: Root Cause Agent
        root_cause_result = analyze_root_cause(classification_result["category"], title, description, duplicates)
        execution_trace.append({
            "agent": "Root Cause Agent",
            "action": f"Discovered root cause: '{root_cause_result['cause_title']}' with {int(root_cause_result['confidence_score'] * 100)}% confidence ({root_cause_result['causal_vs_correlation']}).",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 6: Prediction Agent
        repeat_risk_result = calculate_repeat_risk(
            classification_result["category"],
            sentiment_result,
            duplicates,
            root_cause_result,
            investigation_result
        )
        execution_trace.append({
            "agent": "Prediction Agent",
            "action": f"Calculated Repeat Risk Score: {repeat_risk_result['repeat_risk_score']} ({repeat_risk_result['risk_tier']}). Recurrence probability {repeat_risk_result['repeat_probability_percentage']}%.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 7: Recommendation Agent
        recommendations = generate_recommendations(classification_result["category"], root_cause_result)
        execution_trace.append({
            "agent": "Recommendation Agent",
            "action": f"Synthesized {len(recommendations)} preventive policy measures to permanently suppress issue recurrence.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 8: Explainability Agent
        xai_result = generate_xai_explanation(
            classification_result,
            sentiment_result,
            duplicates,
            root_cause_result,
            repeat_risk_result
        )
        execution_trace.append({
            "agent": "Explainability Agent",
            "action": "Generated feature attributions and causal evidence breakdown for human officer review.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        # Step 9: Orchestrator Final Package
        execution_trace.append({
            "agent": "AI Orchestrator Agent",
            "action": "Consolidated intelligence payload. Dispatched recommendations to departmental inbox.",
            "timestamp": datetime.now(timezone.utc).isoformat()
        })

        full_analysis = {
            "complaint_id": complaint_id,
            "analyzed_at": datetime.now(timezone.utc).isoformat(),
            "classification": classification_result,
            "sentiment": sentiment_result,
            "duplicates": duplicates,
            "investigation": investigation_result,
            "root_cause_analysis": root_cause_result,
            "repeat_risk_score": repeat_risk_result["repeat_risk_score"],
            "repeat_risk_tier": repeat_risk_result["risk_tier"],
            "repeat_risk_factors": repeat_risk_result["risk_factors"],
            "repeat_probability_percentage": repeat_risk_result["repeat_probability_percentage"],
            "preventive_recommendations": recommendations,
            "explainable_ai": xai_result,
            "agent_execution_trace": execution_trace
        }

        # Persist analysis in database
        analysis_col = get_collection("complaint_analysis")
        analysis_col.update_one({"complaint_id": complaint_id}, {"$set": full_analysis}, upsert=True)

        # Update complaint document with analyzed priority, category, routed department, and repeat risk
        complaints_col = get_collection("complaints")
        complaints_col.update_one(
            {"complaint_id": complaint_id},
            {
                "$set": {
                    "category": classification_result["category"],
                    "priority": classification_result["priority"],
                    "routed_department": classification_result["routed_department"],
                    "sentiment": sentiment_result["label"],
                    "repeat_risk_score": repeat_risk_result["repeat_risk_score"],
                    "repeat_risk_tier": repeat_risk_result["risk_tier"],
                    "root_cause_title": root_cause_result["cause_title"],
                    "has_duplicates": len(duplicates) > 0,
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }
            }
        )

        return full_analysis

orchestrator = MultiAgentOrchestrator()
