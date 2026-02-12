#!/bin/bash
# Simple script to copy all components

echo "🔄 Starting copy process..."

# Create directories
mkdir -p src/components/Auth
mkdir -p src/components/pathways
mkdir -p src/components/figma

# Copy Auth components
cp components/Auth/EnhancedLoginPage.tsx src/components/Auth/
cp components/Auth/LoginPage.tsx src/components/Auth/

# Copy main components
cp components/Hero.tsx src/components/
cp components/Features.tsx src/components/
cp components/PathwaySection.tsx src/components/
cp components/PathwaySelector.tsx src/components/
cp components/CTASection.tsx src/components/

# Copy other components
cp components/AnamnesisForm.tsx src/components/
cp components/ClinicalDecisionSupport.tsx src/components/
cp components/ClinicalPathways.tsx src/components/
cp components/EmergencySelector.tsx src/components/
cp components/OrganSystemSelector.tsx src/components/
cp components/PathwayFlowchart.tsx src/components/

# Copy folders
cp -r components/pathways src/components/
cp -r components/figma src/components/ 2>/dev/null || echo "⏭️  Figma folder not found"

echo "✅ All components copied successfully!"
