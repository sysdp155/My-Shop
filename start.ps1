Write-Host ""
Write-Host "========================================"
Write-Host "  Starting Furniture Store Application"
Write-Host "========================================"
Write-Host ""

# Start Backend
Write-Host "[1/3] Starting Backend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd Backend; npm run dev" -WindowStyle Normal

# Wait for Backend to be ready
Write-Host "[2/3] Waiting for backend to be ready..." -ForegroundColor Yellow
$maxAttempts = 60
$attempt = 0
$backendReady = $false

while ($attempt -lt $maxAttempts -and -not $backendReady) {
    Start-Sleep -Seconds 2
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing -TimeoutSec 2 -ErrorAction SilentlyContinue
        if ($response.StatusCode -eq 200) {
            $backendReady = $true
            Write-Host "Backend is ready!" -ForegroundColor Green
        }
    }
    catch {
        $attempt++
        Write-Host "Still waiting for backend... (attempt $attempt/$maxAttempts)" -ForegroundColor Gray
    }
}

if (-not $backendReady) {
    Write-Host "ERROR: Backend failed to start!" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Start Frontend
Write-Host "[3/3] Starting Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd Frontend; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "========================================"
Write-Host "  Application Started Successfully!"
Write-Host "========================================"
Write-Host ""
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Close the PowerShell windows to stop the servers."
Write-Host ""
Read-Host "Press Enter to exit this window"
