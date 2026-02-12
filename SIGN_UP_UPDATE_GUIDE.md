# 🔐 SIGN UP FEATURE - UPDATE GUIDE

## ✅ **APA YANG DITAMBAHKAN?**

### **1. Sign Up Form** di halaman Login dengan fields:
- ✅ **Nama Lengkap** (required)
- ✅ **Institusi/Rumah Sakit/Faskes** (required)
- ✅ **Email** (required, dengan validasi format)
- ✅ **Password** (required, minimal 6 karakter)

### **2. Tab Switcher** antara Sign In dan Sign Up
- Smooth animation transition
- Clean design

### **3. Auto-Login** setelah registrasi sukses
- Langsung redirect ke `/home`
- Data user tersimpan di localStorage

### **4. Validation**
- Email sudah terdaftar → Error message
- Password terlalu pendek → Error message
- Field kosong → Error message

---

## 📋 **FILE YANG HARUS DIUBAH**

Ada **2 file** yang harus di-REPLACE (timpa) dengan versi baru:

### **✏️ FILE 1: `/src/contexts/AuthContext.tsx`**
- **CHANGES:**
  - Tambah function `register()`
  - Tambah field `institution` di User interface
  - Simpan registered users ke `localStorage`
  - Support login untuk registered users

### **✏️ FILE 2: `/src/pages/LoginPage.tsx`**
- **CHANGES:**
  - Tambah tab switcher (Sign In / Sign Up)
  - Tambah Sign Up form dengan 4 fields
  - Smooth animation antara forms
  - Validasi form Sign Up

### **✏️ FILE 3 (OPTIONAL): `/src/components/Navbar.tsx`**
- **CHANGES:**
  - Display institution name di navbar (instead of email)
  - Show: "Dr. {Name}, {Title}" + "Institution"

---

## 🚀 **CARA UPDATE**

### **STEP 1: Download File Baru**

Download **2 file** yang sudah diupdate dari Figma Make:

1. `src/contexts/AuthContext.tsx` ⭐ **REPLACE** versi lama
2. `src/pages/LoginPage.tsx` ⭐ **REPLACE** versi lama
3. `src/components/Navbar.tsx` ⭐ **REPLACE** versi lama (optional)

### **STEP 2: Replace File di Project Kamu**

Copy file yang di-download dan **TIMPA** file lama di folder project kamu.

**BEFORE:**
```
src/
  ├── contexts/
  │   └── AuthContext.tsx     ❌ VERSI LAMA
  ├── pages/
  │   └── LoginPage.tsx       ❌ VERSI LAMA
  └── components/
      └── Navbar.tsx          ❌ VERSI LAMA
```

**AFTER:**
```
src/
  ├── contexts/
  │   └── AuthContext.tsx     ✅ VERSI BARU (dengan register function)
  ├── pages/
  │   └── LoginPage.tsx       ✅ VERSI BARU (dengan Sign Up form)
  └── components/
      └── Navbar.tsx          ✅ VERSI BARU (dengan institution display)
```

### **STEP 3: Restart Dev Server**

```bash
# Stop server (Ctrl+C)

# Jalankan lagi:
npm run dev
```

### **STEP 4: Test di Browser**

Buka: `http://localhost:5173/`

**Kamu akan lihat:**
1. ✅ Login page dengan **2 TAB**: Sign In dan Sign Up
2. ✅ Klik tab "Sign Up" untuk melihat form registrasi

---

## 🎯 **CARA PAKAI SIGN UP**

### **Test Sign Up:**

1. Buka browser: `http://localhost:5173/`
2. Klik tab **"Sign Up"**
3. Isi form:
   - **Nama Lengkap:** Dr. Test User
   - **Institusi:** RS Test Jakarta
   - **Email:** test@hospital.com
   - **Password:** test123
4. Klik **"Create Account"**
5. Auto-redirect ke `/home` dengan greeting:
   - **"Welcome back, Dr. Test User!"**
   - Institution: **"RS Test Jakarta"**

### **Test Login dengan Akun Baru:**

1. Logout
2. Klik tab **"Sign In"**
3. Login dengan:
   - **Email:** test@hospital.com
   - **Password:** test123
4. Berhasil login! ✅

---

## 📱 **FITUR SIGN UP LENGKAP**

### **1. Form Validation:**
- ❌ Email tidak valid → Error: "Email tidak valid"
- ❌ Password <6 karakter → Error: "Password minimal 6 karakter"
- ❌ Field kosong → Error: "Wajib diisi"
- ❌ Email sudah terdaftar → Error: "Email already registered"

### **2. Data Storage:**
- User baru disimpan di `localStorage` dengan key: `registered_users`
- Format: Array of objects
  ```json
  [
    {
      "email": "test@hospital.com",
      "password": "test123",
      "name": "Test User",
      "institution": "RS Test Jakarta"
    }
  ]
  ```

### **3. Auto-Login:**
- Setelah registrasi sukses, langsung login otomatis
- Redirect ke `/home`
- Data user active disimpan di `localStorage` key: `clinical_pathway_user`

