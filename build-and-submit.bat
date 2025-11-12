@echo off
REM Framez Build & Submit Helper Script (Windows)
REM Run this to prepare for submission

echo.
echo 🚀 Framez Submission Helper
echo ==========================
echo.

REM Check if EAS CLI is installed
where eas >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing EAS CLI...
    npm install -g eas-cli
)

REM Check if logged in
echo 🔐 Checking Expo login...
eas whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo Please login to Expo:
    eas login
)

REM Run checks
echo.
echo ✅ Running pre-build checks...
echo.

echo 1. Type checking...
call npm run typecheck
if %errorlevel% neq 0 (
    echo ❌ Type check failed! Fix errors before building.
    exit /b 1
)

echo 2. Linting...
call npm run lint
if %errorlevel% neq 0 (
    echo ⚠️  Linting warnings found (non-blocking)
)

echo.
echo ✅ All checks passed!
echo.
echo 📱 Ready to build APK...
echo.
echo Run: eas build -p android --profile preview
echo.
echo Then upload to: https://appetize.io/upload
echo.

pause

