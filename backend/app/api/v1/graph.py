from fastapi import APIRouter
from app.services.graph_service import generate_relationship_graph

router = APIRouter(prefix="/graph", tags=["Relationship Graph"])

@router.get("/network")
def get_network_graph():
    return generate_relationship_graph()
