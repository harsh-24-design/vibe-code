from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

# 1. Healthcheck
res = client.get('/api/health')
assert res.status_code == 200, f'Health failed: {res.text}'
print('✓ Healthcheck:', res.json())

# 2. Analytics Overview
res = client.get('/api/v1/analytics/overview')
assert res.status_code == 200
data = res.json()
print(f"✓ Analytics: Total={data['total_complaints']}, RepeatRate={data['repeat_complaint_rate_pct']}%, Hotspots={len(data['recent_hotspots'])}")

# 3. List Complaints
res = client.get('/api/v1/complaints/')
assert res.status_code == 200
complaints = res.json()
print(f"✓ Complaints: Retrieved {len(complaints)} items")

# 4. Intelligence Pre-Check (Testing real-time duplicate & category detection)
precheck_payload = {
    'title': 'Wi-Fi AP repeatedly disconnecting in reading hall',
    'description': 'Students cannot access internet and packet loss is high.'
}
res = client.post('/api/v1/intelligence/pre-check', json=precheck_payload)
assert res.status_code == 200
p_data = res.json()
print(f"✓ AI Pre-Check: PredictedCategory={p_data['predicted_category']}, Duplicates={len(p_data['duplicates'])}")

# 5. What-If Simulation
sim_payload = {
    'department': 'Estate & Civil Works',
    'intervention_category': 'Preventive Maintenance Overhaul',
    'budget_increase_pct': 15.0,
    'preventive_maintenance_freq_boost': 40.0,
    'vendor_sla_hours_reduction': 12.0,
    'additional_staff': 2
}
res = client.post('/api/v1/simulation/run', json=sim_payload)
assert res.status_code == 200
sim_data = res.json()
print(f"✓ What-If Simulation: DropPct={sim_data['projected_complaint_drop_pct']}%, ROI={sim_data['cost_benefit_ratio']}x")

# 6. Relationship Graph
res = client.get('/api/v1/graph/network')
assert res.status_code == 200
g_data = res.json()
print(f"✓ Knowledge Graph: Nodes={len(g_data['nodes'])}, Links={len(g_data['links'])}")

# 7. Submit New Complaint & Validate Orchestrator
new_c = {
    'title': 'Continuous water leakage from ceiling pipe in Library 3rd floor',
    'description': 'Water leaking onto study desks, creating dampness and hazard.',
    'location': 'Central Library, 3rd Floor',
    'category': 'Infrastructure'
}
res = client.post('/api/v1/complaints/', json=new_c)
assert res.status_code == 200
c_res = res.json()
print(f"✓ New Complaint Submission: ID={c_res['complaint_id']}, RootCause={c_res['intelligence_summary']['root_cause_title']}")

print('ALL FULL-STACK MVP BACKEND SUITES PASSED FLAWLESSLY!')
