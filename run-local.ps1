# run-local.ps1
# Startup script for NeuroSight AI (Direct Local Execution)

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   NeuroSight AI - Starting Services" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan

# 1. Start Java Model Server
Write-Host "Starting Java Model Server (Port 8080)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend/java-model-server; java -jar target/model-server-1.0.0.jar" -WindowStyle Normal

# 2. Start Django API
Write-Host "Starting Django API (Port 8000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend/django-api; .\venv\Scripts\python manage.py runserver" -WindowStyle Normal

# 3. Start Next.js Frontend
Write-Host "Starting Next.js Frontend (Port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev" -WindowStyle Normal

Write-Host "`nOK: All services launched in separate windows!" -ForegroundColor Green
Write-Host "Wait a few seconds for services to initialize, then visit:"
Write-Host "  http://localhost:3000" -ForegroundColor Cyan
Write-Host "`nTo stop: Close the separate PowerShell windows." -ForegroundColor Gray
Write-Host "===============================================" -ForegroundColor Cyan
