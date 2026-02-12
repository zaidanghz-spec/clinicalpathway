# 🚀 DYNAMIC CLINICAL PATHWAY - INSTALLATION GUIDE

## ✅ FILES YANG SUDAH DIBUAT/DIUPDATE

### 📁 **Core Files (BARU):**

1. **`/src/lib/dynamicPathways.ts`** ⭐⭐⭐
   - Data struktur untuk branching pathways
   - 3 pathways lengkap: TB, DBD, ACS
   - Sesuai PPK Indonesia + WHO Guidelines
   - Node types: ChecklistNode & DecisionNode

2. **`/src/pages/DynamicPathwayPage.tsx`** ⭐⭐⭐
   - Main engine untuk dynamic pathway
   - Decision node component dengan branching
   - Validation system
   - Clinical variation modal
   - Breadcrumb navigation
   - Auto-scroll functionality

### 📝 **Updated Files:**

3. **`/src/routes.ts`** ✅
   - Added route: `/pathway-dynamic/:diseaseId`
   - Import DynamicPathwayPage

4. **`/src/lib/diseases.ts`** ✅
   - Changed ID: `tuberculosis` → `tuberkulosis-paru`
   - Changed ID: `dengue` → `dbd`
   - ID `acs` tetap sama

5. **`/src/pages/PathwayListPage.tsx`** ✅
   - Import `dynamicPathways`
   - Check `isDynamic` untuk setiap disease
   - Show "Dynamic" badge dengan GitBranch icon
   - Link ke `/pathway-dynamic/:diseaseId` untuk dynamic pathways

---

## 🎯 DYNAMIC PATHWAYS YANG TERSEDIA

### 1. **Tuberkulosis Paru** (`tuberkulosis-paru`)
- ✅ GeneXpert MTB/RIF protocol
- ✅ BTA Mikroskopis (SES)
- ✅ OAT Kategori 1: 2RHZE/4RH
- ✅ MDR-TB detection & referral
- ✅ DOT system
- **Decision Nodes:** 3
- **Checklist Nodes:** 8

### 2. **Demam Berdarah Dengue** (`dbd`)
- ✅ WHO 2009 Classification
- ✅ Warning signs assessment
- ✅ Fluid resuscitation protocol
- ✅ Critical phase monitoring (day 3-7)
- ✅ Shock management
- **Decision Nodes:** 2
- **Checklist Nodes:** 5

### 3. **Acute Coronary Syndrome** (`acs`)
- ✅ STEMI vs NSTEMI classification
- ✅ Primary PCI protocol
- ✅ Fibrinolysis (Streptokinase/TNK)
- ✅ GRACE Score risk stratification
- ✅ Transfer protocol
- **Decision Nodes:** 3
- **Checklist Nodes:** 7

---

## 🔧 CARA TESTING

### **Method 1: Clear Cache + Restart**

```bash
# Hapus cache Vite
rm -rf node_modules/.vite

# Restart dev server
npm run dev
```

### **Method 2: Hard Refresh Browser**

```
Windows/Linux: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

### **Method 3: Clear Browser Cache**

```
1. Open DevTools (F12)
2. Right-click Reload button
3. Select "Empty Cache and Hard Reload"
```

---

## 📋 TESTING CHECKLIST

### ✅ **Test 1: Navigate to Pathway List**

```
1. Login ke aplikasi
2. Di HomePage, klik "Clinical Pathways"
3. Anda akan melihat PathwayListPage
```

**Expected Result:**
- Lihat 3 pathway dengan badge "🌿 Dynamic":
  - Tuberkulosis Paru
  - Demam Berdarah Dengue (DBD)
  - Sindrom Koroner Akut (ACS)

---

### ✅ **Test 2: Open Dynamic Pathway (TB)**

```
1. Di Pathway List, click "Tuberkulosis Paru"
2. Anda akan diarahkan ke /pathway-dynamic/tuberkulosis-paru
```

**Expected Result:**
- Halaman baru dengan header "Tuberkulosis Paru"
- Subtitle: "Dynamic Clinical Guideline"
- Checklist node pertama: "Anamnesis & Pemeriksaan Awal TB"

---

### ✅ **Test 3: Complete Checklist Node**

```
1. Check semua item yang REQUIRED (ada label "REQUIRED")
2. Perhatikan progress bar naik dari 0% → 100%
3. Setelah semua required items checked, muncul:
   "✅ Node complete - Ready to proceed"
