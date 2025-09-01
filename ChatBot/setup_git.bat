@echo off
echo.
echo ==========================================
echo   CEAT ChatBot - GitHub Setup Helper
echo ==========================================
echo.

echo This script will help you upload your CEAT ChatBot to GitHub
echo.
echo PREREQUISITES CHECKLIST:
echo ========================
echo [?] Do you have a GitHub account? (github.com)
echo [?] Do you have Git installed? (git-scm.com)
echo [?] Have you created a repository on GitHub?
echo.
pause

echo.
echo STEP 1: Initialize Git Repository
echo =================================
git init
if errorlevel 1 (
    echo ERROR: Git not found or not installed
    echo Please install Git from: https://git-scm.com/
    pause
    exit /b 1
)

echo.
echo STEP 2: Add all files to staging
echo ================================
git add .

echo.
echo STEP 3: Create initial commit
echo =============================
git commit -m "Initial commit: CEAT Sri Lanka ChatBot with interactive features and real company data"

echo.
echo STEP 4: Set up remote repository
echo ================================
echo.
set GITHUB_USERNAME=VihaNdraco
set /p REPO_NAME="Enter repository name (or press Enter for 'ceat-srilanka-chatbot'): "

if "%REPO_NAME%"=="" set REPO_NAME=ceat-srilanka-chatbot

echo.
echo Adding remote repository for VihaNdraco...
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git

echo.
echo STEP 5: Push to GitHub
echo =====================
echo.
echo About to push to: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo.
echo You may be prompted for your GitHub credentials.
echo Note: Use a Personal Access Token instead of password if prompted.
echo.
pause

git branch -M main
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   UPLOAD TROUBLESHOOTING
    echo ========================================
    echo.
    echo If upload failed, possible solutions:
    echo 1. Check your GitHub username and repository name
    echo 2. Ensure the repository exists on GitHub
    echo 3. Use Personal Access Token for authentication
    echo 4. Check internet connection
    echo.
    echo Manual commands to try:
    echo git remote -v
    echo git push -u origin main
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   SUCCESS! ✅
echo ========================================
echo.
echo Your CEAT ChatBot has been uploaded to GitHub!
echo.
echo 🔗 Repository URL: https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo 🌐 GitHub Pages: https://%GITHUB_USERNAME%.github.io/%REPO_NAME%
echo.
echo NEXT STEPS:
echo ===========
echo 1. Go to your GitHub repository
echo 2. Enable GitHub Pages in Settings > Pages
echo 3. Choose 'main' branch and '/' (root) folder
echo 4. Wait 5-10 minutes for deployment
echo 5. Your chatbot will be live at the GitHub Pages URL above
echo.
echo 📖 For detailed instructions, see: GITHUB_SETUP.md
echo.
pause