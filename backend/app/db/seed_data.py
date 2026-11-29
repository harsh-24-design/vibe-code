from datetime import datetime, timedelta, timezone
from app.core.security import get_password_hash
from app.db.database import get_collection
from app.agents.orchestrator import orchestrator

def seed_database_if_empty():
    users_col = get_collection("users")
    complaints_col = get_collection("complaints")
    
    if users_col.count_documents() > 0 and complaints_col.count_documents() > 0:
        return

    print("[SEED] Seeding demo users and historical complaint intelligence...")
    
    # 1. Seed Users
    default_pw_hash = get_password_hash("password123")
    demo_users = [
        {
            "user_id": "usr_student_1",
            "name": "Aarav Sharma",
            "email": "student@example.com",
            "password_hash": default_pw_hash,
            "role": "citizen_student",
            "department_id": "Computer Science",
            "created_at": (datetime.now(timezone.utc) - timedelta(days=45)).isoformat()
        },
        {
            "user_id": "usr_officer_1",
            "name": "Dr. Sunita Verma",
            "email": "officer@example.com",
            "password_hash": default_pw_hash,
            "role": "grievance_officer",
            "department_id": "Estate & Civil Works",
            "created_at": (datetime.now(timezone.utc) - timedelta(days=90)).isoformat()
        },
        {
            "user_id": "usr_depthead_1",
            "name": "Prof. Rajesh Kulkarni",
            "email": "depthead@example.com",
            "password_hash": default_pw_hash,
            "role": "department_head",
            "department_id": "IT & Systems Infrastructure",
            "created_at": (datetime.now(timezone.utc) - timedelta(days=120)).isoformat()
        },
        {
            "user_id": "usr_admin_1",
            "name": "Chief Administrator",
            "email": "admin@example.com",
            "password_hash": default_pw_hash,
            "role": "super_admin",
            "department_id": "Central Administration",
            "created_at": (datetime.now(timezone.utc) - timedelta(days=150)).isoformat()
        }
    ]
    for u in demo_users:
        users_col.update_one({"email": u["email"]}, {"$set": u}, upsert=True)

    # 2. Seed Realistic Complaints across various domains and repeat risk profiles
    now = datetime.now(timezone.utc)
    raw_complaints = [
        {
            "complaint_id": "CMP-2026-1001",
            "user_id": "usr_student_1",
            "title": "Severe water leakage and wall flooding in Hostel 3 2nd floor washroom",
            "description": "For the third time this month, water is leaking continuously from the ceiling pipe joint in washroom B, 2nd floor, Hostel 3. The floor is flooded and creating extreme slipping hazards.",
            "category": "Infrastructure",
            "location": "Hostel 3, 2nd Floor, Wing B",
            "status": "Under Investigation",
            "created_at": (now - timedelta(days=4, hours=3)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1002",
            "user_id": "usr_student_1",
            "title": "Washroom ceiling pipe dripping and dirty water on floor in Hostel 3",
            "description": "Continuous dripping from concealed pipeline above stall 3. Water smells foul and maintenance only put a bucket underneath two days ago.",
            "category": "Infrastructure",
            "location": "Hostel 3, 2nd Floor, Wing B",
            "status": "Submitted",
            "created_at": (now - timedelta(days=1, hours=6)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1003",
            "user_id": "usr_student_1",
            "title": "Frequent Wi-Fi disconnections and 0 Mbps speed in Central Library Reading Hall",
            "description": "Wi-Fi AP keeps disconnecting every 5 minutes during study hours. More than 80 students unable to access research papers and online coursework. Repeatedly reported to helpdesk.",
            "category": "Technical Issues",
            "location": "Central Library, 1st Floor Reading Hall",
            "status": "In Progress",
            "created_at": (now - timedelta(days=6, hours=10)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1004",
            "user_id": "usr_student_1",
            "title": "Library Wi-Fi portal disconnects and packet loss is intolerable",
            "description": "Constant packet loss and portal captive login looping in library hall. Signal shows full bars but DHCP fails to assign IP address.",
            "category": "Technical Issues",
            "location": "Central Library, 1st Floor Reading Hall",
            "status": "Submitted",
            "created_at": (now - timedelta(hours=14)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1005",
            "user_id": "usr_student_1",
            "title": "Double debit for semester exam fee and no receipt generated",
            "description": "Amount INR 4,500 was deducted twice from my bank account via payment gateway during registration. Portal still shows fee status as UNPAID. Very urgent.",
            "category": "Financial Issues",
            "location": "Finance Portal / Online Gateway",
            "status": "Action Plan Approved",
            "created_at": (now - timedelta(days=8)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1006",
            "user_id": "usr_student_1",
            "title": "AC chiller unit failure and suffocating heat in Main Auditorium",
            "description": "Auditorium AC tripping immediately upon compressor engagement during scheduled guest lecture series. Ambient temperature inside hall reached 38°C.",
            "category": "Infrastructure",
            "location": "Main Auditorium Complex",
            "status": "Resolved",
            "created_at": (now - timedelta(days=12)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1007",
            "user_id": "usr_student_1",
            "title": "Urgent: Electric spark and burning odor from sub-panel in Physics Lab 204",
            "description": "Visible electrical sparks and persistent burning smell coming from the wall mounted distribution board whenever spectrometer sets are powered.",
            "category": "Infrastructure",
            "location": "Science Block, Physics Lab 204",
            "status": "Under Investigation",
            "created_at": (now - timedelta(days=2, hours=1)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1008",
            "user_id": "usr_student_1",
            "title": "Delay of over 3 weeks in issuing Provisional Degree Certificate",
            "description": "Applied for provisional degree certificate 24 days ago with all clearances submitted. Office staff claims physical signature file is held between two department desks.",
            "category": "Administration",
            "location": "Administrative Block, Window 4",
            "status": "Reopened",
            "created_at": (now - timedelta(days=15)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1009",
            "user_id": "usr_student_1",
            "title": "Drinking water in Mess 2 has foul taste and multiple students falling ill",
            "description": "Water cooler outlet in Mess Dining Hall 2 dispensing turbid water with chemical chlorine odor. 6 hostel residents reported gastroenteritis symptoms over the weekend.",
            "category": "Healthcare Services",
            "location": "Dining Hall 2, East Quad",
            "status": "Action Plan Approved",
            "created_at": (now - timedelta(days=5)).isoformat()
        },
        {
            "complaint_id": "CMP-2026-1010",
            "user_id": "usr_student_1",
            "title": "Elevator in Academic Block C jerky and stuck between floors 3 and 4",
            "description": "The passenger lift made loud grinding noise and halted between floors with 4 occupants inside yesterday afternoon. Safety emergency button took 12 minutes to respond.",
            "category": "Infrastructure",
            "location": "Academic Block C, Core Elevator 1",
            "status": "Verified & Closed",
            "created_at": (now - timedelta(days=20)).isoformat()
        }
    ]

    for c in raw_complaints:
        complaints_col.update_one({"complaint_id": c["complaint_id"]}, {"$set": c}, upsert=True)
        # Run through the multi-agent orchestrator to calculate root cause, repeat risk, and recommendations!
        try:
            orchestrator.process_complaint(c)
        except Exception as e:
            print(f"[SEED ERROR] Error processing {c['complaint_id']}: {e}")

    print(f"[SEED] Successfully seeded {len(raw_complaints)} complaints and generated Multi-Agent intelligence records!")