```

---

### ✅ **Test 4: Navigate Decision Node**

```
1. Scroll ke bawah setelah checklist complete
2. Anda akan melihat Decision Node:
   "Pemilihan Metode Diagnostik"
3. Ada 2 pilihan (cards):
   - 🔬 GeneXpert MTB/RIF Tersedia (blue)
   - 🧪 GeneXpert Tidak Tersedia (green)
```

**Expected Result:**
- Hover card → Elevation animation + shadow
- Click card → Smooth fade transition
- Auto-scroll ke node baru
- Breadcrumb update menunjukkan pathway history

---

### ✅ **Test 5: Validation System**

```
1. Di checklist node, JANGAN check semua items
2. Biarkan beberapa REQUIRED items unchecked
3. Scroll ke decision node (jika ada)
4. Klik salah satu branch option
```

**Expected Result:**
- Muncul warning banner warna orange:
  "⚠️ Peringatan: Checklist Belum Lengkap"
- 2 button:
  - "Kembali ke Checklist"
  - "Lanjutkan dengan Variasi"

---

### ✅ **Test 6: Clinical Variation Modal**

```
1. Dari validation warning, click "Lanjutkan dengan Variasi"
2. Modal muncul dengan:
   - List langkah yang belum selesai
   - Textarea untuk alasan variasi
