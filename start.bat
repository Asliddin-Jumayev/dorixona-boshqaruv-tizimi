@echo off
echo Starting Pharmacy Management System...
start "Pharmacy Backend (FastAPI)" cmd /k "cd /d %~dp0backend && .venv\Scripts\python.exe run.py"
start "Pharmacy Frontend (React)" cmd /k "cd /d %~dp0frontend && npm start"
echo Backend: http://127.0.0.1:8000/docs
echo Frontend: http://localhost:3000
