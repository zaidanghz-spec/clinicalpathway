#!/bin/bash

# Clinical Pathway Indonesia - Setup /src Structure
# This script copies all components to /src and fixes import paths

echo "🏥 Clinical Pathway Indonesia - Setup Script"
echo "================================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Create directory structure
echo -e "${BLUE}📁 Creating directory structure...${NC}"
mkdir -p src/components/Auth
mkdir -p src/components/pathways/digestive
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/contexts
mkdir -p src/lib
mkdir -p src/utils
mkdir -p src/styles
mkdir -p public

echo -e "${GREEN}✓${NC} Directories created"
echo ""

# Step 2: Copy component files
echo -e "${BLUE}📦 Copying component files...${NC}"

if [ -d "components" ]; then
  # Copy all components preserving structure
  cp -r components/* src/components/ 2>/dev/null
  echo -e "${GREEN}✓${NC} Components copied"
else
  echo -e "${YELLOW}⚠${NC}  /components directory not found - skipping"
fi

# Step 3: Copy styles
echo -e "${BLUE}🎨 Copying styles...${NC}"
if [ -f "styles/globals.css" ]; then
  cp styles/globals.css src/styles/globals.css
  echo -e "${GREEN}✓${NC} Styles copied"
else
  echo -e "${YELLOW}⚠${NC}  /styles/globals.css not found - will use existing in /src"
fi

# Step 4: Copy public assets
echo -e "${BLUE}🖼${NC}  Copying public assets...${NC}"
if [ -f "public/favicon.svg" ]; then
  cp public/favicon.svg public/favicon.svg 2>/dev/null
fi
if [ -f "public/favicon.ico" ]; then
  cp public/favicon.ico public/favicon.ico 2>/dev/null
fi
echo -e "${GREEN}✓${NC} Public assets ready"

# Step 5: Fix import paths in components
echo ""
echo -e "${BLUE}🔧 Fixing import paths...${NC}"

# Function to fix imports in a file
fix_imports() {
  local file=$1
  if [ -f "$file" ]; then
    # Fix context imports
    sed -i.bak 's|from "../contexts/AuthContext"|from "../../contexts/AuthContext"|g' "$file"
    sed -i.bak 's|from "../../contexts/AuthContext"|from "../../contexts/AuthContext"|g' "$file"
    
    # Fix utils imports
    sed -i.bak 's|from "../utils/|from "../../utils/|g' "$file"
    sed -i.bak 's|from "../../utils/|from "../../utils/|g' "$file"
    
    # Fix lib imports (utils.ts)
    sed -i.bak 's|from "../lib/utils"|from "../../lib/utils"|g' "$file"
    sed -i.bak 's|from "../../lib/utils"|from "../../lib/utils"|g' "$file"
    
    # Remove backup files
    rm -f "$file.bak"
    
    echo -e "  ${GREEN}✓${NC} Fixed: $file"
  fi
}

# Fix imports in all component files
find src/components -name "*.tsx" -type f | while read file; do
  fix_imports "$file"
done

echo -e "${GREEN}✓${NC} Import paths fixed"
echo ""

# Step 6: Update src/main.tsx to import from src/
echo -e "${BLUE}📝 Updating src/main.tsx...${NC}"
cat > src/main.tsx << 'EOF'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
EOF
echo -e "${GREEN}✓${NC} main.tsx updated"
echo ""

# Step 7: Check if all critical files exist
echo -e "${BLUE}🔍 Verifying critical files...${NC}"

critical_files=(
  "src/App.tsx"
  "src/main.tsx"
  "src/contexts/AuthContext.tsx"
  "src/lib/utils.ts"
  "src/utils/seedDemoAccounts.ts"
  "src/styles/globals.css"
  "index.html"
  "package.json"
  "vite.config.ts"
  "tsconfig.json"
)

missing_files=0
for file in "${critical_files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "  ${GREEN}✓${NC} $file"
  else
    echo -e "  ${YELLOW}✗${NC} $file (missing)"
    missing_files=$((missing_files + 1))
  fi
done

echo ""

# Step 8: Summary
echo "================================================"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo ""
echo "📊 Summary:"
echo "  - Components: $(find src/components -name "*.tsx" 2>/dev/null | wc -l) files"
echo "  - Pathways: $(find src/components/pathways -name "*.tsx" 2>/dev/null | wc -l) files"
echo "  - UI Components: $(find src/components/ui -name "*.tsx" 2>/dev/null | wc -l) files"
echo "  - Missing files: $missing_files"
echo ""

if [ $missing_files -eq 0 ]; then
  echo -e "${GREEN}🎉 All files ready!${NC}"
  echo ""
  echo "📝 Next steps:"
  echo "  1. npm install"
  echo "  2. npm run dev"
  echo "  3. Test login at http://localhost:5173"
  echo "     Email: doctor@demo.com"
  echo "     Password: Demo123!"
  echo ""
  echo "🚀 To deploy:"
  echo "  - Read QUICK_START.md for deployment guide"
  echo "  - Read DEPLOYMENT_GUIDE.md for detailed setup"
else
  echo -e "${YELLOW}⚠  Some files are missing. Check above for details.${NC}"
  echo "  You may need to generate them manually."
fi

echo "================================================"
