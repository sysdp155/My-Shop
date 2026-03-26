@echo off
cls
echo.
echo ========================================
echo   Starting Furniture Store Application
echo ========================================
echo.

echo [Step 1/3] Starting Backend Server...
echo.
start "Backend Server - DO NOT CLOSE" cmd /k "cd Backend && npm run dev"

echo Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul

echo.
echo [Step 2/3] Checking if backend is ready...
:CHECK_BACKEND
powershell -Command "$response = try { Invoke-WebRequest -Uri 'http://localhost:5000/api/health' -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop; 'OK' } catch { 'FAIL' }; Write-Host $response" > temp_check.txt
set /p RESULT=<temp_check.txt
del temp_check.txt

if "%RESULT%"=="OK" (
    echo Backend is ready!
    goto START_FRONTEND
) else (
    echo Still waiting for backend...
    timeout /t 2 /nobreak >nul
    goto CHECK_BACKEND
)

:START_FRONTEND
echo.
echo [Step 3/3] Starting Frontend Server...
echo.
start "Frontend Server - DO NOT CLOSE" cmd /k "cd Frontend && npm run dev"

echo.
echo ========================================
echo   Application Started Successfully!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Two windows should be open:
echo   1. Backend Server
echo   2. Frontend Server
echo.
echo Close those windows to stop the servers.
echo.
echo You can close THIS window now.
echo.
pause
