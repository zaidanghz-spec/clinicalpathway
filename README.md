# Clinical Pathway Indonesia - Evidence-Based Medical Guidelines

<div align="center">

![Clinical Pathway Indonesia](https://img.shields.io/badge/Clinical_Pathway-Indonesia-0d9488?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)

**🏥 Aplikasi Clinical Pathway profesional untuk 30 penyakit umum di Indonesia dengan protokol emergency, clinical decision support, dan evidence-based guidelines sesuai PPK Indonesia & WHO 2023.**

[Live Demo](#) · [Documentation](#-dokumentasi) · [Quick Start](#-quick-start) · [Deploy](#-deployment)

</div>

---

## 🌟 Features Utama

### ⚡ **Interactive Clinical Pathways**
- ✅ **13/30 Pathways Completed** (43% progress)
- ✅ Interactive checklists dengan progress tracking
- ✅ Visual flowcharts (SVG diagrams)
- ✅ Branching decision trees (Yes/No logic)
- ✅ Real-time pathway navigation

### 🚨 **Emergency Protocols**
- Time-critical intervention tracking
- Red flag identification otomatis
- Target waktu spesifik untuk setiap intervensi
- Color-coded urgency indicators

### 🧠 **Clinical Decision Support System**
- Anamnesis terstruktur berbasis evidence
- Diagnosis narrowing dengan symptom matching
- Direct connection ke clinical guidelines
- Intelligent pathway recommendation

### 📊 **Evidence-Based Medicine**
- WHO Guidelines 2023 compliance
- PPK Indonesia adaptation
- ESC, IDAI, ACC/AHA standards
- Pola resistensi antibiotik lokal Indonesia
- Regular updates berdasarkan latest research

### 🎯 **Tiga Metode Entry**

| Method | Description | Use Case |
|--------|-------------|----------|
| 🚨 **Emergency Cases** | Red flag prioritization | Time-critical conditions |
| 🫀 **Organ System Browser** | Anatomical categorization | Known diagnosis |
| 🩺 **Clinical Decision Support** | Symptom-based narrowing | Uncertain diagnosis |

---

## 📋 Pathways yang Tersedia

### ✅ **Completed Pathways (13/30)**

#### **Cardiovascular System** 🫀
- [x] Acute Coronary Syndrome (ACS)
- [x] Heart Failure (Acute & Chronic)
- [x] Arrhythmias (Emergency Management)
- [x] Pulmonary Embolism

#### **Respiratory System** 🫁
- [x] ISPA (Common Cold & Influenza) *- Visual Flowchart*
- [x] Pneumonia (Community-Acquired & Hospital-Acquired)
- [x] Tuberculosis (TB)

#### **Infectious Diseases** 🦠
- [x] Dengue Fever (DSS, DHF, Dengue Fever)
- [x] Typhoid Fever
- [x] Malaria

#### **Neurological System** 🧠
- [x] TIA (Transient Ischemic Attack)
- [x] Vertigo (Central & Peripheral)

#### **Digestive System** 🫃
- [x] Digestive Disorders (Gastritis, GERD, etc.)

### 🚧 **In Development (17/30)**

<details>
<summary>Click to expand upcoming pathways</summary>

#### **Cardiovascular**
- [ ] Stroke (Ischemic & Hemorrhagic)
- [ ] Hypertensive Emergency

#### **Respiratory**
- [ ] Asthma Exacerbation
- [ ] COPD Exacerbation

#### **Infectious Diseases**
- [ ] COVID-19
- [ ] Sepsis & Septic Shock
- [ ] Meningitis

#### **Metabolic & Endocrine**
- [ ] Diabetic Ketoacidosis (DKA)
- [ ] Hyperosmolar Hyperglycemic State (HHS)
- [ ] Thyroid Storm

#### **Gastrointestinal**
- [ ] Acute Pancreatitis
- [ ] GI Bleeding (Upper & Lower)
- [ ] Appendicitis

#### **Renal & Electrolytes**
- [ ] Acute Kidney Injury (AKI)
- [ ] Electrolyte Imbalances

#### **Others**
- [ ] Anaphylaxis
- [ ] Trauma (ATLS Protocol)
- [ ] Pediatric Emergency

</details>

---

## 🚀 Quick Start

### **Prerequisites**

- Node.js 18+ 
- npm atau yarn
- Git

### **Installation**

```bash
# Clone repository
git clone https://github.com/yourusername/clinical-pathway-indonesia.git
cd clinical-pathway-indonesia

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:5173
```

### **Login dengan Demo Account**

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Doctor** | `doctor@demo.com` | `Demo123!` | Full access |
| **Nurse** | `nurse@demo.com` | `Demo123!` | Clinical pathways |
| **Medical Student** | `student@demo.com` | `Demo123!` | Read-only |
| **Admin** | `admin@demo.com` | `Admin123!` | Admin panel |

---

## 🎨 Design System

### **Color Palette**

```css
/* Primary Brand */
--teal-600: #0d9488;  /* Medical trust, professionalism */
--teal-50: #f0fdfa;   /* Light backgrounds */

/* Emergency & Alerts */
--red-600: #dc2626;   /* Critical, urgent */
--amber-500: #f59e0b; /* Warning, caution */
--green-600: #16a34a; /* Success, safe */

/* Neutrals */
--slate-900: #0f172a; /* Text dark */
--slate-50: #f8fafc;  /* Background light */
```

### **Typography**

- **Heading**: Inter (Google Fonts)
- **Body**: Inter
- **Code**: JetBrains Mono

### **Animations**

| Class | Effect | Duration |
|-------|--------|----------|
| `.animate-fade-in` | Fade in from bottom | 0.5s |
| `.animate-slide-in-left` | Slide from left | 0.6s |
| `.animate-scale-in` | Scale up | 0.4s |
| `.hover-lift` | Lift on hover | 0.3s |
| `.gradient-clinical` | Multi-color gradient | - |

---

## 🏗️ Tech Stack

### **Frontend**
- **Framework**: React 18.2 + TypeScript 5.3
- **Styling**: Tailwind CSS v4.0
- **Animations**: Motion (Framer Motion)
- **Icons**: Lucide React
- **Routing**: React Router v7 (Data Mode)

### **Forms & Validation**
- React Hook Form 7.55
- Custom validation logic

### **State Management**
- React Context API
- LocalStorage (demo auth)

### **UI Components**
- Custom component library (shadcn/ui inspired)
- 40+ reusable components

### **Build & Dev Tools**
- **Bundler**: Vite 5.0
- **Linter**: ESLint
- **Type Checking**: TypeScript strict mode

---

## 📦 Project Structure

```
clinical-pathway-indonesia/
├── public/                    # Static assets
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/            # React components
│   │   ├── Auth/              # Authentication
│   │   │   └── EnhancedLoginPage.tsx
│   │   ├── pathways/          # 13 clinical pathways
│   │   │   ├── ACSPathway.tsx
│   │   │   ├── DenguePathway.tsx
│   │   │   └── ... (11 more)
│   │   ├── ui/                # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── ... (40+ components)
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── PathwaySelector.tsx
│   │   └── ... (10+ components)
│   ├── contexts/              # React Context
│   │   └── AuthContext.tsx
│   ├── lib/                   # Utilities
│   │   └── utils.ts
│   ├── utils/                 # Helper functions
│   │   └── seedDemoAccounts.ts
│   ├── styles/                # Global styles
│   │   └── globals.css
│   ├── App.tsx                # Main app component
│   └── main.tsx               # Entry point
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── vercel.json                # Deployment config
```

---

## 🚀 Deployment

### **Deploy to Vercel (Recommended)**

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Done! Your app is live 🎉
```

**Or deploy via GitHub:**

1. Push code to GitHub
2. Import repository di [vercel.com](https://vercel.com)
3. Click "Deploy"
4. Live in 2 minutes!

**Result**: `https://clinical-pathway-indonesia.vercel.app`

### **Deploy to Netlify**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### **Custom Domain**

1. Buy domain (Niagahoster, Namecheap, Cloudflare)
2. Add domain di Vercel/Netlify dashboard
3. Update DNS settings
4. Wait 24 hours for propagation

**Example**: `https://clinicalpathway.id`

---

## 📖 Dokumentasi

### **User Guides**
- [QUICK_START.md](./QUICK_START.md) - Deploy dalam 5 menit
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Panduan deployment lengkap
- [FINAL_SETUP_GUIDE.md](./FINAL_SETUP_GUIDE.md) - Setup komprehensif

### **Developer Guides**
- [COPY_TO_SRC.md](./COPY_TO_SRC.md) - File structure setup
- Setup scripts: `setup-src.sh` (Linux/Mac), `Setup-Src.ps1` (Windows)

### **Clinical Guidelines**
- `/guidelines/*.md` - Evidence-based medical references

---

## 🧪 Testing

### **Run Tests**
```bash
npm run test
```

### **Manual Testing Flow**

1. **Login Flow**
   - Test login dengan demo accounts
   - Test signup dengan new account
   - Test logout

2. **Navigation Flow**
   - Test Emergency Cases tab
   - Test Organ System Browser
   - Test Clinical Decision Support

3. **Pathway Flow**
   - Test checklist interaction
   - Test flowchart visualization (ISPA)
   - Test branching decisions

4. **Responsive Testing**
   - Test di desktop (1920x1080)
   - Test di tablet (768x1024)
   - Test di mobile (375x667)

---

## 🤝 Contributing

### **Adding New Pathways**

1. Create new file: `src/components/pathways/NewPathway.tsx`
2. Copy template from existing pathway
3. Update content dengan clinical guidelines
4. Add to PathwaySelector routing
5. Test checklist/flowchart functionality
6. Submit PR

### **Code Style**

- Use TypeScript strict mode
- Follow ESLint rules
- Use Tailwind CSS (no inline styles)
- Component naming: PascalCase
- File naming: PascalCase.tsx

---

## 📊 Progress Tracking

| Category | Completed | Total | Progress |
|----------|-----------|-------|----------|
| **Pathways** | 13 | 30 | 43% ⬜⬜⬜⬜⬛⬛⬛⬛⬛⬛ |
| **Core Features** | 8 | 8 | 100% ✅ |
| **UI Components** | 40+ | 40+ | 100% ✅ |
| **Documentation** | 5 | 5 | 100% ✅ |
| **Deployment** | ✅ | ✅ | Ready ✅ |

**Target Completion**: End of 2026

---

## 🐛 Known Issues

- [ ] Pathway PDF export belum tersedia
- [ ] Multilingual support belum ada (bahasa Inggris)
- [ ] Analytics dashboard belum tersedia
- [ ] Offline mode belum support

---

## 📜 License

**Proprietary License** - © 2026 Clinical Pathway Indonesia

This project is proprietary software. Not for public distribution or commercial use without permission.

For licensing inquiries, contact: [your-email@example.com]

---

## 👥 Team

- **Lead Developer**: [Your Name]
- **Medical Advisor**: [Doctor Name], MD
- **Contributors**: See [CONTRIBUTORS.md](./CONTRIBUTORS.md)

---

## 📞 Support

### **Technical Issues**
- GitHub Issues: [Create Issue](https://github.com/yourusername/clinical-pathway-indonesia/issues)
- Email: support@clinicalpathway.id

### **Medical Content**
- Email: medical@clinicalpathway.id

### **Partnership**
- Email: partnership@clinicalpathway.id

---

## 🙏 Acknowledgments

- **WHO** - World Health Organization Guidelines
- **ESC** - European Society of Cardiology
- **IDAI** - Ikatan Dokter Anak Indonesia
- **ACC/AHA** - American College of Cardiology/American Heart Association
- **RSUP Dr. Sardjito** - Clinical validation and testing
- **Universitas Gadjah Mada** - Medical education partnership

---

## 📈 Roadmap

### **Q1 2026** (Current)
- [x] Core authentication system
- [x] 13 clinical pathways
- [x] Emergency protocols
- [x] Clinical decision support
- [x] Deployment infrastructure

### **Q2 2026**
- [ ] Complete 17 remaining pathways (30/30)
- [ ] PDF export functionality
- [ ] User analytics dashboard
- [ ] Mobile app (React Native)

### **Q3 2026**
- [ ] Multilingual support (EN, ID)
- [ ] Offline mode with PWA
- [ ] Integration with HIS/EMR systems
- [ ] Admin dashboard for hospitals

### **Q4 2026**
- [ ] AI-powered diagnosis suggestions
- [ ] Drug interaction checker
- [ ] Telemedicine integration
- [ ] Certification program for users

---

<div align="center">

**Made with ❤️ for Indonesian Healthcare Professionals**

[⬆ Back to Top](#clinical-pathway-indonesia---evidence-based-medical-guidelines)

</div>