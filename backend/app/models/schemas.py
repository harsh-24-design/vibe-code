from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    CITIZEN_STUDENT = "citizen_student"
    GRIEVANCE_OFFICER = "grievance_officer"
    DEPARTMENT_HEAD = "department_head"
    SUPER_ADMIN = "super_admin"

class ComplaintCategory(str, Enum):
    INFRASTRUCTURE = "Infrastructure"
    ADMINISTRATION = "Administration"
    TECHNICAL = "Technical Issues"
    FINANCIAL = "Financial Issues"
    EMPLOYEE_RELATED = "Employee-Related"
    ACADEMIC = "Academic Issues"
    HEALTHCARE = "Healthcare Services"
    PUBLIC_SERVICES = "Public Services"

class ComplaintStatus(str, Enum):
    SUBMITTED = "Submitted"
    UNDER_INVESTIGATION = "Under Investigation"
    ACTION_PLAN_APPROVED = "Action Plan Approved"
    IN_PROGRESS = "In Progress"
    RESOLVED = "Resolved"
    VERIFIED_CLOSED = "Verified & Closed"
    REOPENED = "Reopened"

class PriorityLevel(str, Enum):
    LOW = "Low"
    MEDIUM = "Medium"
    HIGH = "High"
    CRITICAL = "Critical"

class SentimentType(str, Enum):
    POSITIVE = "Positive"
    NEUTRAL = "Neutral"
    NEGATIVE = "Negative"
    HIGHLY_FRUSTRATED = "Highly Frustrated"

# User Schemas
class UserBase(BaseModel):
    name: str
    email: str
    role: UserRole = UserRole.CITIZEN_STUDENT
    department_id: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(UserBase):
    user_id: str
    created_at: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

# Complaint Schemas
class ComplaintCreate(BaseModel):
    title: str
    description: str
    category: Optional[str] = None
    location: Optional[str] = "Main Campus / Central Office"
    is_anonymous: bool = False
    attachment_urls: Optional[List[str]] = []

class ResolutionVerification(BaseModel):
    is_satisfactory: bool
    feedback_notes: str
    rating: int = Field(ge=1, le=5)

class ActionPlanUpdate(BaseModel):
    action_taken: str
    preventive_measure: str
    verification_evidence: Optional[str] = None
    mark_resolved: bool = True

# AI Analysis Models
class DuplicateMatch(BaseModel):
    complaint_id: str
    title: str
    similarity_score: float
    status: str
    created_at: str
    is_exact_duplicate: bool

class RootCauseHypothesis(BaseModel):
    cause_title: str
    cause_description: str
    confidence_score: float
    causal_vs_correlation: str  # "Verified Causal Relationship" vs "Observed Correlation Pattern"
    evidence_points: List[str]
    affected_departments: List[str]
    failure_mode: str  # e.g., "Component Wear & Aging", "Inadequate Vendor SLA", "Process Bottleneck"

class PreventiveRecommendation(BaseModel):
    title: str
    description: str
    preventive_type: str  # "Policy Change", "Infrastructure Overhaul", "Workflow Automation", "Staff Training"
    expected_impact: str
    estimated_cost_level: str  # "Low", "Medium", "High"
    projected_complaint_reduction_pct: int
    target_department: str

class MultiAgentAnalysisOutput(BaseModel):
    complaint_id: str
    analyzed_at: str
    classification: Dict[str, Any]
    sentiment: Dict[str, Any]
    duplicates: List[DuplicateMatch]
    root_cause_analysis: RootCauseHypothesis
    repeat_risk_score: float  # 0.0 to 1.0
    repeat_risk_factors: List[str]
    preventive_recommendations: List[PreventiveRecommendation]
    explainable_ai: Dict[str, Any]
    agent_execution_trace: List[Dict[str, str]]

class SimulationRequest(BaseModel):
    department: str
    intervention_category: str
    budget_increase_pct: float = 0.0
    preventive_maintenance_freq_boost: float = 0.0
    vendor_sla_hours_reduction: float = 0.0
    additional_staff: int = 0

class SimulationResponse(BaseModel):
    department: str
    intervention_summary: str
    projected_complaint_drop_pct: float
    current_monthly_complaints: int
    projected_monthly_complaints: int
    repeat_rate_change: Dict[str, float]
    cost_benefit_ratio: float
    confidence_interval: str
    assumptions: List[str]
