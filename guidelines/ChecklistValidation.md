# Fitur Validasi Checklist pada Clinical Pathway

## Deskripsi
Sistem clinical pathway sekarang dilengkapi dengan validasi checklist otomatis untuk memastikan semua langkah penting telah dilakukan sebelum melanjutkan ke tahap berikutnya. Fitur ini mencakup peringatan visual, dialog konfirmasi, dan dokumentasi alasan.

## Cara Kerja

### 1. Pengisian Checklist Normal
- Setiap langkah pathway dapat memiliki checklist (kriteria) yang harus dipenuhi
- Klik pada item checklist untuk menandainya sebagai selesai (auto-save ke system)
- Progress ditampilkan dengan badge (contoh: "3/5 Completed")
- ✅ Checklist yang sudah selesai: background hijau, teks dicoret, ikon centang hijau
- ⬜ Checklist yang belum: background putih, dapat diklik

### 2. Visual Warning System (BARU!)

#### Peringatan Proaktif
Ketika ada decision point dan checklist sebelumnya belum lengkap:
- **Warning Box Kuning** muncul SEBELUM tombol decision
- Pesan: "⚠️ Peringatan: Checklist Belum Lengkap"
- Menjelaskan bahwa sistem akan meminta konfirmasi jika melanjutkan

#### Tombol Decision dengan Status Visual
- **Jika semua checklist lengkap**:
  - Border: Teal (hijau kebiruan)
  - Icon: Teal background
  - Badge: "Click to follow this pathway"
  
- **Jika ada checklist belum lengkap**:
  - Border: Yellow (kuning)
  - Icon: Yellow background  
  - Badge: "⚠️ Click to continue (will validate checklist)"

### 3. Validasi Sebelum Navigasi

#### Jika Semua Checklist Lengkap:
- User langsung diarahkan ke pathway yang dipilih
- Tidak ada dialog yang muncul
- Transisi mulus

#### Jika Ada Checklist yang Belum Lengkap:

**Step 1: Dialog Peringatan Pertama**
```
┌─────────────────────────────────────────┐
│ ⚠️ Checklist Belum Lengkap              │
├─────────────────────────────────────────┤
│ Anda belum menyelesaikan semua          │
│ checklist pada langkah sebelumnya.      │
│ Apakah Anda yakin ingin melanjutkan?    │
├─────────────────────────────────────────┤
│        [Kembali]  [Ya, Lanjutkan]       │
└─────────────────────────────────────────┘
```
- **Kembali**: Tutup dialog, kembali ke checklist untuk melengkapi
- **Ya, Lanjutkan**: Lanjut ke dialog input alasan

**Step 2: Dialog Input Alasan**
```
┌─────────────────────────────────────────┐
│ Alasan Tidak Melakukan Checklist        │
├─────────────────────────────────────────┤
│ Mohon jelaskan mengapa checklist        │
│ tidak dilengkapi sebelum melanjutkan    │
│ ke langkah berikutnya.                  │
├─────────────────────────────────────────┤
│ ┌─────────────────────────────────────┐ │
│ │ Masukkan alasan di sini...          │ │
│ │                                     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
├─────────────────────────────────────────┤
│        [Batal]  [Simpan & Lanjutkan]    │
└─────────────────────────────────────────┘
```
- **Textarea**: Minimal 1 karakter harus diisi
- **Batal**: Tutup dialog, kembali ke checklist
- **Simpan & Lanjutkan**: DISABLED sampai ada teks, lalu proceed

**Step 3: Dokumentasi Alasan**
Setelah alasan disimpan, muncul di step yang dilewati:
```
┌─────────────────────────────────────────┐
│ ⚠️ Checklist Dilewati                   │
│ Alasan: Lab albumin tidak tersedia      │
│ pada hari weekend, akan dilakukan       │
│ pada hari Senin                         │
└─────────────────────────────────────────┘
```
- Background: Orange muda
- Icon: Alert triangle
- Permanen tersimpan selama session

