# Clinical Pathway Indonesia - Setup /src Structure (PowerShell)
# This script copies all components to /src and fixes import paths

Write-Host "🏥 Clinical Pathway Indonesia - Setup Script" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Create directory structure
Write-Host "📁 Creating directory structure..." -ForegroundColor Blue
$directories = @(
    "src\components\Auth",
    "src\components\pathways\digestive",
    "src\components\ui",
    "src\components\figma",
    "src\contexts",
    "src\lib",
    "src\utils",
    "src\styles",
    "public"
)

foreach ($dir in $directories) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}

Write-Host "✓ Directories created" -ForegroundColor Green
Write-Host ""

# Step 2: Copy component files
Write-Host "📦 Copying component files..." -ForegroundColor Blue

if (Test-Path "components") {
    Copy-Item -Path "components\*" -Destination "src\components\" -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "✓ Components copied" -ForegroundColor Green
} else {
    Write-Host "⚠  /components directory not found - skipping" -ForegroundColor Yellow
}

# Step 3: Copy styles
Write-Host "🎨 Copying styles..." -ForegroundColor Blue
if (Test-Path "styles\globals.css") {
    Copy-Item -Path "styles\globals.css" -Destination "src\styles\globals.css" -Force
    Write-Host "✓ Styles copied" -ForegroundColor Green
} else {
    Write-Host "⚠  /styles/globals.css not found - will use existing in /src" -ForegroundColor Yellow
}

# Step 4: Copy public assets
Write-Host "🖼️  Copying public assets..." -ForegroundColor Blue
if (Test-Path "public\favicon.svg") {
    Copy-Item -Path "public\favicon.svg" -Destination "public\favicon.svg" -Force -ErrorAction SilentlyContinue
}
if (Test-Path "public\favicon.ico") {
    Copy-Item -Path "public\favicon.ico" -Destination "public\favicon.ico" -Force -ErrorAction SilentlyContinue
}
Write-Host "✓ Public assets ready" -ForegroundColor Green

# Step 5: Fix import paths in components
Write-Host ""
Write-Host "🔧 Fixing import paths..." -ForegroundColor Blue

function Fix-Imports {
    param($file)
    
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Fix context imports
        $content = $content -replace 'from "../contexts/AuthContext"', 'from "../../contexts/AuthContext"'
        $content = $content -replace 'from "\.\.\/contexts\/AuthContext"', 'from "../../contexts/AuthContext"'
        
        # Fix utils imports
        $content = $content -replace 'from "../utils/', 'from "../../utils/'
        $content = $content -replace 'from "\.\.\/utils\/', 'from "../../utils/'
        
        # Fix lib imports
        $content = $content -replace 'from "../lib/utils"', 'from "../../lib/utils"'
        $content = $content -replace 'from "\.\.\/lib\/utils"', 'from "../../lib/utils"'
        
        Set-Content -Path $file -Value $content
        Write-Host "  ✓ Fixed: $file" -ForegroundColor Green
    }
}

# Fix imports in all component files
Get-ChildItem -Path "src\components" -Filter "*.tsx" -Recurse | ForEach-Object {
    Fix-Imports $_.FullName
}

Write-Host "✓ Import paths fixed" -ForegroundColor Green
Write-Host ""

# Step 6: Update src/main.tsx
Write-Host "📝 Updating src/main.tsx..." -ForegroundColor Blue
$mainTsxContent = @"
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
"@
Set-Content -Path "src\main.tsx" -Value $mainTsxContent
Write-Host "✓ main.tsx updated" -ForegroundColor Green
Write-Host ""

# Step 7: Verify critical files
Write-Host "🔍 Verifying critical files..." -ForegroundColor Blue

$criticalFiles = @(
    "src\App.tsx",
    "src\main.tsx",
    "src\contexts\AuthContext.tsx",
    "src\lib\utils.ts",
    "src\utils\seedDemoAccounts.ts",
    "src\styles\globals.css",
    "index.html",
    "package.json",
    "vite.config.ts",
    "tsconfig.json"
)

$missingFiles = 0
foreach ($file in $criticalFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "  ✗ $file (missing)" -ForegroundColor Yellow
        $missingFiles++
    }
}

Write-Host ""

# Step 8: Count files
$componentCount = (Get-ChildItem -Path "src\components" -Filter "*.tsx" -Recurse -ErrorAction SilentlyContinue | Measure-Object).Count
$pathwayCount = (Get-ChildItem -Path "src\components\pathways" -Filter "*.tsx" -Recurse -ErrorAction SilentlyContinue | Measure-Object).Count
$uiCount = (Get-ChildItem -Path "src\components\ui" -Filter "*.tsx" -Recurse -ErrorAction SilentlyContinue | Measure-Object).Count

# Step 9: Summary
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Summary:"
Write-Host "  - Components: $componentCount files"
Write-Host "  - Pathways: $pathwayCount files"
Write-Host "  - UI Components: $uiCount files"
Write-Host "  - Missing files: $missingFiles"
Write-Host ""

if ($missingFiles -eq 0) {
    Write-Host "🎉 All files ready!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Next steps:"
    Write-Host "  1. npm install"
    Write-Host "  2. npm run dev"
    Write-Host "  3. Test login at http://localhost:5173"
    Write-Host "     Email: doctor@demo.com"
    Write-Host "     Password: Demo123!"
    Write-Host ""
    Write-Host "🚀 To deploy:"
    Write-Host "  - Read QUICK_START.md for deployment guide"
    Write-Host "  - Read DEPLOYMENT_GUIDE.md for detailed setup"
} else {
    Write-Host "⚠  Some files are missing. Check above for details." -ForegroundColor Yellow
    Write-Host "  You may need to generate them manually."
}

Write-Host "================================================" -ForegroundColor Cyan
