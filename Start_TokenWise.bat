
@echo off
title TokenWise AI Launcher

echo ====================================
echo          TOKENWISE AI
echo ====================================

cd /d "%~dp0"

echo Starting Backend...
start "TokenWise Backend" cmd /k "cd /d "%~dp0backend" && ..\.venv\Scripts\activate.bat && python -m uvicorn main:app --reload --port 8000"

timeout /t 5 /nobreak >nul

echo Starting Frontend...
start "TokenWise Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

timeout /t 5 /nobreak >nul

echo Opening TokenWise AI...
start http://localhost:5173

exit
