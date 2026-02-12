# 📦 INSTALLATION INSTRUCTIONS - Clinical Pathway Indonesia

## 🎯 FULL SETUP DARI NOL (10 Menit)

Ikuti langkah ini **SECARA BERURUTAN** untuk menghindari error.

---

## ✅ STEP-BY-STEP INSTALLATION

### **STEP 1: Copy Components ke /src (2 menit)**

Anda sudah punya folder `/components` di root. Sekarang copy ke `/src`:

#### **Option A: Automatic (RECOMMENDED)**

**Linux/Mac:**
```bash
chmod +x setup-src.sh
./setup-src.sh
```

**Windows (PowerShell):**
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\Setup-Src.ps1
```

#### **Option B: Manual**

**Linux/Mac:**
```bash
# Create directories
mkdir -p src/components

# Copy all components
cp -r components/* src/components/

# Copy styles
cp styles/globals.css src/styles/globals.css
```

**Windows (Command Prompt):**
```cmd
mkdir src\components
xcopy /E /I components src\components
copy styles\globals.css src\styles\globals.css
```

**Windows (PowerShell):**
```powershell
New-Item -ItemType Directory -Force -Path "src\components"
Copy-Item -Path "components\*" -Destination "src\components\" -Recurse -Force
Copy-Item -Path "styles\globals.css" -Destination "src\styles\globals.css" -Force
```

**Verify:** Check bahwa file ada di:
- `src/components/Header.tsx` ✅
- `src/components/Hero.tsx` ✅
- `src/components/Auth/EnhancedLoginPage.tsx` ✅
- `src/components/pathways/DenguePathway.tsx` ✅

---

### **STEP 2: Clean Install Dependencies (3 menit)**

**Important:** Delete node_modules dulu untuk clean install!

```bash
# 1. Delete old installation
rm -rf node_modules package-lock.json

# Windows:
# rmdir /s /q node_modules
# del package-lock.json

# 2. Install fresh
npm install

# Wait for completion...
# Should see: "added 1200+ packages in 45s"
```

**Expected packages yang terinstall:**
- ✅ react & react-dom
- ✅ lucide-react (icons)
- ✅ motion/framer-motion (animations)
- ✅ @radix-ui/* (UI primitives)
- ✅ tailwindcss (styling)
- ✅ vite (bundler)

---

### **STEP 3: Run Development Server (1 menit)**

```bash
npm run dev
```

**Expected output:**
```
VITE v5.0.8  ready in 1234 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

**❌ If you see error:**
- Check `FIX_ERROR.md`
- Or see Troubleshooting section below

---

### **STEP 4: Test di Browser (2 menit)**

1. **Open browser:** `http://localhost:5173`

2. **Check Login Page:**
   - ✅ Animated gradient background
   - ✅ Clinical Pathway logo
   - ✅ Login form dengan floating labels
   - ✅ Feature highlights di kiri (desktop only)

3. **Login:**
   - Email: `doctor@demo.com`
   - Password: `Demo123!`
   - Click "Sign In"

4. **Check Main Menu:**
   - ✅ Header dengan logo dan navigation
   - ✅ Hero section dengan gradient text
   - ✅ Features section dengan 4-6 cards
   - ✅ Pathway Selector dengan 3 tabs

5. **Test Pathways:**
   - Click tab "Emergency Cases"
   - Click "Dengue Fever"
   - ✅ Pathway detail muncul
   - ✅ Checklist interaktif
   - ✅ Progress tracking

6. **Test Logout:**
   - Click user icon di header
   - Click "Logout"
   - ✅ Redirect ke login page

---

### **STEP 5: Build for Production (2 menit)**

```bash
# Build
npm run build

# Expected output:
# vite v5.0.8 building for production...
# dist/index.html                  2.34 kB
# dist/assets/index-abc123.js    234.56 kB
# ✓ built in 12.34s

# Preview production build
npm run preview

# Open: http://localhost:4173
```

**✅ If build successful:**
- Website ready untuk deploy!
- Folder `dist/` berisi production files

---

## 🔍 VERIFICATION CHECKLIST

Setelah selesai semua step, verify:

### **File Structure:**
- [ ] `src/components/Header.tsx` exists
- [ ] `src/components/Hero.tsx` exists
- [ ] `src/components/Auth/EnhancedLoginPage.tsx` exists
- [ ] `src/components/pathways/` contains 13 pathway files
- [ ] `src/components/ui/` contains 40+ UI components
- [ ] `src/styles/globals.css` exists
- [ ] `node_modules/` exists and has 1200+ packages

### **Functionality:**
- [ ] `npm run dev` starts without errors
- [ ] Browser opens to login page
- [ ] No red errors in browser console (F12)
- [ ] Login works with demo account
- [ ] Main menu displays all sections
- [ ] Pathways can be opened
- [ ] Logout works

### **Build:**
- [ ] `npm run build` completes successfully
- [ ] `dist/` folder created
- [ ] `npm run preview` shows production version

---

## 🆘 TROUBLESHOOTING

### **Error: "Failed to resolve import @radix-ui/react-slot"**

**Solusi:** Baca `FIX_ERROR.md`

Atau quick fix:
```bash
rm -rf node_modules package-lock.json
npm install
```

### **Error: "Cannot find module '@/lib/utils'"**

**Check:**
1. File ada di `src/lib/utils.ts` ✅
2. Import path benar: `import { cn } from "../../lib/utils"`

**Fix path jika masih error:**
- Dari `src/components/ui/button.tsx`: `"../../lib/utils"`
- Dari `src/components/Header.tsx`: `"../lib/utils"`

### **Error: "motion/react not found"**

```bash
npm install motion
# Or
npm install framer-motion
```

### **Error: "Port 5173 already in use"**

```bash
# Kill process on port 5173
# Linux/Mac:
lsof -ti:5173 | xargs kill -9

# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use different port:
npm run dev -- --port 3000
```

### **Error: Components not rendering after login**

**Kemungkinan:**
1. Components belum dicopy ke `/src/components`
2. Import path salah

**Fix:**
```bash
# Run setup script lagi
./setup-src.sh

# Check if files exist:
ls src/components/
# Should see: Header.tsx, Hero.tsx, etc.
```

### **Error: White screen, no content**

**Check:**
1. Browser console (F12) untuk error messages
2. Network tab untuk failed requests
3. Clear localStorage: `localStorage.clear()`
4. Hard refresh: Ctrl+Shift+R (Windows/Linux) or Cmd+Shift+R (Mac)

### **Error: Styles not loading (no colors/spacing)**

**Check:**
1. `src/styles/globals.css` exists
2. `src/main.tsx` imports it: `import './styles/globals.css'`

**Fix:**
```typescript
// In src/main.tsx, make sure this line exists:
import './styles/globals.css'
```

---

## 📝 COMMON MISTAKES

### ❌ **Mistake 1: Not copying components**
Jangan langsung `npm install` tanpa copy components dulu!

**Correct order:**
1. Copy components FIRST
2. Then npm install
3. Then npm run dev

### ❌ **Mistake 2: Using old node_modules**
Jika ada error, selalu delete `node_modules` dan reinstall.

### ❌ **Mistake 3: Wrong import paths**
Components di `/src` harus import dari path relatif yang benar.

**Example:**
```typescript
// ✅ CORRECT (from src/components/ui/button.tsx):
import { cn } from "../../lib/utils"

// ❌ WRONG:
import { cn } from "@/lib/utils" // Alias not configured
import { cn } from "../lib/utils" // Wrong level
```

### ❌ **Mistake 4: Not reading error messages**
Error messages biasanya clear! Baca dengan teliti.

---

## 🎯 QUICK REFERENCE COMMANDS

```bash
# Setup
./setup-src.sh                     # Copy components (Linux/Mac)
.\Setup-Src.ps1                    # Copy components (Windows)

# Install
npm install                        # Install dependencies
rm -rf node_modules && npm install # Clean install

# Development
npm run dev                        # Start dev server
npm run dev -- --port 3000         # Use port 3000

# Build
npm run build                      # Build for production
npm run preview                    # Preview production build

# Deploy
vercel --prod                      # Deploy to Vercel
netlify deploy --prod              # Deploy to Netlify

# Debugging
npm run lint                       # Check for code errors
```

---

## ⏱ ESTIMATED TIME

| Step | Time |
|------|------|
| Copy components | 1-2 min |
| npm install | 2-3 min |
| npm run dev | 10 sec |
| Test in browser | 2 min |
| npm run build | 1-2 min |
| **TOTAL** | **~8-10 min** |

---

## ✅ SUCCESS INDICATORS

Anda berhasil jika:

1. ✅ `npm run dev` tidak ada error
2. ✅ Browser menampilkan login page dengan animasi
3. ✅ Login berhasil dengan demo account
4. ✅ Main menu lengkap (Header, Hero, Features, Pathways)
5. ✅ Minimal 1 pathway bisa dibuka dan interaktif
6. ✅ Logout berhasil
7. ✅ `npm run build` berhasil
8. ✅ Production preview di `localhost:4173` berfungsi

---

## 🚀 NEXT STEPS

Setelah installation sukses:

1. **Explore features** - Test semua pathways
2. **Customize** - Ubah colors, logo, content
3. **Deploy** - Push ke GitHub dan deploy ke Vercel
4. **Share** - Share URL dengan kolega

**Baca:**
- `QUICK_START.md` - Deployment guide
- `DEPLOYMENT_GUIDE.md` - Custom domain setup
- `FINAL_SETUP_GUIDE.md` - Comprehensive guide

---

<div align="center">

**🎉 SELAMAT! Aplikasi Clinical Pathway Indonesia Ready to Use!**

Made with ❤️ for Indonesian Healthcare Professionals

</div>