### 4. Contoh Flow Lengkap - ACS Pathway

#### Skenario: Dokter Di ER dengan STEMI Patient

**Langkah 1**: "IMMEDIATE Initial Assessment" (8 checklist items)
```
☑ 12-lead ECG within 10 minutes
☑ Vital signs: BP, HR, RR, SpO2
☑ IV access (2 large bore)
☑ Cardiac monitoring
☑ Oxygen if needed
☑ OPQRST history
☐ Risk factors assessment  ← BELUM
☐ Fibrinolysis contraindications check  ← BELUM
```
Progress: 6/8 Completed

**Langkah 2**: User mencoba klik "Primary PCI Available" di decision point

**Langkah 3**: Warning box kuning muncul SEBELUM tombol:
```
⚠️ Peringatan: Checklist Belum Lengkap
Ada checklist yang belum diselesaikan pada langkah sebelumnya.
Sistem akan meminta konfirmasi dan alasan jika Anda melanjutkan...
```

**Langkah 4**: Tombol "Primary PCI Available" sekarang:
- Border kuning (bukan teal)
- Icon kuning
- Badge: "⚠️ Click to continue (will validate checklist)"

**Langkah 5**: User klik tombol → Dialog muncul:
```
⚠️ Checklist Belum Lengkap
Anda belum menyelesaikan semua checklist...
Apakah Anda yakin ingin melanjutkan?
```

**Langkah 6**: User klik "Ya, Lanjutkan" → Dialog kedua:
```
Alasan Tidak Melakukan Checklist
[Textarea box]
```

**Langkah 7**: User ketik:
"Pasien kondisi kritis, perlu immediate cath lab. Risk factors akan dicollect sambil persiapan PCI."

**Langkah 8**: User klik "Simpan & Lanjutkan"

**Langkah 9**: Pathway berlanjut + Orange box muncul di step sebelumnya:
```
⚠️ Checklist Dilewati
Alasan: Pasien kondisi kritis, perlu immediate cath lab...
```

## Manfaat Klinis

### 1. Keselamatan Pasien
- **Proaktif**: Warning muncul SEBELUM user melanjutkan
- **Visual Cues**: Warna kuning memberi sinyal jelas ada issue
- **Double Confirmation**: 2 dialog memastikan user aware

### 2. Dokumentasi Mediko-Legal
- Semua keputusan tercatat dengan timestamp
- Alasan tertulis untuk audit
- Compliance dengan standar akreditasi

### 3. Fleksibilitas Klinis
- TIDAK memblokir pathway (emergency cases)
- Meminta justifikasi, bukan mencegah
- Balance antara protokol dan clinical judgment

### 4. Quality Improvement
- Data checklist completion rate
- Analisis alasan yang sering muncul
- Identifikasi bottleneck dalam protokol

## Technical Features

### Auto-Save System
- **No "Save" button needed**: Checklist auto-save saat di-klik
- **State Management**: React hooks (useState)
- **Persistent during session**: Data tersimpan selama user di pathway

### Intelligent Validation
```javascript
// Hanya validate checklist di steps yang VISIBLE
const getAllPreviousStepsWithCriteria = (currentIndex) => {
  // Filter hanya steps dengan criteria DAN shouldShowStep = true
  // Jadi jika ada branching, hanya validate path aktif
}
```

### Visual Feedback System
1. **Pre-validation Warning**: Yellow box sebelum decision
2. **Button State**: Border/icon color berubah
3. **Badge Message**: Dynamic text based on checklist status
4. **Post-skip Documentation**: Orange alert box

### Reset Functionality
```javascript
resetPathway = () => {
  - Clear all checklist completions
  - Clear all skip reasons  
  - Reset pathway selections
  - Back to initial state
}
```

## Use Cases by Specialty

