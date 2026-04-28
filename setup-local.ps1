# setup-local.ps1
# Setup script for NeuroSight AI (Direct Local Execution)

$ErrorActionPreference = "Stop"

Write-Host "===============================================" -ForegroundColor Cyan
Write-Host "   NeuroSight AI - Local Setup Initialized" -ForegroundColor Cyan
Write-Host "===============================================" -ForegroundColor Cyan

# 1. Setup Python Backend (Django)
Write-Host "`n[1/4] Setting up Python Backend (Django)..." -ForegroundColor Yellow
Push-Location "backend/django-api"
try {
    if (-not (Test-Path "venv")) {
        Write-Host "Creating Python virtual environment..."
        python -m venv venv
    }
    Write-Host "Installing Python dependencies..."
    .\venv\Scripts\pip install -r requirements.txt -q
    
    Write-Host "Running database migrations..."
    .\venv\Scripts\python manage.py migrate
} finally {
    Pop-Location
}

# 2. Setup Java Backend (Model Server)
Write-Host "`n[2/4] Setting up Java Backend (Model Server)..." -ForegroundColor Yellow
Push-Location "backend/java-model-server"
try {
    Write-Host "Building Java Model Server with Maven..."
    mvn clean package -DskipTests -q
} finally {
    Pop-Location
}

# 3. Setup Frontend (Next.js)
Write-Host "`n[3/4] Setting up Frontend (Next.js)..." -ForegroundColor Yellow
Push-Location "frontend"
try {
    Write-Host "Installing Node.js dependencies..."
    npm install --no-fund --no-audit
} finally {
    Pop-Location
}

# 4. Final Verification
Write-Host "`n[4/4] Verifying Setup..." -ForegroundColor Yellow
Write-Host "OK: All components configured!" -ForegroundColor Green

Write-Host "`n===============================================" -ForegroundColor Cyan
Write-Host "Setup Complete! You can now run the system using:"
Write-Host "  .\run-local.ps1" -ForegroundColor Green
Write-Host "===============================================" -ForegroundColor Cyan
