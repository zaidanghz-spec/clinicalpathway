# 📋 Panduan Copy Files ke /src untuk GitHub

## 🎯 STRUKTUR FOLDER YANG DIBUTUHKAN

```
clinical-pathway-indonesia/
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── og-image.png (optional)
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── EnhancedLoginPage.tsx
│   │   ├── pathways/
│   │   │   ├── ACSPathway.tsx
│   │   │   ├── ArrhythmiasPathway.tsx
│   │   │   ├── DenguePathway.tsx
│   │   │   ├── DigestivePathway.tsx
│   │   │   ├── HeartFailurePathway.tsx
│   │   │   ├── ISPAPathway.tsx
│   │   │   ├── MalariaPathway.tsx
│   │   │   ├── PneumoniaPathway.tsx
│   │   │   ├── PulmonaryEmbolismPathway.tsx
│   │   │   ├── TIAPathway.tsx
│   │   │   ├── TuberculosisPathway.tsx
│   │   │   ├── TyphoidPathway.tsx
│   │   │   └── VertigoPathway.tsx
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── accordion.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── sonner.tsx
│   │   │   ├── floating-input.tsx
│   │   │   └── animated-button.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── PathwaySection.tsx
│   │   ├── PathwaySelector.tsx
│   │   ├── CTASection.tsx
│   │   ├── ClinicalDecisionSupport.tsx
│   │   ├── ClinicalPathways.tsx
│   │   ├── EmergencySelector.tsx
│   │   ├── OrganSystemSelector.tsx
│   │   └── AnamnesisForm.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx ✅ (SUDAH DIBUAT)
│   ├── lib/
│   │   └── utils.ts ✅ (SUDAH DIBUAT)
│   ├── utils/
│   │   └── seedDemoAccounts.ts ✅ (SUDAH DIBUAT)
│   ├── styles/
│   │   └── globals.css (SUDAH ADA DI /styles/globals.css - TINGGAL COPY)
│   ├── App.tsx ✅ (SUDAH DIBUAT)
│   ├── main.tsx ✅ (SUDAH ADA)
│   └── vite-env.d.ts ✅ (SUDAH ADA)
├── index.html ✅
├── package.json ✅
├── vite.config.ts ✅
├── tsconfig.json ✅
├── postcss.config.js ✅
├── tailwind.config.js ✅
├── vercel.json ✅
├── netlify.toml ✅
├── .gitignore ✅
├── README.md ✅
├── DEPLOYMENT_GUIDE.md ✅
└── QUICK_START.md ✅
```

---

## 🔧 LANGKAH MANUAL COPY FILES

### **Step 1: Copy Component Files**

Dari folder `/components` di root, copy SEMUA file ke `/src/components`:

```bash
# Di terminal/command prompt, jalankan:

# 1. Copy semua components
cp -r components/* src/components/

# 2. Copy styles
cp styles/globals.css src/styles/globals.css

# Atau di Windows (PowerShell):
Copy-Item -Path "components\*" -Destination "src\components\" -Recurse
Copy-Item -Path "styles\globals.css" -Destination "src\styles\globals.css"
```

### **Step 2: Update Import Paths**

Setelah copy, edit file-file berikut dan ganti import path:

**Di semua file `/src/components/**/*.tsx`:**

GANTI:
```typescript
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../ui/card';
```

MENJADI (pastikan path relatif benar):
```typescript
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../ui/card';
```

**Cek khusus untuk:**
- `/src/components/Auth/EnhancedLoginPage.tsx`
- `/src/components/Header.tsx`
- `/src/components/PathwaySelector.tsx`

---

## ⚡ CARA OTOMATIS (RECOMMENDED)

Saya sudah siapkan semua file penting. Untuk yang tersisa, gunakan script ini:

### **Script Bash (Linux/Mac)**

Buat file `copy-to-src.sh`:

```bash
#!/bin/bash

echo "📦 Copying files to /src structure..."

# Create directories
mkdir -p src/components/Auth
mkdir -p src/components/pathways
mkdir -p src/components/ui
mkdir -p src/styles

# Copy all components
echo "📁 Copying components..."
cp -r components/* src/components/ 2>/dev/null || echo "⚠️  Components folder not found or empty"

# Copy styles
echo "🎨 Copying styles..."
cp styles/globals.css src/styles/globals.css 2>/dev/null || echo "⚠️  Styles not found"

# Copy existing contexts, utils, lib (already created)
echo "✅ Contexts, utils, lib already in src/"

echo ""
echo "✅ DONE! Files copied to /src"
echo ""
echo "📝 Next steps:"
echo "1. Check import paths in /src/components/**/*.tsx"
echo "2. Run: npm install"
echo "3. Run: npm run dev"
echo "4. Test login → main menu → pathways"
```

Jalankan:
```bash
chmod +x copy-to-src.sh
./copy-to-src.sh
```

### **Script PowerShell (Windows)**

Buat file `Copy-ToSrc.ps1`:

```powershell
Write-Host "📦 Copying files to /src structure..." -ForegroundColor Cyan

# Create directories
New-Item -ItemType Directory -Force -Path "src\components\Auth" | Out-Null
New-Item -ItemType Directory -Force -Path "src\components\pathways" | Out-Null
New-Item -ItemType Directory -Force -Path "src\components\ui" | Out-Null
New-Item -ItemType Directory -Force -Path "src\styles" | Out-Null

# Copy all components
Write-Host "📁 Copying components..." -ForegroundColor Yellow
Copy-Item -Path "components\*" -Destination "src\components\" -Recurse -Force -ErrorAction SilentlyContinue

# Copy styles
Write-Host "🎨 Copying styles..." -ForegroundColor Yellow
Copy-Item -Path "styles\globals.css" -Destination "src\styles\globals.css" -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "✅ DONE! Files copied to /src" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Check import paths in /src/components/**/*.tsx"
Write-Host "2. Run: npm install"
Write-Host "3. Run: npm run dev"
Write-Host "4. Test login → main menu → pathways"
```