```

**Expected Result:**
- Textarea kosong → Submit button DISABLED (abu-abu)
- Ketik <30 karakter → Masih disabled
- Ketik ≥30 karakter → Button ENABLED (teal)
- Click "Simpan Variasi & Lanjutkan" → Navigate to next node

---

### ✅ **Test 7: Full Pathway Flow (DBD)**

```
1. Open "Demam Berdarah Dengue (DBD)"
2. Complete: "Anamnesis & Pemeriksaan Awal DBD"
3. Decision: "Klasifikasi DBD (WHO 2009)"
4. Choose: "Dengue DENGAN Warning Signs"
5. Complete: "Tatalaksana Rawat Inap"
6. Decision: "Evaluasi Respon Terapi Cairan"
7. Choose: "Respon Baik"
8. Complete: "Maintenance Fluids"
9. Click "Complete Pathway"
```

**Expected Result:**
- Toast success: "Clinical pathway for DBD completed!"
- Navigate back to home

---

### ✅ **Test 8: ACS STEMI Protocol**

```
1. Open "Sindrom Koroner Akut (ACS)"
2. Complete initial assessment
3. Decision: "Interpretasi EKG 12-Lead"
4. Choose: "🚨 STEMI" (red card)
5. Complete: "STEMI Protocol - TIME IS MUSCLE!"
6. Decision: "Strategi Reperfusi STEMI"
7. Choose: "💉 Fibrinolisis" (orange)
8. See: "Fibrinolisis (Streptokinase/TNK)" checklist
```

**Expected Result:**
- Red emergency theme untuk STEMI
- Medication items: Aspirin, Clopidogrel, Streptokinase
- Konten sesuai Indonesia (Streptokinase 1.5 juta IU)

---

## 🎨 VISUAL INDICATORS

### **Dynamic Badge:**
```
┌──────────────┐
│ 🌿 Dynamic   │  ← Teal color (text-teal-600)
└──────────────┘
```

### **Risk Levels on Decision Cards:**
```
🚨 High Risk   → Red card (bg-gradient-to-r from-red-500 to-red-600)
⚡ Medium Risk → Yellow/Orange card
💚 Low Risk    → Green card
🏥 Procedural  → Blue card
```

### **Warning Levels:**
```
🚨 Critical → Red background (bg-red-50, border-red-200)
⚠️  Warning → Orange background (bg-orange-50, border-orange-200)
ℹ️  Info    → Blue background (bg-blue-50, border-blue-200)
```

---

## 🐛 TROUBLESHOOTING

### **Problem 1: Masih melihat halaman lama (linear checklist)**

**Solution:**
```bash
# Stop dev server (Ctrl+C)
rm -rf node_modules/.vite
npm run dev
```

### **Problem 2: Error "Cannot find module dynamicPathways"**

**Check:**
```bash
# Pastikan file ada
ls -la src/lib/dynamicPathways.ts
```

**If missing:**
- File `dynamicPathways.ts` harus ada di `/src/lib/`
- Sudah dibuat di atas, cek kembali

### **Problem 3: Disease tidak muncul di list**

**Check diseases.ts IDs:**
```javascript
// Harus match dengan dynamicPathways:
'tuberkulosis-paru' ✅ (bukan 'tuberculosis')
'dbd' ✅ (bukan 'dengue')
'acs' ✅
```

### **Problem 4: Click pathway card → 404 Not Found**

**Check routes.ts:**
```typescript
{
  path: "/pathway-dynamic/:diseaseId",
  Component: DynamicPathwayPage,
}
```

**Pastikan:**
- Route ada di `routes.ts`
- Import `DynamicPathwayPage` benar

---

## 📊 FILE STRUCTURE

```
/src
├── lib/
│   ├── diseases.ts             ✅ UPDATED (IDs changed)
│   ├── dynamicPathways.ts      ⭐ NEW (TB, DBD, ACS pathways)
│   └── pathways.ts             (existing, tidak diubah)
│
├── pages/
│   ├── DynamicPathwayPage.tsx  ⭐ NEW (main engine)
│   ├── PathwayListPage.tsx     ✅ UPDATED (show Dynamic badge)
│   └── PathwayChecklistPage.tsx (existing, untuk non-dynamic)
│
└── routes.ts                   ✅ UPDATED (added /pathway-dynamic route)
```

---

## 🎉 FEATURES OVERVIEW

### **1. Branching Decision Trees**
- ✅ Non-linear pathways
- ✅ Multiple outcomes based on clinical criteria
- ✅ Real-time navigation between nodes

### **2. Validation System**
- ✅ Pre-navigation checklist validation
- ✅ Warning banner for incomplete steps
- ✅ Clinical variation documentation

### **3. Professional UI**
- ✅ Teal medical color palette
- ✅ Glassmorphism effects
- ✅ Smooth Motion animations
- ✅ Auto-scroll to new nodes
- ✅ Breadcrumb navigation trail

### **4. Indonesian Clinical Content**
- ✅ PPK Indonesia guidelines
- ✅ WHO 2009/2021 standards
- ✅ PERKI 2018 for ACS
- ✅ Indonesian medication names (Streptokinase, OAT, etc.)

---

## 📱 QUICK START

```bash
# 1. Clear cache
rm -rf node_modules/.vite

# 2. Start dev server
npm run dev

# 3. Open browser
http://localhost:5173

# 4. Login → Home → Clinical Pathways

# 5. Look for "Dynamic" badge pada:
#    - Tuberkulosis Paru
#    - Demam Berdarah Dengue (DBD)
#    - Sindrom Koroner Akut (ACS)

# 6. Click any pathway → Enjoy dynamic branching! 🎉
```

---

## ✅ SUCCESS CRITERIA

Jika semuanya benar, Anda akan melihat:

1. ✅ Badge "🌿 Dynamic" pada 3 pathway di list
2. ✅ Click pathway → Halaman baru dengan breadcrumb
3. ✅ Checklist items dengan progress bar
4. ✅ Decision nodes dengan colored branch cards
5. ✅ Hover effects yang smooth
6. ✅ Auto-scroll saat navigate
7. ✅ Validation warning jika incomplete
8. ✅ Variation modal untuk dokumentasi
9. ✅ Konten medis Indonesia (OAT, Streptokinase, WHO 2009, dll)

---

## 🆘 NEED HELP?

Jika ada error atau tidak sesuai expected:

1. **Check browser console (F12)** untuk error messages
2. **Clear cache** dan restart dev server
3. **Verify file paths** sesuai struktur di atas
4. **Check import statements** di setiap file

---

**SELAMAT MENCOBA!** 🚀🏥

Sistem dynamic clinical pathway dengan Indonesian guidelines sudah siap digunakan! 🇮🇩✨
