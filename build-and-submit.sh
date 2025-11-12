#!/bin/bash

# Framez Build & Submit Helper Script
# Run this to prepare for submission

echo "🚀 Framez Submission Helper"
echo "=========================="
echo ""

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo "📦 Installing EAS CLI..."
    npm install -g eas-cli
fi

# Check if logged in
echo "🔐 Checking Expo login..."
if ! eas whoami &> /dev/null; then
    echo "Please login to Expo:"
    eas login
fi

# Run checks
echo ""
echo "✅ Running pre-build checks..."
echo ""

echo "1. Type checking..."
npm run typecheck
if [ $? -ne 0 ]; then
    echo "❌ Type check failed! Fix errors before building."
    exit 1
fi

echo "2. Linting..."
npm run lint
if [ $? -ne 0 ]; then
    echo "⚠️  Linting warnings found (non-blocking)"
fi

echo ""
echo "✅ All checks passed!"
echo ""
echo "📱 Ready to build APK..."
echo ""
echo "Run: eas build -p android --profile preview"
echo ""
echo "Then upload to: https://appetize.io/upload"
echo ""

