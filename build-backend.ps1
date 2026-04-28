#!/usr/bin/env pwsh
<#
.SYNOPSIS
Build the Java Model Server backend.
#>

Push-Location "backend/java-model-server"
try {
    Write-Host "Building Brain Tumor Model Server..."
    mvn clean package -DskipTests -q
    if ($LASTEXITCODE -eq 0) {
        Write-Host "[OK] Build successful!" -ForegroundColor Green
        Write-Host ""
        Write-Host "To start the server, run:"
        Write-Host "  java -jar target/model-server-1.0.0.jar"
        exit 0
    } else {
        Write-Host "[FAILED] Build failed!" -ForegroundColor Red
        exit 1
    }
} finally {
    Pop-Location
}
