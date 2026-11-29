# AegisGrievance AI: Root-Cause Intelligence & Repeat-Complaint Prevention

> **AI-Powered Grievance Management, 5-Whys Causal Discovery, Semantic Duplicate Detection & Predictive What-If Simulation Platform**

---

## 🌟 Executive Overview

Traditional grievance management systems primarily function as passive recording logs: tickets are registered, assigned to departments, and closed with short-term fixes. However, **superficial symptom remedies fail to address structural failure modes**, leading to high repeat complaint rates and recurring operational disruptions.

**AegisGrievance AI** transforms grievance management from reactive ticketing into **proactive problem prevention**. Powered by a **LangGraph-inspired Multi-Agent Architecture**, the platform performs:
- **Real-Time Semantic Duplicate Detection**: Identifies overlapping incident reports as the user types.
- **Root-Cause Intelligence Engine**: Discovers underlying failure modes using 5-Whys causal induction and empirical evidence signals.
- **Bayesian Repeat-Risk Estimation**: Forecasts the likelihood of grievance recurrence if treated with only quick fixes.
- **Explainable AI (XAI)**: Generates transparent feature attribution and evidence justification for grievance officers.
- **Relationship Knowledge Graph**: Visualizes interconnected graphs linking complaints, root causes, departments, and preventive actions.
- **What-If Simulation Sandbox**: Models hypothetical operational interventions (maintenance boost, SLA reduction, staffing) to forecast volume reduction and calculate cost-benefit ROI.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    User([Citizen / Student]) -->|Submits Grievance| Precheck[Real-Time Semantic Pre-Check]
    Precheck -->|Duplicate Warning / Auto-Category| Ingestion[FastAPI API Gateway]
    
    subgraph Multi-Agent Intelligence Engine
        Orchestrator[AI Orchestrator Agent] --> ClassAgent[Classification & Triage Agent]
        ClassAgent --> DupAgent[Duplicate Detection Agent]
        DupAgent --> InvestAgent[Investigation Agent]
        InvestAgent --> RCAgent[Root Cause Agent]
        RCAgent --> PredAgent[Prediction Agent]
        PredAgent --> RecAgent[Recommendation Agent]
        RecAgent --> XAIAgent[Explainability Agent]
        XAIAgent --> Report[Consolidated Intelligence Package]
    end
    
    Ingestion --> Orchestrator
    Report --> DB[(MongoDB / Zero-Dep Document Store)]
    
    DB --> Dashboard[Next.js Executive Dashboard]
    DB --> GraphView[Relationship Knowledge Graph]
    DB --> Simulator[What-If Simulation Sandbox]
    DB --> DeptPortal[Department Action & Resolution Verification]
```

---

## 🤖 The 8 Specialized AI Agents

1. **AI Orchestrator Agent**: Manages the end-to-end investigation lifecycle, sequences agent execution, and compiles the final intelligence payload.
2. **Classification Agent**: Performs NLP category categorization (Infrastructure, Technical, Administration, Finance, Healthcare, etc.), severity rating, and emotional frustration detection.
3. **Duplicate Detection Agent**: Employs TF-IDF semantic embeddings and cosine distance against historical ticket corpora to catch duplicate complaints.
4. **Investigation Agent**: Retrieves historical recurrence rates, location clustering, and previous failure modes.
5. **Root Cause Agent**: Conducts 5-Whys causal induction, distinguishes between **"Verified Causal Relationships"** and **"Observed Correlation Patterns"**, and computes confidence scores.
6. **Prediction Agent**: Computes repeat risk probability (0.0 to 1.0) and isolates causal failure modes.
7. **Recommendation Agent**: Formulates both emergency quick-fix actions and permanent systemic preventive policies.
8. **Explainability Agent (XAI)**: Synthesizes human-readable rationales justifying why decisions were reached.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python 3.10+**
- **Node.js 18+** and **npm**

### 1. Launch the Backend
```bash
# Navigate to backend directory
cd backend

# (Optional) Set up virtual environment
python -m venv venv
.\venv\Scripts\activate

# Install dependencies (fastapi, uvicorn, pydantic, scikit-learn, etc.)
pip install -r requirements.txt

# Run the FastAPI server with auto-reload (and auto-seeding)
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
*Backend Swagger Docs:* `http://localhost:8000/docs`  
*API Healthcheck:* `http://localhost:8000/api/health`

### 2. Launch the Frontend
```bash
# In a new terminal, navigate to frontend directory
cd frontend

# Run the development server
npm run dev
```
*Frontend Application:* `http://localhost:3000`

---

## 🎯 Key Application Views

### 1. Executive Overview & KPIs
- Live KPI cards: Total Grievances, Repeat Complaint Rate %, Critical Priority Cases, Mean Time to Resolution (MTTR).
- Domain Distribution charts and Department Accountability Matrix.
- Hotspot locations pin-pointing chronic infrastructure failure sites.

### 2. Lodge Grievance (with Live AI Pre-Check)
- As users type, real-time debounced semantic pre-checking alerts them if duplicate complaints exist at the specified location.
- Automatically predicts grievance category and urgency flags.

### 3. Grievance Explorer & Multi-Agent Intelligence Modal
- Comprehensive list of active complaints with multi-parameter filtering (Category, Status, Priority).
- Detailed Intelligence Inspector:
  - Causal Root Cause breakdown with confidence score and empirical evidence signals.
  - Repeat Risk meter with Bayesian probability.
  - Multi-agent step-by-step trace.
  - Department Action Plan committing form and Citizen Resolution Verification (with automatic reopening on dissatisfaction).

### 4. Relationship Knowledge Graph
- Interactive visual graph connecting Complaints ↔ Root Causes ↔ Departments ↔ Implemented Preventive Policies.

### 5. What-If Simulation Sandbox
- Monte Carlo operational simulator: test preventive maintenance frequency boosts, SLA reduction, and personnel allocation to project complaint volume reductions and cost-benefit ROI.

---

## 🔒 Security & Privacy
- Zero-dependency document store automatically falls back to local persistence if MongoDB is not running locally.
- JWT-based authentication and Role-Based Access Control (RBAC).
- Anonymous complaint submission with personal data redaction.
- Human-in-the-loop oversight on all departmental preventive commitments.
