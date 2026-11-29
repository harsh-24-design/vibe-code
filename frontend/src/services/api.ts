import { 
  Complaint, 
  IntelligenceReport, 
  AnalyticsOverview, 
  SimulationResult, 
  GraphData 
} from "../types";

const API_BASE = "http://localhost:8000/api/v1";

export async function fetchAnalytics(): Promise<AnalyticsOverview> {
  const res = await fetch(`${API_BASE}/analytics/overview`);
  if (!res.ok) throw new Error("Failed to load analytics");
  return res.json();
}

export async function fetchComplaints(params?: { category?: string; status?: string; search?: string }): Promise<Complaint[]> {
  const query = new URLSearchParams();
  if (params?.category && params.category !== "All") query.append("category", params.category);
  if (params?.status && params.status !== "All") query.append("status", params.status);
  if (params?.search) query.append("search", params.search);
  
  const res = await fetch(`${API_BASE}/complaints/?${query.toString()}`);
  if (!res.ok) throw new Error("Failed to load complaints");
  return res.json();
}

export async function fetchComplaintDetails(id: string): Promise<{ complaint: Complaint; intelligence: IntelligenceReport | null }> {
  const res = await fetch(`${API_BASE}/complaints/${id}`);
  if (!res.ok) throw new Error("Failed to load complaint details");
  return res.json();
}

export async function createComplaint(data: {
  title: string;
  description: string;
  category?: string;
  location?: string;
  is_anonymous?: boolean;
}): Promise<{ complaint_id: string; message: string }> {
  const res = await fetch(`${API_BASE}/complaints/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit complaint");
  return res.json();
}

export async function preCheckComplaint(data: { title: string; description: string }): Promise<any> {
  const res = await fetch(`${API_BASE}/intelligence/pre-check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function updateComplaintStatus(id: string, status: string): Promise<any> {
  const res = await fetch(`${API_BASE}/complaints/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}

export async function submitActionPlan(id: string, data: { action_taken: string; preventive_measure: string; mark_resolved: boolean }): Promise<any> {
  const res = await fetch(`${API_BASE}/complaints/${id}/action-plan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to record action plan");
  return res.json();
}

export async function verifyResolution(id: string, data: { is_satisfactory: boolean; feedback_notes: string; rating: number }): Promise<any> {
  const res = await fetch(`${API_BASE}/complaints/${id}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit verification");
  return res.json();
}

export async function runSimulation(data: {
  department: string;
  intervention_category: string;
  budget_increase_pct: number;
  preventive_maintenance_freq_boost: number;
  vendor_sla_hours_reduction: number;
  additional_staff: number;
}): Promise<SimulationResult> {
  const res = await fetch(`${API_BASE}/simulation/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to execute simulation");
  return res.json();
}

export async function fetchRelationshipGraph(): Promise<GraphData> {
  const res = await fetch(`${API_BASE}/graph/network`);
  if (!res.ok) throw new Error("Failed to load network graph");
  return res.json();
}
