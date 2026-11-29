from typing import Dict, Any, List, Optional
from pydantic import BaseModel, Field

class AgentState(BaseModel):
    complaint_id: str
    title: str
    description: str
    location: str
    category: Optional[str] = None
    priority: Optional[str] = None
    sentiment: Dict[str, Any] = Field(default_factory=dict)
    classification: Dict[str, Any] = Field(default_factory=dict)
    duplicates: List[Dict[str, Any]] = Field(default_factory=list)
    investigation_summary: Dict[str, Any] = Field(default_factory=dict)
    root_cause: Dict[str, Any] = Field(default_factory=dict)
    repeat_prediction: Dict[str, Any] = Field(default_factory=dict)
    recommendations: List[Dict[str, Any]] = Field(default_factory=list)
    explainability: Dict[str, Any] = Field(default_factory=dict)
    execution_trace: List[Dict[str, str]] = Field(default_factory=list)