### 1. Emergency Medicine (ACS, Stroke)
**Challenge**: Time-critical decisions
**Solution**: Allow skip with documentation
**Example**: "Code STEMI activated, cath lab ready, detailed history deferred to post-PCI"

### 2. Infectious Disease (Dengue, Typhoid)
**Challenge**: Lab delays
**Solution**: Document resource limitations
**Example**: "NS1 antigen kit habis, diagnosis based on clinical + CBC, konfirmasi serologi menyusul"

### 3. Internal Medicine (General Wards)
**Challenge**: Patient compliance, cost
**Solution**: Document patient factors
**Example**: "Pasien menolak echocardiography karena biaya, akan diulang konseling besok"

### 4. ICU/Critical Care
**Challenge**: Rapidly changing conditions
**Solution**: Document clinical prioritization
**Example**: "Pasien hemodinamik tidak stabil, fokus stabilisasi dulu, assessment lengkap setelah shock resolved"

## Best Practices

### For Clinicians
1. ✅ **Complete checklist saat dikerjakan**: Real-time documentation
2. ✅ **Alasan yang spesifik**: Bukan "lupa" atau "sibuk", tapi alasan klinis/sistem
3. ✅ **Review sebelum discharge**: Lengkapi checklist yang tertunda jika memungkinkan
4. ✅ **Gunakan sebagai reminder**: Checklist adalah memory aid, bukan burden

### For Administrators
1. ✅ **Monitor completion rates**: Target >90% untuk non-emergency pathways
2. ✅ **Analyze skip reasons**: Identify system issues (lab availability, staffing)
3. ✅ **Provide resources**: Jika sering skip karena resource, address root cause
4. ✅ **Education**: Training tentang importance of documentation

### For Quality Teams
1. ✅ **Audit trail review**: Monthly review of skipped checklists
2. ✅ **Pattern recognition**: Recurring issues = system problem, bukan individual
3. ✅ **Feedback loop**: Share findings dengan clinical teams
4. ✅ **Continuous improvement**: Update pathway berdasarkan real-world use

## Frequently Asked Questions

### Q: Apakah saya HARUS mengisi semua checklist?
**A**: Tidak wajib, tapi sangat direkomendasikan. Jika tidak lengkap, Anda harus memberikan alasan yang valid.

### Q: Apakah data tersimpan setelah browser di-close?
**A**: Tidak, ini session-based. Untuk permanent record, harus integrated dengan EMR/hospital system.

### Q: Bisa skip semua checklist?
**A**: Secara teknis bisa, tapi setiap skip memerlukan dokumentasi alasan. Sistem designed untuk encourage completion.

### Q: Bagaimana jika emergency life-threatening?
**A**: Proceed immediately, lalu document alasan: "Life-threatening emergency, immediate intervention required, documentation completed post-stabilization"

### Q: Apakah checklist bisa di-edit setelah pathway selesai?
**A**: Ya, checklist bisa di-complete kapanpun during pathway. Gunakan untuk update retrospective.

## Future Enhancements (Roadmap)

### Phase 2
- [ ] **Time tracking**: Timestamp untuk setiap checklist completion
- [ ] **User attribution**: Siapa yang complete/skip each item
- [ ] **Export functionality**: Generate PDF summary untuk medical record

### Phase 3
- [ ] **Analytics dashboard**: Completion rates by pathway/department
- [ ] **Smart suggestions**: AI suggest common skip reasons
- [ ] **Integration**: Connect to EMR untuk permanent storage

### Phase 4
- [ ] **Customizable checklists**: Hospital-specific modifications
- [ ] **Multi-language**: English + Indonesian toggle
- [ ] **Mobile optimization**: Better UX on tablets/phones

---

**Last Updated**: December 2024
**Applies to**: All pathways using PathwayFlowchart component
**Pathways with feature**: Dengue, Typhoid, Malaria, TB, Pneumonia, ACS (total 6 pathways, 300+ checklists)