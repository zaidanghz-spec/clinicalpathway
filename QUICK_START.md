# ⚡ QUICK START - DYNAMIC CLINICAL PATHWAY

## 🎯 3 LANGKAH MULAI

### **1️⃣ CLEAR CACHE**
```bash
rm -rf node_modules/.vite
```

### **2️⃣ START SERVER**
```bash
npm run dev
```

### **3️⃣ TEST DI BROWSER**
```
1. Login ke aplikasi
2. Click "Clinical Pathways"
3. Cari pathway dengan badge "🌿 Dynamic":
   - Tuberkulosis Paru
   - Demam Berdarah Dengue (DBD)
   - Sindrom Koroner Akut (ACS)
4. Click salah satu → Lihat dynamic branching!
```

---

## ✅ FILES CHECKLIST

Pastikan files berikut sudah ada:

```
✅ /src/lib/dynamicPathways.ts          (NEW - 6850 lines)
✅ /src/pages/DynamicPathwayPage.tsx    (NEW - 578 lines)
✅ /src/routes.ts                        (UPDATED)
✅ /src/lib/diseases.ts                  (UPDATED - IDs changed)
✅ /src/pages/PathwayListPage.tsx       (UPDATED - Dynamic badge)
```

---

## 🔍 VERIFY FILES

### **Check 1: dynamicPathways.ts exists**
```bash
cat src/lib/dynamicPathways.ts | head -n 50
```

**Expected output:**
```typescript
// Dynamic Branching Clinical Pathway System
// Based on Indonesian PPK (Panduan Praktik Klinis) + WHO Guidelines

export interface PathwayChecklistItem {
  id: string;
  title: string;
  ...
```

### **Check 2: DynamicPathwayPage.tsx exists**
```bash
cat src/pages/DynamicPathwayPage.tsx | head -n 30
```

**Expected output:**
```typescript
import { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
...
```

### **Check 3: Routes updated**
```bash
grep "pathway-dynamic" src/routes.ts
```

**Expected output:**
```typescript
import DynamicPathwayPage from "./pages/DynamicPathwayPage";
    path: "/pathway-dynamic/:diseaseId",
    Component: DynamicPathwayPage,
```

---

## 🎨 VISUAL CHECK

Jika berhasil, Anda akan melihat:

### **At Pathway List Page:**
```
┌──────────────────────────────────────┐
│ Respirasi                  🌿 Dynamic│
│                                       │
│ Tuberkulosis Paru                    │
│ Pulmonary Tuberculosis               │
│                                       │
│ 📋 Multiple clinical steps           │
│ 📊 Indonesia ranking #2 dunia        │
│                                       │
│ [Mulai Clinical Pathway →]           │
└──────────────────────────────────────┘
```

### **At Dynamic Pathway Page:**
```
┌──────────────────────────────────────┐
│ ← Back    Tuberkulosis Paru          │
│           Dynamic Clinical Guideline │
├──────────────────────────────────────┤
│                                       │
│ 🎯 Pathway: Initial Assessment →     │
│             Diagnostic Decision       │
│                                       │
├──────────────────────────────────────┤
│ Anamnesis & Pemeriksaan Awal TB  100%│
│                                       │
│ ✅ Node complete - Ready to proceed  │
│                                       │
├──────────────────────────────────────┤
│ ⚠️  DECISION POINT                   │
│                                       │
│ Pemilihan Metode Diagnostik          │
│                                       │
│ Select Pathway:                       │
│                                       │
│ ┌─────────────────────────────────┐  │
│ │ 🔬 GeneXpert MTB/RIF Tersedia  →│  │
│ └─────────────────────────────────┘  │
│                                       │
│ ┌─────────────────────────────────┐  │
│ │ 🧪 GeneXpert Tidak Tersedia    →│  │
│ └─────────────────────────────────┘  │
└──────────────────────────────────────┘
```

---

## 🐛 COMMON ISSUES

### **Issue: "Dynamic" badge tidak muncul**

**Solution:**
```bash
# 1. Check disease IDs in diseases.ts
grep "id: 'tuberkulosis-paru'" src/lib/diseases.ts
grep "id: 'dbd'" src/lib/diseases.ts
grep "id: 'acs'" src/lib/diseases.ts

# 2. Clear cache
rm -rf node_modules/.vite

# 3. Restart
npm run dev
```

### **Issue: Click pathway → 404**

**Solution:**
```bash
# Check route exists
grep "pathway-dynamic" src/routes.ts

# Should show:
# import DynamicPathwayPage from "./pages/DynamicPathwayPage";
# path: "/pathway-dynamic/:diseaseId",
```

### **Issue: "Cannot find module dynamicPathways"**

**Solution:**
```bash
# Verify file exists
ls -la src/lib/dynamicPathways.ts

# If missing, file needs to be created
```

---

## 📊 FEATURE TEST

### **Test Checklist Node:**
1. ✅ Click checkbox → Checked
2. ✅ Progress bar updates
3. ✅ Note icon click → Textarea appears
4. ✅ Type notes → Saved in state
5. ✅ All required checked → "Node complete" message

### **Test Decision Node:**
1. ✅ Hover decision card → Elevation
2. ✅ Click card → Smooth transition
3. ✅ New node appears → Auto-scroll
4. ✅ Breadcrumb updates

### **Test Validation:**
1. ✅ Incomplete checklist → Click branch → Warning appears
2. ✅ Click "Kembali" → Warning closes
3. ✅ Click "Lanjutkan dengan Variasi" → Modal opens
4. ✅ Type <30 chars → Button disabled
5. ✅ Type ≥30 chars → Button enabled
6. ✅ Submit → Navigate to next node

---

## 🚀 READY TO GO!

```
┌────────────────────────────────────────┐
│                                        │
│   ✅ All files created/updated         │
│   ✅ 3 dynamic pathways ready          │
│   ✅ Indonesian clinical content       │
│   ✅ Validation system working         │
│   ✅ Professional medical UI           │
│                                        │
│   🎉 SYSTEM READY TO USE! 🎉          │
│                                        │
└────────────────────────────────────────┘
```

**Enjoy your dynamic clinical pathway system!** 🏥✨

---

## 📚 MORE INFO

- **Full installation guide:** `/INSTALLATION_GUIDE.md`
- **Complete file summary:** `/SUMMARY_FILES.md`
- **Testing scenarios:** See INSTALLATION_GUIDE.md

**Need help?** Check browser console (F12) for any errors.
