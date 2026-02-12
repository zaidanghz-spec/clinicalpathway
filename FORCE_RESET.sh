#!/bin/bash

echo "🔥 FORCE RESET - Tailwind v3 Clean Install"
echo "=========================================="

# 1. Kill all Node processes
echo "⏹️  Stopping all Node processes..."
pkill -f node || true
pkill -f vite || true

# 2. Remove ALL caches and builds
echo "🗑️  Removing all caches..."
rm -rf node_modules
rm -rf package-lock.json
rm -rf .vite
rm -rf dist
rm -rf .cache
rm -rf .npm
rm -rf ~/.npm/_cacache

# 3. Clear npm cache completely
echo "🧹 Clearing npm cache..."
npm cache clean --force
npm cache verify

# 4. Fresh install
echo "📦 Installing packages..."
npm install

# 5. Verify Tailwind installation
echo "✅ Verifying Tailwind CSS..."
npm list tailwindcss

echo ""
echo "✨ Reset complete! Now run: npm run dev"
