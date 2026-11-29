from typing import Dict, Any, List

def calculate_repeat_risk(
    category: str,
    sentiment_data: Dict[str, Any],
    duplicates: List[Dict[str, Any]],
    root_cause_data: Dict[str, Any],
    investigation_data: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Computes repeat risk probability (0.0 to 1.0) and isolates causal risk factors.
    Predicts whether a standard quick-fix will fail and trigger repeat grievances.
    """
    risk_score = 0.25  # baseline
    risk_factors = []
    
    # Factor 1: Duplicate / related history
    dup_count = len(duplicates)
    if dup_count >= 3:
        risk_score += 0.35
        risk_factors.append(f"High historical recurrence: {dup_count} related complaints already recorded in this cluster.")
    elif dup_count >= 1:
        risk_score += 0.20
        risk_factors.append(f"{dup_count} prior related incident(s) detected with overlapping symptoms.")
        
    # Factor 2: Sentiment frustration & duration
    if sentiment_data.get("label") == "Highly Frustrated" or sentiment_data.get("frustration_detected"):
        risk_score += 0.15
        risk_factors.append("User expressed high frustration / repeat dissatisfaction indicators.")
        
    # Factor 3: Failure mode complexity
    failure_mode = root_cause_data.get("failure_mode", "")
    if "Degradation" in failure_mode or "Saturation" in failure_mode or "Deficit" in failure_mode or "Contention" in failure_mode:
        risk_score += 0.18
        risk_factors.append(f"Underlying root cause involves structural failure mode: '{failure_mode}'. Quick-fix patching will not resolve systemic issue.")
        
    # Factor 4: Historical category recurrence rate
    cat_recurrence = investigation_data.get("category_recurrence_rate", 0.15)
    if cat_recurrence > 0.30:
        risk_score += 0.12
        risk_factors.append(f"Department/category historical reopening rate is elevated ({int(cat_recurrence * 100)}%).")

    final_score = min(0.96, round(risk_score, 2))
    
    risk_tier = "Critical" if final_score >= 0.80 else ("High" if final_score >= 0.65 else ("Medium" if final_score >= 0.40 else "Low"))
    
    return {
        "repeat_risk_score": final_score,
        "risk_tier": risk_tier,
        "risk_factors": risk_factors,
        "repeat_probability_percentage": int(final_score * 100),
        "recurrence_window_days": "3 to 7 days" if final_score >= 0.70 else "14 to 30 days"
    }
