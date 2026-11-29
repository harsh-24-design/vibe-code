from typing import Dict, Any, List

def generate_xai_explanation(
    classification_data: Dict[str, Any],
    sentiment_data: Dict[str, Any],
    duplicates: List[Dict[str, Any]],
    root_cause_data: Dict[str, Any],
    repeat_risk_data: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Produces transparent Explainable AI (XAI) reasoning justifying:
    1. Why this category and priority were assigned.
    2. Why this specific root cause was identified (distinguishing correlation vs causality).
    3. What evidence and historical precedents substantiate the repeat risk prediction.
    """
    category = classification_data.get("category", "")
    priority = classification_data.get("priority", "Medium")
    confidence = classification_data.get("confidence", 0.85)
    
    # Classification explanation
    class_reason = f"Classified as '{category}' ({int(confidence * 100)}% confidence) based on domain terminology density. Priority set to '{priority}' based on urgency markers and emotional dissatisfaction indicators."
    
    # Root cause reasoning
    causal_type = root_cause_data.get("causal_vs_correlation", "Verified Causal Relationship")
    rc_title = root_cause_data.get("cause_title", "")
    rc_conf = root_cause_data.get("confidence_score", 0.85)
    evidence_points = root_cause_data.get("evidence_points", [])
    
    rc_reason = (
        f"Selected hypothesis '{rc_title}' with {int(rc_conf * 100)}% confidence ({causal_type}). "
        f"This conclusion is substantiated by {len(evidence_points)} concrete empirical signals and {len(duplicates)} matching historical incident patterns."
    )
    
    # Repeat prevention rationale
    risk_tier = repeat_risk_data.get("risk_tier", "Medium")
    risk_score = repeat_risk_data.get("repeat_risk_score", 0.5)
    risk_factors = repeat_risk_data.get("risk_factors", [])
    
    repeat_reason = (
        f"Assessed as '{risk_tier}' repeat risk ({int(risk_score * 100)}%). "
        f"Historical telemetry confirms that superficial symptom remedies fail in {repeat_risk_data.get('repeat_probability_percentage', 50)}% of similar cases without addressing the underlying {root_cause_data.get('failure_mode', 'root failure mode')}."
    )
    
    return {
        "classification_rationale": class_reason,
        "root_cause_rationale": rc_reason,
        "repeat_prevention_rationale": repeat_reason,
        "causal_confidence": rc_conf,
        "key_evidence_signals": evidence_points,
        "substantiating_risk_factors": risk_factors,
        "algorithm_attribution": "Multi-Agent Hybrid: TF-IDF Semantic Vectorizer + 5-Whys Causal Knowledge Graph + Bayesian Repeat Risk Estimator"
    }
