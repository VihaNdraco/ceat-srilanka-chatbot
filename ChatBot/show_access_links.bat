@echo off
echo.
echo ==========================================
echo   CEAT Sri Lanka ChatBot - Access Links
echo ==========================================
echo.

REM Get the current directory
set CURRENT_DIR=%~dp0

REM Get local IP address
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr "IPv4"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set LOCAL_IP=%%b
        goto :found_ip
    )
)
:found_ip

echo 📍 Current Location: %CURRENT_DIR%
echo 🌐 Local IP Address: %LOCAL_IP%
echo.
echo 🔗 DIRECT ACCESS METHODS:
echo ========================
echo.
echo 1. File Access (Local Only):
echo    file:///%CURRENT_DIR:\=/%index.html
echo.
echo 2. Quick Launch:
echo    👆 Double-click: start_chatbot.bat
echo.
echo 🌐 SERVER-BASED ACCESS (Shareable):
echo ===================================
echo.
echo 3. Python Server (Port 8000):
echo    📝 Command: python server.py
echo    🔗 Local:   http://localhost:8000
echo    📱 Share:   http://%LOCAL_IP%:8000
echo.
echo 4. Node.js Server (Port 3000):
echo    📝 Command: node server.js  
echo    🔗 Local:   http://localhost:3000
echo    📱 Share:   http://%LOCAL_IP%:3000
echo.
echo 📱 MOBILE ACCESS:
echo ================
echo Connect your mobile to the same WiFi network and use:
echo • http://%LOCAL_IP%:8000 (if using Python server)
echo • http://%LOCAL_IP%:3000 (if using Node.js server)
echo.
echo 📋 WHAT TO DO NEXT:
echo ==================
echo 1. Choose one of the server methods above
echo 2. Open Command Prompt in this folder
echo 3. Run the server command
echo 4. Access via the provided URL
echo 5. Share the "Share URL" with others on your network
echo.
echo 📖 For detailed instructions, see: ACCESS_GUIDE.md
echo.
pause