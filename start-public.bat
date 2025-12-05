@echo off
echo ========================================
echo   Tetris Web - Public Access Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if ngrok is installed
where ngrok >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ngrok is not installed.
    echo.
    echo Installing ngrok via npm...
    npm install -g ngrok
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo Failed to install ngrok automatically.
        echo.
        echo Please install ngrok manually:
        echo 1. Download from: https://ngrok.com/download
        echo 2. Extract ngrok.exe to a folder in your PATH
        echo 3. Or install via Chocolatey: choco install ngrok
        echo.
        pause
        exit /b 1
    )
)

echo.
echo Starting Next.js development server...
start "Tetris Dev Server" cmd /k "cd /d %~dp0 && npm run dev"

echo Waiting for server to start...
timeout /t 5 /nobreak >nul

echo.
echo Starting ngrok tunnel...
echo.
echo ========================================
echo   Your public URL will appear below:
echo ========================================
echo.
echo Keep this window open to maintain the tunnel.
echo Press Ctrl+C to stop.
echo.

ngrok http 3000

pause

