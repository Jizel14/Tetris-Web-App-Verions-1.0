@echo off
echo ========================================
echo   Starting ngrok Tunnel for Tetris
echo ========================================
echo.
echo Forwarding port 3000 to the internet...
echo.
echo Your public URL will appear below.
echo Keep this window open!
echo.
echo Press Ctrl+C to stop the tunnel.
echo ========================================
echo.

ngrok http 3000

pause




