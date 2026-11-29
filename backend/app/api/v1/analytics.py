from fastapi import APIRouter
from app.services.analytics_service import compute_dashboard_analytics

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/overview")
def get_overview_analytics():
    return compute_dashboard_analytics()
