from fastapi import APIRouter
from app.models.schemas import SimulationRequest, SimulationResponse
from app.services.simulation_service import run_what_if_simulation

router = APIRouter(prefix="/simulation", tags=["Simulation"])

@router.post("/run", response_model=SimulationResponse)
def execute_simulation(req: SimulationRequest):
    result = run_what_if_simulation(
        department=req.department,
        intervention_category=req.intervention_category,
        budget_increase_pct=req.budget_increase_pct,
        preventive_maintenance_freq_boost=req.preventive_maintenance_freq_boost,
        vendor_sla_hours_reduction=req.vendor_sla_hours_reduction,
        additional_staff=req.additional_staff
    )
    return SimulationResponse(**result)
