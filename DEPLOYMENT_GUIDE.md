# 🚀 Panduan Deploy Website Resmi - Step by Step

## ✅ **METODE PALING MUDAH: Deploy via Vercel (5 Menit!)**

### **Step 1: Persiapan (Pilih salah satu)**

#### Opsi A: Via GitHub (RECOMMENDED)
1. Buat akun GitHub di [github.com](https://github.com)
2. Buat repository baru (klik tombol + → New repository)
3. Upload semua file project ini ke repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Clinical Pathway"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-NAME.git
   git push -u origin main
   ```

#### Opsi B: Via Vercel CLI (Langsung dari komputer)
```bash
# Install Node.js dulu dari nodejs.org (jika belum ada)

# Install Vercel CLI
npm install -g vercel

# Login ke Vercel
vercel login
```

---

### **Step 2: Deploy ke Vercel**

#### Jika pakai GitHub (Opsi A):
1. Buka [vercel.com](https://vercel.com)
2. Klik "Sign Up" → Login pakai GitHub
3. Klik "Add New Project"
4. Pilih repository GitHub Anda
5. Klik "Deploy" (Vercel auto-detect settingsnya)
6. ✅ **Tunggu 2-3 menit → Website LIVE!**

#### Jika pakai CLI (Opsi B):
```bash
# Di folder project, jalankan:
vercel

# Ikuti pertanyaan:
# - Set up and deploy? Yes
# - Which scope? (pilih account Anda)
# - Link to existing project? No
# - Project name? clinical-pathway (atau nama lain)
# - Directory? ./ (tekan Enter)
# - Override settings? No

# Deploy ke production:
vercel --prod
```

**Hasil:**
- URL gratis: `https://clinical-pathway-xyz.vercel.app`
- Auto HTTPS/SSL
- Auto CDN global
- Auto rebuild saat ada update

---

## 🌐 **CUSTOM DOMAIN (Website Profesional)**

### **Step 1: Beli Domain**

#### Opsi A: Domain Indonesia (Murah)
**Niagahoster** - Rekomendasi untuk Indonesia
1. Buka [niagahoster.co.id/domain-murah](https://www.niagahoster.co.id/domain-murah)
2. Cari domain: `clinicalpathway.my.id` (Rp 15.000/tahun)
3. Atau: `clinicalpathway.co.id` (Rp 200.000/tahun)
4. Checkout dan bayar

#### Opsi B: Domain Internasional
**Namecheap** atau **Cloudflare**
1. Buka [namecheap.com](https://www.namecheap.com)
2. Cari: `clinicalpathway.com` (~$10/tahun)
3. Checkout

---

### **Step 2: Hubungkan Domain ke Vercel**

#### Di Vercel Dashboard:
1. Klik project Anda
2. Settings → Domains
3. Add Domain → Ketik: `clinicalpathway.my.id`
4. Klik "Add"

**Vercel akan minta Anda setup DNS:**

#### Opsi 1: Nameserver (Paling Mudah - RECOMMENDED)
Vercel kasih nameserver seperti:
```
ns1.vercel-dns.com
ns2.vercel-dns.com
```

**Di Niagahoster/Namecheap:**
1. Login → Domain Management
2. Pilih domain → Nameservers
3. Ganti dengan nameserver Vercel
4. Save

**Tunggu 24-48 jam** → Domain aktif!

#### Opsi 2: A Record (Lebih Cepat)
**Di Niagahoster/Namecheap DNS Settings:**
Tambah record:
```
Type: A
Name: @
Value: 76.76.21.21 (IP Vercel)

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**Tunggu 1-6 jam** → Domain aktif!

---

### **Step 3: Verifikasi**

1. Di Vercel Dashboard → Domain harus status "Valid"
2. Buka browser → `https://clinicalpathway.my.id`
3. ✅ **Website LIVE dengan domain sendiri!**

---

## 📊 **BONUS: Tambah Google Analytics (Opsional)**

### **Step 1: Buat Google Analytics Account**
1. Buka [analytics.google.com](https://analytics.google.com)
2. Create Account → Property
3. Copy **Measurement ID**: `G-XXXXXXXXXX`

### **Step 2: Tambahkan ke Website**

Buat file baru: `/public/index.html` (atau edit yang sudah ada):

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Clinical Pathway Indonesia - Evidence-Based Medical Guidelines</title>
  
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  </script>
  
  <!-- SEO Meta Tags -->
  <meta name="description" content="Aplikasi Clinical Pathway untuk 30 penyakit umum di Indonesia dengan protokol emergency dan evidence-based guidelines">
  <meta name="keywords" content="clinical pathway, indonesia, medical guidelines, emergency protocol, PPK">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>
```

Push update → Auto deploy!

---

## 🔐 **KEAMANAN & PERFORMA (Sudah Otomatis)**

File `vercel.json` sudah setting:
- ✅ HTTPS/SSL otomatis
- ✅ Security headers (XSS, Frame protection)
- ✅ CDN global (website cepat di seluruh dunia)
- ✅ Auto compression
- ✅ Infinite scalability

---

## 🆘 **TROUBLESHOOTING**

### Problem: "Build Failed"
**Solusi:**
```bash
# Test build di komputer dulu
npm run build

# Jika error, fix dulu, lalu:
git add .
git commit -m "Fix build errors"
git push
```

### Problem: Domain "Invalid"
**Solusi:**
- Tunggu 24-48 jam untuk nameserver propagation
- Cek DNS pakai: [dnschecker.org](https://dnschecker.org)
- Pastikan nameserver benar di domain provider

### Problem: "404 Not Found" saat refresh
**Solusi:** Sudah dihandle di `vercel.json` dengan rewrites

---

## 📞 **CHECKLIST FINAL**

Sebelum go-live, pastikan:
- ✅ Build berhasil: `npm run build`
- ✅ Test lokal: `npm run preview`
- ✅ Deploy berhasil di Vercel
- ✅ Custom domain terhubung (opsional)
- ✅ HTTPS aktif (auto dari Vercel)
- ✅ Test di mobile & desktop
- ✅ Analytics terinstall (opsional)

---

## 🎉 **SELAMAT! Website Resmi Anda LIVE!**

URL Anda sekarang bisa diakses:
- Gratis: `https://clinical-pathway.vercel.app`
- Custom: `https://clinicalpathway.my.id`

**Fitur yang otomatis aktif:**
- 🌍 Global CDN (cepat dari mana saja)
- 🔒 HTTPS/SSL gratis selamanya
- 📊 Auto deploy saat update code
- 💾 Unlimited bandwidth
- ⚡ 99.99% uptime

---

## 📈 **NEXT STEPS**

1. **Marketing:**
   - Share URL ke kolega medis
   - Post di social media
   - Submit ke Google Search Console

2. **Monitoring:**
   - Check Google Analytics untuk traffic
   - Monitor Vercel dashboard untuk errors

3. **Maintenance:**
   - Update pathways berkala
   - Tambah 17 pathways yang tersisa
   - Fix bugs dari user feedback

---

**Need help? Contact support atau lihat dokumentasi Vercel: [vercel.com/docs](https://vercel.com/docs)**
