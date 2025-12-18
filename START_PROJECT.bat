@echo off
echo ====================================
echo Basketball Stats Project Launcher
echo ====================================
echo.

REM Check if Node.js is installed
where npm >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from: https://nodejs.org/
    echo Then run this script again.
    pause
    exit /b 1
)

echo [1/5] Checking if dependencies are installed...
echo.

cd server
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
    echo.
)

cd ..\NBA
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
    echo.
)

cd ..

echo.
echo [2/5] Installing dependencies (if needed)... Done!
echo.
echo [3/5] Starting backend server...
echo Opening backend in new window...
start "Basketball Stats - Backend Server" cmd /k "cd server && npm start"

timeout /t 3 /nobreak >nul

echo [4/5] Starting frontend server...
echo Opening frontend in new window...
start "Basketball Stats - Frontend Server" cmd /k "cd NBA && npm run dev"

echo.
echo ====================================
echo Project is starting!
echo ====================================
echo.
echo Backend Server: http://localhost:8082
echo Frontend App: http://localhost:5173
echo.
echo Admin Login:
echo   Email: admin@gmail.com
echo   Password: 12345
echo.
echo Keep these windows open to run the project.
echo Close this window when done.
echo.
pause

