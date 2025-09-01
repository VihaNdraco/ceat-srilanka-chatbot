@echo off
cls
echo.
echo ==========================================
echo   CEAT Sri Lanka ChatBot - Access Links
echo ==========================================
echo.

REM Get local IP address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr "IPv4"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set LOCAL_IP=%%b
        goto :found_ip
    )
)
:found_ip

echo 🎯 READY-TO-USE ACCESS LINKS:
echo ==============================
echo.
echo 1. 📂 DIRECT FILE ACCESS (Works Now):
echo    file:///%~dp0index.html
echo.
echo 2. 🚀 QUICK BROWSER LAUNCH:
echo    👆 Double-click: start_chatbot.bat
echo.
echo 3. 🌐 NETWORK SHARING POTENTIAL:
echo    If you start a server, others can access via:
echo    📱 http://%LOCAL_IP%:8000 (Python server)
echo    📱 http://%LOCAL_IP%:3000 (Node.js server)
echo    📱 http://%LOCAL_IP%:8080 (PowerShell server)
echo.
echo 📋 STEP-BY-STEP TO GET SHAREABLE LINK:
echo =====================================
echo.
echo Step 1: Choose a server method
echo Step 2: Open Command Prompt HERE
echo Step 3: Run one of these commands:
echo.
echo    For Python:     python server.py
echo    For Node.js:    node server.js
echo    For PowerShell: powershell_server.ps1
echo.
echo Step 4: Use the "Share URL" shown by the server
echo Step 5: Share that URL with others on your WiFi network
echo.
echo 🔗 CURRENT DIRECT LINK (Copy this):
echo ===================================
echo file:///%~dp0index.html
echo.
echo 📖 See QUICK_ACCESS.md for complete instructions
echo.

REM Try to automatically open the chatbot
echo ⚡ Launching CEAT ChatBot now...
start "" "%~dp0index.html"

echo.
echo ✅ ChatBot should be opening in your browser!
echo.
pause