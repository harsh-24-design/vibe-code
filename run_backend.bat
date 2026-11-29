@echo off
echo Starting AegisGrievance AI Backend (FastAPI + Multi-Agent Engine)...
cd /d "%~dp0backend"
set PYTHONPATH=%cd%
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
pause
