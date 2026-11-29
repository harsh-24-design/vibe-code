export interface Complaint {
  complaint_id: string;
  user_id: string;
  user_name?: string;
  title: string;
  description: string;
  category: string;
  location: string;
  status: string;
  priority?: string;
  sentiment?: string;
  routed_department?: string;
  repeat_risk_score?: number;
  repeat_risk_tier?: string;
  root_cause_title?: string;
  has_duplicates?: boolean;
  action_taken?: string;
  preventive_measure?: string;
  verification_rating?: number;
  verification_feedback?: string;
  created_at: string;
  updated_at: string;
}

export interface DuplicateMatch {
  complaint_id: string;
  title: string;
  similarity_score: number;
  status: string;
  created_at: string;
  category: string;
  is_exact_duplicate: boolean;
}

export interface RootCauseAnalysis {
  cause_title: string;
  cause_description: string;
  confidence_score: number;
  causal_vs_correlation: string;
  evidence_points: string[];
  affected_departments: string[];
  failure_mode: string;
}

export interface PreventiveRecommendation {
  title: string;
  description: string;
  preventive_type: string;
  expected_impact: string;
  estimated_cost_level: string;
  projected_complaint_reduction_pct: number;
  target_department: string;
}

export interface MultiAgentTrace {
  agent: string;
  action: string;
  timestamp: string;
}

export interface IntelligenceReport {
  complaint_id: string;
  analyzed_at: string;
  classification: {
    category: string;
    confidence: number;
    severity: string;
    priority: string;
    routed_department: string;
    sentiment: {
      label: string;
      frustration_detected: boolean;
      urgency_indicator: boolean;
      urgency_score: number;
      frustration_level: string;
    };
  };
  sentiment: {
    label: string;
    frustration_detected: boolean;
    urgency_indicator: boolean;
  };
  duplicates: DuplicateMatch[];
  investigation: {
    historical_complaint_count: number;
    location_frequency: number;
    category_recurrence_rate: number;
    detected_subsystem_keywords: string[];
  };
  root_cause_analysis: RootCauseAnalysis;
  repeat_risk_score: number;
  repeat_risk_tier: string;
  repeat_risk_factors: string[];
  repeat_probability_percentage: number;
  preventive_recommendations: PreventiveRecommendation[];
  explainable_ai: {
    classification_rationale: string;
    root_cause_rationale: string;
    repeat_prevention_rationale: string;
    causal_confidence: number;
    key_evidence_signals: string[];
    substantiating_risk_factors: string[];
    algorithm_attribution: string;
  };
  agent_execution_trace: MultiAgentTrace[];
}

export interface AnalyticsOverview {
  total_complaints: number;
  pending_complaints: number;
  resolved_complaints: number;
  critical_complaints: number;
  repeat_complaint_rate_pct: number;
  average_resolution_hours: number;
  category_distribution: { name: string; count: number }[];
  department_performance: {
    department: string;
    total_grievances: number;
    resolved_count: number;
    resolution_rate_pct: number;
    repeat_risk_index: number;
  }[];
  repeat_risk_distribution: {
    Critical: number;
    High: number;
    Medium: number;
    Low: number;
  };
  recent_hotspots: {
    location: string;
    complaint_count: number;
  }[];
}

export interface SimulationResult {
  department: string;
  intervention_summary: string;
  projected_complaint_drop_pct: number;
  current_monthly_complaints: number;
  projected_monthly_complaints: number;
  repeat_rate_change: {
    current_pct: number;
    projected_pct: number;
    relative_improvement_pct: number;
  };
  cost_benefit_ratio: number;
  confidence_interval: string;
  assumptions: string[];
}

export interface GraphData {
  nodes: {
    id: string;
    label: string;
    group: "complaint" | "root_cause" | "department" | "preventive_action";
    size: number;
    details: string;
  }[];
  links: {
    source: string;
    target: string;
    relationship: string;
    strength: number;
  }[];
}