### **4. Navbar Update:**
- Display institution name di bawah nama doctor
- Format:
  ```
  Dr. {Name}, {Title}  ← Baris 1
  {Institution}        ← Baris 2 (atau email jika institution kosong)
  ```

---

## 🎨 **UI/UX IMPROVEMENTS**

### **Tab Design:**
- Smooth transition dengan Framer Motion
- Active tab: White background + shadow
- Inactive tab: Gray text + hover effect

### **Form Fields:**
- Icon di setiap input field:
  - 👤 User icon → Nama Lengkap
  - 🏢 Building icon → Institusi
  - ✉️ Mail icon → Email
  - 🔒 Lock icon → Password
- Placeholder text yang jelas
- Focus state dengan teal ring

### **Error Handling:**
- Red alert box dengan icon
- Smooth fade-in animation
- Clear error messages dalam Bahasa Indonesia

### **Loading State:**
- Spinner animation saat submit
- Button disabled saat loading
- Text: "Creating account..."

---

## 🔥 **DEMO FLOW**

### **Scenario 1: New User Registration**

```
1. Open http://localhost:5173/
   ↓
2. Click "Sign Up" tab
   ↓
3. Fill form:
   - Nama: Dr. Ahmad Nugroho
   - Institusi: RSUD Cipto Mangunkusumo
   - Email: ahmad.nugroho@rscm.co.id
   - Password: secure123
   ↓
4. Click "Create Account"
   ↓
5. ✅ Toast: "Registration successful! Redirecting..."
   ↓
6. Auto redirect to /home
   ↓
7. See navbar: "Dr. Ahmad Nugroho" + "RSUD Cipto Mangunkusumo"
```

### **Scenario 2: Email Already Exists**

```
1. Try to register with demo email: dr.ahmad@hospital.com
   ↓
2. ❌ Error: "Email already registered"
   ↓
3. Click "Sign In" tab instead
   ↓
4. Login with demo credentials
```

### **Scenario 3: Validation Errors**

```
1. Fill Sign Up form with password "123" (too short)
   ↓
2. ❌ Error: "Password minimal 6 karakter"
   ↓
3. Fix password to "123456"
   ↓
4. ✅ Registration successful
```

---

## ✅ **CHECKLIST UPDATE**

Sebelum test, pastikan:

- [ ] File `AuthContext.tsx` sudah di-replace dengan versi baru
- [ ] File `LoginPage.tsx` sudah di-replace dengan versi baru
- [ ] File `Navbar.tsx` sudah di-replace dengan versi baru (optional)
- [ ] `npm run dev` sudah dijalankan ulang
- [ ] Browser sudah refresh (clear cache jika perlu)
- [ ] Tab "Sign Up" muncul di login page

---

## 🧪 **TESTING CHECKLIST**

Test semua scenario ini:

1. **Sign Up Success:**
   - [ ] Isi form lengkap → berhasil register
   - [ ] Auto-login setelah register
   - [ ] Redirect ke /home
   - [ ] Navbar display nama + institution

2. **Sign Up Validation:**
   - [ ] Email invalid → error
   - [ ] Password <6 karakter → error
   - [ ] Field kosong → error
   - [ ] Email duplicate → error

3. **Login with New Account:**
   - [ ] Logout
   - [ ] Login dengan email/password baru
   - [ ] Berhasil login

4. **Demo Accounts Still Work:**
   - [ ] Login dengan `dr.ahmad@hospital.com` / `demo123`
   - [ ] Berhasil login
   - [ ] Institution display: "RSUP Fatmawati"

---

## 🎉 **HASIL AKHIR**

Setelah update, aplikasi punya:

1. ✅ **Tab Switcher** Sign In / Sign Up
2. ✅ **Sign Up Form** dengan 4 fields (Nama, Institusi, Email, Password)
3. ✅ **Form Validation** lengkap
4. ✅ **Auto-Login** setelah registrasi
5. ✅ **LocalStorage** untuk simpan user baru
6. ✅ **Navbar** display institution name
7. ✅ **Smooth Animations** dengan Framer Motion
8. ✅ **Error Handling** yang jelas

---

## 🐛 **TROUBLESHOOTING**

### **Tab Sign Up tidak muncul:**
- **Fix:** Pastikan file `LoginPage.tsx` sudah di-replace dengan versi baru
- Clear browser cache & refresh

### **Error saat register:**
- **Fix:** Pastikan file `AuthContext.tsx` sudah di-replace dengan versi baru
- Check console untuk error details

### **Institution tidak muncul di navbar:**
- **Fix:** Pastikan file `Navbar.tsx` sudah di-replace dengan versi baru
- Logout dan login ulang

### **Auto-login tidak jalan:**
- **Fix:** Check localStorage (`registered_users` dan `clinical_pathway_user`)
- Clear localStorage dan register ulang

---

## 📞 **NEXT STEPS**

Setelah update, kamu bisa:

1. **Test registrasi** dengan data real
2. **Lihat institution display** di navbar
3. **Test validasi** dengan input invalid
4. **Logout dan login ulang** dengan akun baru

---

**Updated with ❤️ for Indonesian Healthcare Professionals**