Jalankan:
```powershell
.\Copy-ToSrc.ps1
```

---

## 🧪 TESTING AFTER COPY

### **1. Install Dependencies**
```bash
npm install
```

### **2. Run Development Server**
```bash
npm run dev
```

### **3. Test Full Flow**

1. **Login Page** (`http://localhost:5173`)
   - Test dengan akun demo:
     - Email: `doctor@demo.com`
     - Password: `Demo123!`

2. **Main Menu** (setelah login)
   - Pastikan Hero section muncul
   - Pastikan Features section muncul
   - Pastikan PathwaySelector muncul

3. **Pathway Selection**
   - Klik "Emergency Cases"
   - Klik "Browse by Organ System"
   - Klik "Clinical Decision Support"

4. **Clinical Pathway Detail**
   - Pilih salah satu pathway (misal: Dengue)
   - Test checklist interaktif
   - Test flowchart (untuk ISPA)
   - Test branching decisions (untuk pathway lain)

5. **Logout**
   - Klik tombol Logout di Header
   - Pastikan redirect ke Login page

---

## 🔍 CHECKLIST FILE YANG HARUS ADA

### **Root Level**
- [✅] `/index.html`
- [✅] `/package.json`
- [✅] `/vite.config.ts`
- [✅] `/tsconfig.json`
- [✅] `/tsconfig.node.json`
- [✅] `/postcss.config.js`
- [✅] `/tailwind.config.js`
- [✅] `/vercel.json`
- [✅] `/netlify.toml`
- [✅] `/.gitignore`
- [✅] `/README.md`
- [✅] `/DEPLOYMENT_GUIDE.md`
- [✅] `/QUICK_START.md`

### **Source Files**
- [✅] `/src/main.tsx`
- [✅] `/src/App.tsx`
- [✅] `/src/vite-env.d.ts`
- [✅] `/src/contexts/AuthContext.tsx`
- [✅] `/src/lib/utils.ts`
- [✅] `/src/utils/seedDemoAccounts.ts`
- [ ] `/src/styles/globals.css` ⬅️ **COPY INI**

### **Components** (Copy dari /components)
- [ ] `/src/components/Auth/EnhancedLoginPage.tsx` ⬅️ **COPY**
- [ ] `/src/components/Header.tsx` ⬅️ **COPY**
- [ ] `/src/components/Hero.tsx` ⬅️ **COPY**
- [ ] `/src/components/Features.tsx` ⬅️ **COPY**
- [ ] `/src/components/PathwaySection.tsx` ⬅️ **COPY**
- [ ] `/src/components/PathwaySelector.tsx` ⬅️ **COPY**
- [ ] `/src/components/CTASection.tsx` ⬅️ **COPY**
- [ ] `/src/components/ClinicalDecisionSupport.tsx` ⬅️ **COPY**
- [ ] `/src/components/ClinicalPathways.tsx` ⬅️ **COPY**
- [ ] `/src/components/EmergencySelector.tsx` ⬅️ **COPY**
- [ ] `/src/components/OrganSystemSelector.tsx` ⬅️ **COPY**
- [ ] `/src/components/AnamnesisForm.tsx` ⬅️ **COPY**
- [ ] `/src/components/PathwayFlowchart.tsx` ⬅️ **COPY**

### **UI Components** (Copy dari /components/ui)
- [ ] `/src/components/ui/button.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/card.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/input.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/label.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/checkbox.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/badge.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/tabs.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/accordion.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/alert.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/sonner.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/floating-input.tsx` ⬅️ **COPY**
- [ ] `/src/components/ui/animated-button.tsx` ⬅️ **COPY**

### **Pathways** (Copy dari /components/pathways)
- [ ] `/src/components/pathways/ACSPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/ArrhythmiasPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/DenguePathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/DigestivePathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/HeartFailurePathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/ISPAPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/MalariaPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/PneumoniaPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/PulmonaryEmbolismPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/TIAPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/TuberculosisPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/TyphoidPathway.tsx` ⬅️ **COPY**
- [ ] `/src/components/pathways/VertigoPathway.tsx` ⬅️ **COPY**

---

## 📝 IMPORTANT NOTES

1. **Import Paths**: Pastikan semua import menggunakan path relatif yang benar
2. **Missing Components**: Jika ada component yang belum ada, saya akan generate
3. **Styles**: File `/src/styles/globals.css` sudah updated dengan font Google, animasi, dll
4. **Demo Accounts**: Sudah auto-seed saat pertama kali load

---

## 🚀 READY FOR GITHUB

Setelah semua file tercopy:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Clinical Pathway Indonesia - Full Interactive System"

# Add remote (ganti dengan URL GitHub Anda)
git remote add origin https://github.com/USERNAME/clinical-pathway-indonesia.git

# Push
git push -u origin main
```

Lalu deploy ke Vercel seperti di `QUICK_START.md`!

---

**✅ Setelah ini, website Anda SIAP untuk:**
- Login interaktif dengan animasi
- Main menu dengan hero, features, pathway selector
- 13 clinical pathways lengkap
- Emergency protocols
- Clinical decision support
- Deploy ke production dengan 1 klik!
