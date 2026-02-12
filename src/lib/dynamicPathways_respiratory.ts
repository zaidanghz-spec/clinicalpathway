// RESPIRATORY PATHWAY - ADD THIS TO dynamicPathways.ts BEFORE THE FINAL };

  // ISPA NON-PNEUMONIA (PRIMARY CARE RESPIRATORY) - PPK Indonesia + PAPDI
  'ispa-non-pneumonia': {
    diseaseId: 'ispa-non-pneumonia',
    diseaseName: 'ISPA Non-Pneumonia (Primary Care Respiratory Infections)',
    startNodeId: 'respiratory-triage',
    nodes: {
      // ENTRY NODE - TRIAGE
      'respiratory-triage': {
        id: 'respiratory-triage',
        type: 'checklist',
        title: 'Triage & Vital Signs - Red Flag Assessment',
        description: 'PRIORITAS: Identifikasi kasus yang perlu RUJUK SEGERA',
        items: [
          {
            id: 'check-spo2',
            title: 'SpO₂ Saturasi Oksigen',
            description: 'Normal ≥92%. Jika <92% = RUJUK',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-respiratory-rate',
            title: 'Respiratory Rate (RR)',
            description: 'Normal 12-20/menit. Jika ≥30/min = RUJUK',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-heart-rate',
            title: 'Heart Rate (HR)',
            description: 'Normal 60-100/menit. Jika ≥125/min = RUJUK',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-blood-pressure',
            title: 'Blood Pressure (BP)',
            description: 'Normal SBP ≥90 mmHg. Jika <90 = RUJUK (syok)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-consciousness',
            title: 'Tingkat Kesadaran (GCS)',
            description: 'Normal = Composmentis (GCS 15). Jika penurunan kesadaran = RUJUK',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-respiratory-distress',
            title: 'Tanda Distress Napas Berat',
            description: 'Retraksi intercostal/suprasternal, penggunaan otot bantu napas, inability to speak in full sentences',
            required: true,
            category: 'assessment'
          },
          {
            id: 'check-cyanosis',
            title: 'Sianosis',
            description: 'Bibir/kuku biru = hipoksia berat → RUJUK',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'red-flag-decision': {
        id: 'red-flag-decision',
        type: 'decision',
        title: 'DECISION: Apakah Ada Red Flags?',
        description: 'Jika ADA minimal 1 red flag → RUJUK SEGERA. Jika TIDAK → lanjut skrining pneumonia',
        warningLevel: 'critical',
        branches: [
          {
            id: 'red-flags-present',
            title: 'ADA Red Flags (SpO₂<92%, RR≥30, HR≥125, SBP<90, kesadaran↓, distress berat, sianosis)',
            description: 'RUJUK SEGERA ke RS',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'rujuk-emergency',
            riskLevel: 'high'
          },
          {
            id: 'no-red-flags',
            title: 'TIDAK ADA Red Flags - Vital Signs Stabil',
            description: 'Lanjut skrining pneumonia',
            icon: '✅',
            color: 'green',
            nextNodeId: 'pneumonia-screening',
            riskLevel: 'low'
          }
        ]
      },

      'rujuk-emergency': {
        id: 'rujuk-emergency',
        type: 'checklist',
        title: 'Stabilisasi & Rujukan SEGERA',
        description: 'Pre-referral treatment',
        items: [
          {
            id: 'oxygen-spo2-target',
            title: 'Berikan Oksigen - Target SpO₂ ≥94%',
            description: 'Nasal kanul 2-6 L/min ATAU simple mask 5-10 L/min ATAU non-rebreather mask 10-15 L/min',
            required: true,
            category: 'medication'
          },
          {
            id: 'position-sitting',
            title: 'Posisi Semi-Fowler / Duduk',
            description: 'Untuk optimalisasi ekspansi paru',
            required: true,
            category: 'action'
          },
          {
            id: 'stabilize-airway',
            title: 'Pastikan Airway Paten',
            description: 'Suction jika perlu, siapkan untuk intubasi jika deteriorasi',
            required: true,
            category: 'action'
          },
          {
            id: 'iv-access-fluids',
            title: 'Pasang IV Line (Jika Hipotensi/Dehidrasi)',
            description: 'NaCl 0.9% atau RL, titrasi sesuai hemodinamik',
            required: false,
            category: 'action'
          },
          {
            id: 'call-ambulance',
            title: 'Hubungi Ambulans & RS Rujukan',
            description: 'Informasikan kondisi pasien, vital signs, terapi yang sudah diberikan',
            required: true,
            category: 'action'
          },
          {
            id: 'continue-monitoring',
            title: 'Monitoring Kontinyu Selama Menunggu Rujukan',
            description: 'SpO₂, RR, HR, BP tiap 5-15 menit',
            required: true,
            category: 'assessment'
          }
        ]
      },

      // PNEUMONIA SCREENING
      'pneumonia-screening': {
        id: 'pneumonia-screening',
        type: 'checklist',
        title: 'Skrining Tanda-Tanda Pneumonia',
        description: 'Cari tanda infeksi lower respiratory tract',
        items: [
          {
            id: 'fever-high',
            title: 'Demam ≥38°C',
            description: 'Pengukuran suhu aksila atau oral',
            required: true,
            category: 'assessment'
          },
          {
            id: 'productive-cough',
            title: 'Batuk Produktif dengan Sputum Purulen',
            description: 'Dahak kuning/hijau/kecoklatan',
            required: true,
            category: 'assessment'
          },
          {
            id: 'increased-rr',
            title: 'Respiratory Rate Meningkat (>20/min)',
            description: 'Tachypnea tanpa distress berat',
            required: true,
            category: 'assessment'
          },
          {
            id: 'crackles-rales',
            title: 'Auskultasi: Ronki Fokal / Crackles',
            description: 'Ronki basah halus/kasar di area lobar tertentu (bukan wheezing difus)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'pleuritic-chest-pain',
            title: 'Nyeri Dada Pleuritik',
            description: 'Nyeri tajam saat tarik napas dalam, batuk',
            required: false,
            category: 'assessment'
          },
          {
            id: 'dullness-percussion',
            title: 'Perkusi: Redup di Area Konsolidasi',
            description: 'Optional jika fasilitas terbatas',
            required: false,
            category: 'assessment'
          }
        ]
      },

      'pneumonia-decision': {
        id: 'pneumonia-decision',
        type: 'decision',
        title: 'DECISION: Apakah Suspek Pneumonia?',
        description: 'Jika ≥2 tanda pneumonia (demam + batuk produktif + ronki fokal) → Pneumonia Pathway. Jika TIDAK → Diferensiasi ISPA lain',
        warningLevel: 'warning',
        branches: [
          {
            id: 'pneumonia-suspected',
            title: 'SUSPEK PNEUMONIA (≥2 tanda: demam≥38°C + batuk produktif + ronki fokal)',
            description: 'Lanjut ke Pneumonia Pathway (bukan scope pathway ini)',
            icon: '🫁',
            color: 'red',
            nextNodeId: 'pneumonia-not-covered',
            riskLevel: 'high'
          },
          {
            id: 'not-pneumonia',
            title: 'BUKAN Pneumonia - Upper/Mid Respiratory Tract Infection',
            description: 'Lanjut diferensiasi ISPA non-pneumonia',
            icon: '✅',
            color: 'green',
            nextNodeId: 'differential-diagnosis',
            riskLevel: 'low'
          }
        ]
      },

      'pneumonia-not-covered': {
        id: 'pneumonia-not-covered',
        type: 'checklist',
        title: 'Pneumonia Pathway (Not Covered in This Flow)',
        description: 'Pasien suspek pneumonia memerlukan pathway terpisah',
        items: [
          {
            id: 'refer-pneumonia-pathway',
            title: 'CATATAN: Gunakan Pneumonia Pathway',
            description: 'Pathway ISPA Non-Pneumonia ini hanya untuk URTI/faringitis/sinusitis/bronkitis ringan. Pneumonia perlu pathway terpisah dengan antibiotik empiris.',
            required: true,
            category: 'documentation'
          }
        ]
      },

      // DIFFERENTIAL DIAGNOSIS - MULTIPLE BRANCHES
      'differential-diagnosis': {
        id: 'differential-diagnosis',
        type: 'decision',
        title: 'DIFERENSIASI DIAGNOSIS - Pilih Pathway Berdasarkan Gejala Dominan',
        description: '5 Pathway berbeda untuk ISPA non-pneumonia',
        warningLevel: 'info',
        branches: [
          {
            id: 'pharyngitis-pattern',
            title: 'FARINGITIS / TONSILITIS',
            description: 'Nyeri tenggorokan dominan + disfagia + tonsil hiperemis/eksudat',
            icon: '🗣️',
            color: 'red',
            nextNodeId: 'pharyngitis-centor',
            riskLevel: 'low'
          },
          {
            id: 'rhinitis-pattern',
            title: 'RHINITIS ALERGI',
            description: 'Bersin berulang + hidung gatal/berair + mata berair + TIDAK demam',
            icon: '🤧',
            color: 'blue',
            nextNodeId: 'rhinitis-identification',
            riskLevel: 'low'
          },
          {
            id: 'sinusitis-pattern',
            title: 'SINUSITIS AKUT',
            description: 'Nyeri wajah/tekanan sinus + discharge purulen + post-nasal drip',
            icon: '😷',
            color: 'yellow',
            nextNodeId: 'sinusitis-assessment',
            riskLevel: 'low'
          },
          {
            id: 'bronchitis-pattern',
            title: 'BRONKITIS AKUT',
            description: 'Batuk dominan (>5 hari) + wheeze/ronki difus + SpO₂ normal',
            icon: '🫁',
            color: 'orange',
            nextNodeId: 'bronchitis-assessment',
            riskLevel: 'low'
          },
          {
            id: 'urti-viral-pattern',
            title: 'URTI VIRAL (Common Cold)',
            description: 'Pilek + nyeri tenggorokan ringan + batuk ringan + tanpa distress',
            icon: '🤒',
            color: 'green',
            nextNodeId: 'urti-viral-assessment',
            riskLevel: 'low'
          }
        ]
      },

      // ========== PATHWAY 1: FARINGITIS / TONSILITIS ==========
      
      'pharyngitis-centor': {
        id: 'pharyngitis-centor',
        type: 'checklist',
        title: 'Penilaian Faringitis - Modified Centor Criteria',
        description: 'Untuk membedakan viral vs bacterial (Strep throat)',
        items: [
          {
            id: 'centor-fever',
            title: 'Demam >38°C?',
            description: '+1 poin jika YA',
            required: true,
            category: 'assessment'
          },
          {
            id: 'centor-exudate',
            title: 'Tonsil dengan Eksudat atau Membran Putih?',
            description: '+1 poin jika YA. Periksa orofaring',
            required: true,
            category: 'assessment'
          },
          {
            id: 'centor-lymph',
            title: 'Limfadenopati Anterior Servikal (Tender)?',
            description: '+1 poin jika YA. Palpasi KGB anterior leher',
            required: true,
            category: 'assessment'
          },
          {
            id: 'centor-no-cough',
            title: 'TIDAK Ada Batuk?',
            description: '+1 poin jika TIDAK batuk. Batuk lebih suggestif viral',
            required: true,
            category: 'assessment'
          },
          {
            id: 'centor-age',
            title: 'Usia 3-14 Tahun?',
            description: '+1 poin. Usia 15-44 = 0 poin. Usia ≥45 = -1 poin',
            required: true,
            category: 'assessment'
          },
          {
            id: 'calculate-centor-score',
            title: 'Hitung Total Centor Score (0-5)',
            description: 'Score ≤1 = viral (10-17% Strep). Score 2-3 = intermediate (28-35% Strep). Score ≥4 = bacterial likely (52% Strep)',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'pharyngitis-treatment-decision': {
        id: 'pharyngitis-treatment-decision',
        type: 'decision',
        title: 'DECISION: Terapi Faringitis Berdasarkan Centor Score',
        description: 'Low score = supportive. High score = antibiotik',
        warningLevel: 'info',
        branches: [
          {
            id: 'pharyngitis-viral-likely',
            title: 'Centor Score ≤1 - VIRAL Dominan',
            description: 'Terapi suportif tanpa antibiotik',
            icon: '🦠',
            color: 'green',
            nextNodeId: 'pharyngitis-viral-treatment',
            riskLevel: 'low'
          },
          {
            id: 'pharyngitis-bacterial-likely',
            title: 'Centor Score ≥3 - SUSPEK BAKTERIAL (Streptococcus)',
            description: 'Pertimbangan antibiotik empiris',
            icon: '🔬',
            color: 'orange',
            nextNodeId: 'pharyngitis-bacterial-treatment',
            riskLevel: 'medium'
          }
        ]
      },

      'pharyngitis-viral-treatment': {
        id: 'pharyngitis-viral-treatment',
        type: 'checklist',
        title: 'Tatalaksana Faringitis Viral',
        description: 'Supportive care - self-limiting 3-7 hari',
        items: [
          {
            id: 'paracetamol-sore-throat',
            title: 'Analgesik: Paracetamol 500mg PO tiap 6-8 jam PRN',
            description: 'Untuk nyeri tenggorokan dan demam',
            required: true,
            category: 'medication'
          },
          {
            id: 'warm-salt-gargle',
            title: 'Kumur Air Garam Hangat',
            description: '1/2 sendok teh garam dalam 1 gelas air hangat, 3-4x/hari',
            required: true,
            category: 'action'
          },
          {
            id: 'adequate-hydration',
            title: 'Hidrasi Adekuat',
            description: 'Minum 8-10 gelas/hari, hindari minuman asam/pedas',
            required: true,
            category: 'action'
          },
          {
            id: 'throat-lozenges',
            title: 'Throat Lozenges (Optional)',
            description: 'Permen pelega tenggorokan untuk sementara relief',
            required: false,
            category: 'medication'
          },
          {
            id: 'educate-viral-course',
            title: 'Edukasi: Perjalanan Penyakit Viral 3-7 Hari',
            description: 'Self-limiting, tidak perlu antibiotik. Kembali jika demam >3 hari atau gejala memburuk',
            required: true,
            category: 'documentation'
          }
        ]
      },

      'pharyngitis-bacterial-treatment': {
        id: 'pharyngitis-bacterial-treatment',
        type: 'checklist',
        title: 'Tatalaksana Faringitis Bakterial (Strep Throat)',
        description: 'Antibiotik untuk mencegah komplikasi (demam rematik, glomerulonefritis)',
        items: [
          {
            id: 'amoxicillin-strep',
            title: 'Antibiotik Pilihan: Amoxicillin 500mg PO tiap 8 jam selama 10 hari',
            description: 'ATAU Amoxicillin 1000mg PO bid selama 10 hari (compliance lebih baik)',
            required: true,
            category: 'medication'
          },
          {
            id: 'penicillin-v-alternative',
            title: 'Alternatif (Jika Tersedia): Penicillin V 500mg PO tid selama 10 hari',
            description: 'Lebih narrow spectrum, tapi kurang compliance',
            required: false,
            category: 'medication'
          },
          {
            id: 'azithromycin-allergy',
            title: 'Jika Alergi Penisilin: Azithromycin 500mg PO OD selama 3 hari',
            description: 'ATAU Cephalexin 500mg PO qid selama 10 hari (jika tidak ada riwayat anafilaksis penisilin)',
            required: false,
            category: 'medication'
          },
          {
            id: 'analgesic-strep',
            title: 'Analgesik: Paracetamol 500mg tiap 6 jam PRN',
            description: 'Untuk nyeri dan demam',
            required: true,
            category: 'medication'
          },
          {
            id: 'complete-antibiotic-course',
            title: 'Edukasi: WAJIB Habiskan Antibiotik 10 Hari',
            description: 'Meski gejala membaik dalam 48-72 jam, tetap lanjutkan untuk mencegah demam rematik',
            required: true,
            category: 'documentation'
          },
          {
            id: 'follow-up-strep',
            title: 'Follow-Up 48-72 Jam',
            description: 'Jika tidak ada perbaikan → kultur throat swab atau rujuk',
            required: true,
            category: 'documentation'
          }
        ]
      },

      // ========== PATHWAY 2: RHINITIS ALERGI ==========
      
      'rhinitis-identification': {
        id: 'rhinitis-identification',
        type: 'checklist',
        title: 'Identifikasi Rhinitis Alergi',
        description: 'Diagnosis klinis berdasarkan gejala klasik',
        items: [
          {
            id: 'sneezing-paroxysmal',
            title: 'Bersin Berulang (Paroxysmal)',
            description: 'Biasanya >5-10x berturut-turut, terutama pagi hari',
            required: true,
            category: 'assessment'
          },
          {
            id: 'nasal-itching',
            title: 'Hidung Gatal',
            description: 'Pasien sering menggosok hidung (allergic salute)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'rhinorrhea-clear',
            title: 'Rhinorrhea Jernih (Watery Discharge)',
            description: 'Ingus cair, bening, bukan purulen',
            required: true,
            category: 'assessment'
          },
          {
            id: 'nasal-congestion',
            title: 'Nasal Congestion / Hidung Tersumbat',
            description: 'Bisa unilateral atau bilateral',
            required: true,
            category: 'assessment'
          },
          {
            id: 'eye-symptoms',
            title: 'Gejala Mata: Gatal, Berair, Merah',
            description: 'Allergic conjunctivitis sering menyertai',
            required: false,
            category: 'assessment'
          },
          {
            id: 'no-fever-rhinitis',
            title: 'TIDAK Ada Demam',
            description: 'Jika ada demam → pikirkan rhinitis infeksius',
            required: true,
            category: 'assessment'
          },
          {
            id: 'allergy-history',
            title: 'Riwayat Atopi / Alergi Lain',
            description: 'Asma, dermatitis atopik, alergi makanan, riwayat keluarga',
            required: false,
            category: 'assessment'
          },
          {
            id: 'trigger-identification',
            title: 'Identifikasi Trigger (Debu, Tungau, Bulu Hewan, Polen, Udara Dingin)',
            description: 'Penting untuk edukasi avoidance',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'rhinitis-treatment': {
        id: 'rhinitis-treatment',
        type: 'checklist',
        title: 'Tatalaksana Rhinitis Alergi',
        description: 'Antihistamin + intranasal steroid untuk moderate-severe',
        items: [
          {
            id: 'antihistamine-oral',
            title: 'Antihistamin Generasi 2: Cetirizine 10mg PO OD ATAU Loratadine 10mg PO OD',
            description: 'Minimal sedasi, diminum malam hari',
            required: true,
            category: 'medication'
          },
          {
            id: 'nasal-saline-irrigation',
            title: 'Nasal Saline Irrigation',
            description: 'NaCl 0.9% spray/drops, 2-3x/hari untuk membersihkan alergen',
            required: true,
            category: 'medication'
          },
          {
            id: 'intranasal-steroid-moderate',
            title: 'Jika Gejala Moderat-Berat: Intranasal Corticosteroid',
            description: 'Fluticasone propionate spray 1-2 puff/nostril OD ATAU Mometasone furoate 2 puff/nostril OD. Onset 12-48 jam',
            required: false,
            category: 'medication'
          },
          {
            id: 'avoid-triggers',
            title: 'Edukasi Allergen Avoidance',
            description: 'Hindari trigger spesifik, cuci sprei 1x/minggu air panas, gunakan pelindung kasur anti-tungau, hindari karpet, ventilasi ruangan',
            required: true,
            category: 'documentation'
          },
          {
            id: 'avoid-decongestant-prolonged',
            title: 'HINDARI Decongestant Nasal Spray >3 Hari',
            description: 'Risiko rhinitis medicamentosa (rebound congestion)',
            required: true,
            category: 'safety'
          }
        ]
      },

      // ========== PATHWAY 3: SINUSITIS AKUT ==========
      
      'sinusitis-assessment': {
        id: 'sinusitis-assessment',
        type: 'checklist',
        title: 'Penilaian Sinusitis Akut',
        description: 'Diagnosa klinis - tidak rutin memerlukan imaging',
        items: [
          {
            id: 'facial-pain-pressure',
            title: 'Nyeri / Tekanan Wajah',
            description: 'Area maksila, frontal, atau ethmoid. Bertambah saat membungkuk',
            required: true,
            category: 'assessment'
          },
          {
            id: 'purulent-nasal-discharge',
            title: 'Nasal Discharge Purulen (Kuning/Hijau)',
            description: 'Bukan clear watery seperti rhinitis alergi',
            required: true,
            category: 'assessment'
          },
          {
            id: 'post-nasal-drip',
            title: 'Post-Nasal Drip',
            description: 'Rasa dahak turun ke tenggorokan dari hidung belakang',
            required: true,
            category: 'assessment'
          },
          {
            id: 'nasal-congestion-sinusitis',
            title: 'Hidung Tersumbat',
            description: 'Obstruksi nasal unilateral atau bilateral',
            required: true,
            category: 'assessment'
          },
          {
            id: 'hyposmia-anosmia',
            title: 'Gangguan Penciuman (Hyposmia / Anosmia)',
            description: 'Akibat obstruksi kompleks ostiomeatal',
            required: false,
            category: 'assessment'
          },
          {
            id: 'symptom-duration-sinusitis',
            title: 'Durasi Gejala',
            description: '<10 hari = kemungkinan viral. ≥10 hari ATAU worsening after 5 days = suspek bakterial',
            required: true,
            category: 'assessment'
          },
          {
            id: 'maxillary-tenderness',
            title: 'Tenderness Palpasi Sinus Maksila/Frontal',
            description: 'Nyeri tekan di area sinus',
            required: false,
            category: 'assessment'
          }
        ]
      },

      'sinusitis-duration-decision': {
        id: 'sinusitis-duration-decision',
        type: 'decision',
        title: 'DECISION: Durasi Gejala Sinusitis?',
        description: '<10 hari = viral (supportive). ≥10 hari = bacterial (antibiotik)',
        warningLevel: 'info',
        branches: [
          {
            id: 'sinusitis-viral-duration',
            title: 'Durasi <10 Hari (Viral Sinusitis)',
            description: 'Terapi simtomatik tanpa antibiotik',
            icon: '🦠',
            color: 'green',
            nextNodeId: 'sinusitis-viral-treatment',
            riskLevel: 'low'
          },
          {
            id: 'sinusitis-bacterial-duration',
            title: 'Durasi ≥10 Hari ATAU Worsening After 5 Days (Bacterial Sinusitis)',
            description: 'Pertimbangan antibiotik empiris',
            icon: '🔬',
            color: 'orange',
            nextNodeId: 'sinusitis-bacterial-treatment',
            riskLevel: 'medium'
          }
        ]
      },

      'sinusitis-viral-treatment': {
        id: 'sinusitis-viral-treatment',
        type: 'checklist',
        title: 'Tatalaksana Sinusitis Viral (Supportive)',
        description: 'Self-limiting dalam 7-10 hari',
        items: [
          {
            id: 'analgesic-sinusitis',
            title: 'Analgesik: Paracetamol 500mg tiap 6 jam ATAU Ibuprofen 400mg tiap 8 jam',
            description: 'Untuk nyeri wajah dan demam',
            required: true,
            category: 'medication'
          },
          {
            id: 'nasal-saline-irrigation-sinusitis',
            title: 'Nasal Saline Irrigation (PENTING!)',
            description: 'NaCl 0.9% spray/syringe irrigation 3-4x/hari. Membantu drainage dan membersihkan sekret',
            required: true,
            category: 'medication'
          },
          {
            id: 'decongestant-short-term',
            title: 'Decongestant Oral (Optional): Pseudoephedrine 60mg tiap 12 jam',
            description: 'Max 3-5 hari. HINDARI pada hipertensi. Alternatif: oxymetazoline nasal spray max 3 hari',
            required: false,
            category: 'medication'
          },
          {
            id: 'steam-inhalation',
            title: 'Steam Inhalation',
            description: 'Uap air hangat 2-3x/hari untuk melembabkan mukosa',
            required: true,
            category: 'action'
          },
          {
            id: 'adequate-rest-hydration',
            title: 'Istirahat & Hidrasi Adekuat',
            description: 'Minum 8-10 gelas/hari',
            required: true,
            category: 'action'
          }
        ]
      },

      'sinusitis-bacterial-treatment': {
        id: 'sinusitis-bacterial-treatment',
        type: 'checklist',
        title: 'Tatalaksana Sinusitis Bakterial',
        description: 'Antibiotik + supportive care',
        items: [
          {
            id: 'amoxicillin-sinusitis',
            title: 'Antibiotik Pilihan: Amoxicillin 500mg PO tiap 8 jam selama 5-7 hari',
            description: 'ATAU Amoxicillin 1000mg bid untuk 5-7 hari. Cukup untuk uncomplicated acute bacterial sinusitis',
            required: true,
            category: 'medication'
          },
          {
            id: 'amoxiclav-resistant',
            title: 'Jika Tidak Respon / Area Resistensi Tinggi: Amoxicillin-Clavulanate 875/125mg bid selama 5-7 hari',
            description: 'Lebih broad, cover beta-lactamase producing organisms',
            required: false,
            category: 'medication'
          },
          {
            id: 'alternative-allergy-sinusitis',
            title: 'Jika Alergi Penisilin: Doxycycline 100mg bid ATAU Levofloxacin 500mg OD',
            description: 'Fluoroquinolone reserved untuk resisten atau alergi berat',
            required: false,
            category: 'medication'
          },
          {
            id: 'supportive-sinusitis',
            title: 'Tambahan Terapi Suportif Seperti Viral Sinusitis',
            description: 'Analgesik + saline irrigation + decongestant pendek',
            required: true,
            category: 'medication'
          },
          {
            id: 'follow-up-sinusitis',
            title: 'Follow-Up dalam 48-72 Jam',
            description: 'Jika tidak membaik → imaging (CT sinus) atau rujuk THT',
            required: true,
            category: 'documentation'
          }
        ]
      },

      // ========== PATHWAY 4: BRONKITIS AKUT ==========
      
      'bronchitis-assessment': {
        id: 'bronchitis-assessment',
        type: 'checklist',
        title: 'Penilaian Bronkitis Akut',
        description: 'Batuk dominan >5 hari, biasanya viral, TIDAK perlu antibiotik rutin',
        items: [
          {
            id: 'cough-duration-bronchitis',
            title: 'Batuk Produktif / Non-Produktif >5 Hari',
            description: 'Batuk adalah gejala DOMINAN, durasi bisa sampai 3 minggu',
            required: true,
            category: 'assessment'
          },
          {
            id: 'sputum-color',
            title: 'Warna Sputum (Jika Produktif)',
            description: 'Jernih/putih/kuning/hijau. WARNA TIDAK reliabel untuk membedakan viral vs bakterial!',
            required: false,
            category: 'assessment'
          },
          {
            id: 'chest-auscultation-bronchitis',
            title: 'Auskultasi Paru: Wheeze Difus atau Ronki Difus (BUKAN Fokal)',
            description: 'Jika ronki fokal → curiga pneumonia',
            required: true,
            category: 'assessment'
          },
          {
            id: 'no-fever-or-low-grade',
            title: 'Tidak Demam ATAU Demam <38°C (Low-Grade)',
            description: 'Jika demam tinggi → pikirkan pneumonia',
            required: true,
            category: 'assessment'
          },
          {
            id: 'spo2-normal-bronchitis',
            title: 'SpO₂ Normal (≥92%)',
            description: 'Jika hipoksia → pneumonia atau eksaserbasi COPD',
            required: true,
            category: 'assessment'
          },
          {
            id: 'no-distress-bronchitis',
            title: 'TIDAK Ada Distress Napas Berat',
            description: 'RR normal, tidak ada retraksi',
            required: true,
            category: 'assessment'
          },
          {
            id: 'preceding-urti',
            title: 'Riwayat URTI Sebelumnya (Pilek/Flu)',
            description: 'Bronkitis akut sering post-viral URTI',
            required: false,
            category: 'assessment'
          }
        ]
      },

      'bronchitis-treatment': {
        id: 'bronchitis-treatment',
        type: 'checklist',
        title: 'Tatalaksana Bronkitis Akut - EVIDENCE-BASED',
        description: 'Antibiotik TIDAK RUTIN diperlukan! (90-95% kasus viral)',
        items: [
          {
            id: 'educate-viral-bronchitis',
            title: 'Edukasi: Bronkitis Akut Biasanya VIRAL (Self-Limiting 2-3 Minggu)',
            description: 'Antibiotik TIDAK mempercepat penyembuhan pada bronkitis akut tanpa komorbid',
            required: true,
            category: 'documentation'
          },
          {
            id: 'symptomatic-antitussive',
            title: 'Antitussive (Jika Batuk Sangat Mengganggu): Dextromethorphan 15mg tiap 6 jam',
            description: 'ATAU Codeine 10-20mg tiap 6 jam (resep). Bukti efektivitas lemah',
            required: false,
            category: 'medication'
          },
          {
            id: 'expectorant-bronchitis',
            title: 'Ekspektoran (Optional): Guaifenesin 200-400mg tiap 6 jam',
            description: 'Bukti efektivitas terbatas',
            required: false,
            category: 'medication'
          },
          {
            id: 'bronchodilator-wheeze',
            title: 'Jika Ada Wheeze: Salbutamol Inhaler 100mcg 1-2 puff PRN',
            description: 'Membantu jika ada bronkospasme (seperti pada asma)',
            required: false,
            category: 'medication'
          },
          {
            id: 'honey-cough',
            title: 'Madu 1 Sendok Makan (Dewasa) untuk Batuk',
            description: 'Evidence lebih baik dari OTC cough medicine!',
            required: false,
            category: 'medication'
          },
          {
            id: 'adequate-rest-fluids-bronchitis',
            title: 'Istirahat & Hidrasi Adekuat',
            description: 'Minum 8-10 gelas/hari',
            required: true,
            category: 'action'
          },
          {
            id: 'avoid-antibiotic-bronchitis',
            title: '⚠️ HINDARI Antibiotik Rutin (Kecuali Suspek Pertussis atau Komorbid COPD/Immunocompromised)',
            description: 'Antibiotik untuk bronkitis akut meningkatkan resistensi tanpa manfaat signifikan',
            required: true,
            category: 'safety'
          }
        ]
      },

      // ========== PATHWAY 5: URTI VIRAL (COMMON COLD) ==========
      
      'urti-viral-assessment': {
        id: 'urti-viral-assessment',
        type: 'checklist',
        title: 'Penilaian URTI Viral (Common Cold / Selesma)',
        description: 'Self-limiting dalam 7-10 hari',
        items: [
          {
            id: 'nasal-symptoms',
            title: 'Pilek / Hidung Tersumbat',
            description: 'Rhinorrhea jernih → kuning/hijau (normal progression, bukan indikasi antibiotik)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'sore-throat-mild',
            title: 'Nyeri Tenggorokan Ringan / Scratchy Throat',
            description: 'Tidak separah faringitis bakterial',
            required: true,
            category: 'assessment'
          },
          {
            id: 'mild-cough-urti',
            title: 'Batuk Ringan',
            description: 'Biasanya dry cough atau minimal sputum',
            required: true,
            category: 'assessment'
          },
          {
            id: 'low-grade-fever-urti',
            title: 'Demam Ringan atau Tidak Demam',
            description: 'Jika ada demam, biasanya <38°C',
            required: false,
            category: 'assessment'
          },
          {
            id: 'malaise-urti',
            title: 'Malaise / Fatigue Ringan',
            description: 'Tidak separah influenza',
            required: false,
            category: 'assessment'
          },
          {
            id: 'no-distress-urti',
            title: 'TIDAK Ada Tanda Distress',
            description: 'SpO₂ normal, RR normal, vital stabil',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'urti-treatment': {
        id: 'urti-treatment',
        type: 'checklist',
        title: 'Tatalaksana URTI Viral (Supportive Care)',
        description: 'Antibiotik TIDAK diperlukan!',
        items: [
          {
            id: 'paracetamol-urti',
            title: 'Analgesik/Antipiretik: Paracetamol 500mg tiap 6 jam PRN',
            description: 'Untuk demam dan nyeri tenggorokan',
            required: true,
            category: 'medication'
          },
          {
            id: 'rest-hydration-urti',
            title: 'Istirahat Adekuat & Hidrasi',
            description: 'Minum 8-10 gelas/hari, sup hangat, teh madu',
            required: true,
            category: 'action'
          },
          {
            id: 'saline-drops-urti',
            title: 'Nasal Saline Drops/Spray',
            description: 'Untuk membersihkan sekret nasal',
            required: true,
            category: 'medication'
          },
          {
            id: 'decongestant-optional-urti',
            title: 'Decongestant (Optional): Pseudoephedrine 60mg tiap 12 jam',
            description: 'Max 3-5 hari. HINDARI pada hipertensi',
            required: false,
            category: 'medication'
          },
          {
            id: 'vitamin-c-zinc',
            title: 'Vitamin C / Zinc (Controversial, Bukti Lemah)',
            description: 'Mungkin memperpendek durasi sedikit jika dimulai <24 jam onset',
            required: false,
            category: 'medication'
          },
          {
            id: 'educate-natural-course-urti',
            title: 'Edukasi: Natural Course 7-10 Hari, Self-Limiting',
            description: 'Kembali jika demam >3 hari, gejala >10 hari tanpa perbaikan, atau sesak napas',
            required: true,
            category: 'documentation'
          },
          {
            id: 'no-antibiotics-urti',
            title: '⚠️ TIDAK Ada Indikasi Antibiotik untuk URTI Viral',
            description: 'Meningkatkan resistensi tanpa manfaat',
            required: true,
            category: 'safety'
          }
        ]
      }
    }
  },
