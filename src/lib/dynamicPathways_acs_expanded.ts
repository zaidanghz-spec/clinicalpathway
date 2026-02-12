// EXPANDED ACS PATHWAY - Copy this to replace ACS section in dynamicPathways.ts

  // ACUTE CORONARY SYNDROME (ACS) - PERKI 2018 + ESC 2020
  'acs': {
    diseaseId: 'acs',
    diseaseName: 'Acute Coronary Syndrome (Sindrom Koroner Akut)',
    startNodeId: 'acs-initial',
    nodes: {
      'acs-initial': {
        id: 'acs-initial',
        type: 'checklist',
        title: 'Initial Assessment ACS - Dalam 10 Menit Pertama',
        description: 'ABCDE + 12-lead ECG <10 menit + Initial medications',
        items: [
          {
            id: 'acs-time-arrival',
            title: 'Catat Waktu Kedatangan & Onset Nyeri',
            description: 'Door time + onset nyeri dada (untuk hitung door-to-balloon/needle time)',
            required: true,
            category: 'documentation'
          },
          {
            id: 'acs-airway',
            title: 'Airway Assessment',
            description: 'Pastikan jalan napas paten, tidak ada obstruksi',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-breathing',
            title: 'Breathing: RR, SpO2, Auskultasi Paru',
            description: 'Check respiratory rate (12-20x/menit), SpO2 (target >94%), ronki (tanda edema paru)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-circulation',
            title: 'Circulation: HR, BP, Perfusi',
            description: 'Heart rate, Blood pressure (kedua lengan), CRT, akral, nadi perifer',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-disability',
            title: 'Disability: GCS, Kesadaran',
            description: 'Glasgow Coma Scale 15 (composmentis), tanda syok/hipoperfusi serebral',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-chest-pain-opqrst',
            title: 'OPQRST Nyeri Dada',
            description: 'Onset (kapan mulai), Provocation (aktivitas/istirahat), Quality (crushing/pressure/terbakar), Radiation (lengan kiri/rahang/punggung), Severity (0-10), Time (durasi)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-risk-factors',
            title: 'Identifikasi Faktor Risiko Kardiovaskular',
            description: 'DM, hipertensi, dislipidemia, merokok, riwayat keluarga CAD, obesitas',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-o2-if-needed',
            title: 'Oksigen Jika SpO2 <94%',
            description: 'Nasal kanul 2-4 L/menit, target SpO2 94-98%. JANGAN berikan O2 rutin jika saturasi normal (ESC 2020)',
            required: true,
            category: 'medication'
          },
          {
            id: 'acs-iv-access',
            title: 'Pasang IV Line (18G atau Lebih Besar)',
            description: 'Minimal 1 jalur IV perifer dengan abocath besar (18G) untuk akses obat dan cairan',
            required: true,
            category: 'action'
          },
          {
            id: 'acs-cardiac-monitor',
            title: 'Pasang Cardiac Monitor',
            description: 'Monitoring kontinyu EKG, deteksi aritmia (VT, VF, bradiaritmia)',
            required: true,
            category: 'action'
          },
          {
            id: 'acs-ecg-10min',
            title: 'EKG 12-Lead dalam 10 Menit (KRUSIAL!)',
            description: 'Tentukan STEMI vs NSTEMI/UA. Ulangi tiap 15-30 menit jika nyeri persisten',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-cardiac-markers',
            title: 'Ambil Darah: Troponin, CK-MB, Darah Lengkap, Elektrolit, Fungsi Ginjal, Lipid, Gula Darah',
            description: 'Troponin I/T (gold standard cardiac biomarker), JANGAN tunggu hasil untuk terapi awal!',
            required: true,
            category: 'assessment'
          },
          {
            id: 'acs-chest-xray',
            title: 'Foto Thorax AP/PA (Jika Memungkinkan)',
            description: 'Evaluasi kardiomegali, edema paru, diagnosis banding (pneumothorax, diseksi aorta)',
            required: false,
            category: 'assessment'
          }
        ]
      },

      'acs-ecg-interpretation': {
        id: 'acs-ecg-interpretation',
        type: 'decision',
        title: 'Interpretasi EKG 12-Lead',
        description: 'Klasifikasi ACS berdasarkan EKG → Menentukan strategi reperfusi',
        warningLevel: 'critical',
        branches: [
          {
            id: 'stemi',
            title: 'STEMI (ST-Elevation MI)',
            description: 'ST elevasi ≥1mm (0.1mV) di ≥2 lead bersebelahan, LBBB baru, ST depresi V1-V3 (posterior MI), Sgarbossa criteria',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'stemi-immediate-treatment',
            riskLevel: 'high'
          },
          {
            id: 'nstemi-ua',
            title: 'NSTEMI / Unstable Angina',
            description: 'ST depresi, T inversi, gelombang Q patologis, ATAU EKG normal tapi troponin positif/nyeri angina tipikal',
            icon: '⚠️',
            color: 'orange',
            nextNodeId: 'nstemi-immediate-treatment',
            riskLevel: 'medium'
          }
        ]
      },

      // ========== STEMI PATHWAY ==========
      
      'stemi-immediate-treatment': {
        id: 'stemi-immediate-treatment',
        type: 'checklist',
        title: 'STEMI: Immediate Treatment - TIME IS MUSCLE!',
        description: 'Target: Door-to-Balloon <90 min atau Door-to-Needle <30 min',
        items: [
          {
            id: 'stemi-aspirin-load',
            title: 'Aspirin 160-320mg (KUNYAH) - STAT',
            description: 'Loading dose Aspirin, KUNYAH untuk absorpsi cepat, kecuali alergi atau perdarahan aktif GI',
            required: true,
            category: 'medication'
          },
          {
            id: 'stemi-p2y12-inhibitor',
            title: 'P2Y12 Inhibitor: Clopidogrel 600mg ATAU Ticagrelor 180mg',
            description: 'Dual antiplatelet therapy. Ticagrelor lebih kuat (PLATO trial) tapi lebih mahal. Clopidogrel 600mg loading jika akan fibrinolisis',
            required: true,
            category: 'medication'
          },
          {
            id: 'stemi-anticoagulation',
            title: 'Antikoagulan: UFH atau LMWH',
            description: 'UFH 60 IU/kg bolus IV (max 4000 IU) + infus 12 IU/kg/jam ATAU Enoxaparin 30mg IV bolus + 1mg/kg SC q12h',
            required: true,
            category: 'medication'
          },
          {
            id: 'stemi-morphine-if-needed',
            title: 'Morphine Sulfate 2-4mg IV (Jika Nyeri Berat)',
            description: 'PRN untuk nyeri tidak hilang dengan nitrat. Hati-hati efek depresi napas & hipotensi',
            required: false,
            category: 'medication'
          },
          {
            id: 'stemi-nitrate-sl',
            title: 'Nitrogliserin SL 0.4mg (Jika SBP >90 mmHg)',
            description: 'Sublingual tiap 5 menit max 3 dosis. KONTRAINDIKASI: SBP <90, RV infarct, PDE-5 inhibitor <24h',
            required: false,
            category: 'medication'
          },
          {
            id: 'stemi-beta-blocker-oral',
            title: 'Beta-Blocker Oral (Jika Tidak Ada Kontraindikasi)',
            description: 'Bisoprolol 2.5-5mg atau Metoprolol 25-50mg PO. HINDARI jika: bradikardi <60, SBP <100, tanda gagal jantung akut, AV block',
            required: false,
            category: 'medication'
          },
          {
            id: 'stemi-statin-high-dose',
            title: 'Statin Dosis Tinggi - Atorvastatin 40-80mg',
            description: 'STAT dose untuk stabilisasi plak. Target LDL <70 mg/dL',
            required: true,
            category: 'medication'
          },
          {
            id: 'stemi-acei-if-stable',
            title: 'ACE Inhibitor (Jika Hemodinamik Stabil)',
            description: 'Captopril 6.25mg test dose ATAU Ramipril 2.5mg. Hindari jika SBP <100 atau syok',
            required: false,
            category: 'medication'
          },
          {
            id: 'stemi-activate-cath-lab',
            title: 'Aktivasi Cath Lab / Konsul Kardiologi STAT',
            description: 'Hubungi interventional cardiologist segera untuk primary PCI',
            required: true,
            category: 'action'
          },
          {
            id: 'stemi-informed-consent',
            title: 'Informed Consent untuk Reperfusion Therapy',
            description: 'Jelaskan risiko PCI/fibrinolisis: perdarahan, stroke, re-infarction, kematian (<1% untuk PCI)',
            required: true,
            category: 'documentation'
          }
        ]
      },

      'stemi-reperfusion-decision': {
        id: 'stemi-reperfusion-decision',
        type: 'decision',
        title: 'Strategi Reperfusi STEMI',
        description: 'Pilih berdasarkan waktu onset, ketersediaan fasilitas, dan kontraindikasi',
        warningLevel: 'critical',
        branches: [
          {
            id: 'primary-pci',
            title: 'Primary PCI (PILIHAN TERBAIK)',
            description: 'Cath lab tersedia, door-to-balloon <90 min (atau <120 min jika transfer), <12 jam onset',
            icon: '🏥',
            color: 'blue',
            nextNodeId: 'pci-preparation',
            riskLevel: 'low'
          },
          {
            id: 'fibrinolysis',
            title: 'Fibrinolisis (Thrombolytic Therapy)',
            description: 'PCI tidak tersedia/delay >120 min, <12 jam onset (ideal <3 jam), TIDAK ADA kontraindikasi',
            icon: '💉',
            color: 'orange',
            nextNodeId: 'fibrinolysis-protocol',
            riskLevel: 'medium'
          },
          {
            id: 'transfer-pci-center',
            title: 'Transfer ke PCI Center',
            description: 'Tidak ada cath lab di RS, transfer time <120 min, ambulans dengan ACLS ready',
            icon: '🚑',
            color: 'purple',
            nextNodeId: 'transfer-protocol',
            riskLevel: 'medium'
          }
        ]
      },

      'pci-preparation': {
        id: 'pci-preparation',
        type: 'checklist',
        title: 'Persiapan Primary PCI',
        description: 'Pre-procedural checklist',
        items: [
          {
            id: 'pci-activate-team',
            title: 'Aktivasi Tim Cath Lab',
            description: 'Interventional cardiologist, cath lab nurse, radiographer, anesthesiologist (jika perlu)',
            required: true,
            category: 'action'
          },
          {
            id: 'pci-access-site',
            title: 'Tentukan Akses: Radial vs Femoral',
            description: 'Radial preferred (MATRIX trial: ↓ bleeding, ↓ mortality). Femoral jika anatomis sulit atau syok kardiogenik',
            required: true,
            category: 'action'
          },
          {
            id: 'pci-shave-prep',
            title: 'Persiapan Area Akses',
            description: 'Shave & disinfeksi area radial/femoral dengan chlorhexidine',
            required: true,
            category: 'action'
          },
          {
            id: 'pci-additional-antiplatelet',
            title: 'Consider GP IIb/IIIa Inhibitor (Jika Large Thrombus Burden)',
            description: 'Tirofiban atau Eptifibatide jika TIMI flow <3 atau large clot',
            required: false,
            category: 'medication'
          },
          {
            id: 'pci-renal-protection',
            title: 'Proteksi Fungsi Ginjal',
            description: 'Hidrasi NaCl 0.9% 1 mL/kg/jam, N-acetylcysteine 600mg bid (kontroversial), hindari contrast overload',
            required: true,
            category: 'medication'
          },
          {
            id: 'pci-perform-procedure',
            title: 'Lakukan Coronary Angiography + PCI',
            description: 'Identifikasi culprit lesion, wire crossing, balloon angioplasty, stent implantation (DES preferred)',
            required: true,
            category: 'action'
          },
          {
            id: 'pci-post-procedure-check',
            title: 'Post-PCI Assessment',
            description: 'TIMI flow grade, hemostasis di access site, EKG post-PCI (ST resolution?), komplikasi (diseksi, perforasi, no-reflow)',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'fibrinolysis-protocol': {
        id: 'fibrinolysis-protocol',
        type: 'checklist',
        title: 'Protokol Fibrinolisis (Thrombolytic Therapy)',
        description: 'Door-to-needle time <30 menit',
        items: [
          {
            id: 'fibrinolysis-absolute-contraindications',
            title: 'Check Kontraindikasi ABSOLUT',
            description: 'Stroke hemoragik (KAPAN PUN), stroke iskemik <3 bulan, tumor SSP, trauma kepala berat <3 bulan, perdarahan aktif, suspected aortic dissection',
            required: true,
            category: 'safety'
          },
          {
            id: 'fibrinolysis-relative-contraindications',
            title: 'Check Kontraindikasi RELATIF',
            description: 'TIA <6 bulan, antikoagulan oral, hamil, trauma/CPR >10 menit, operasi mayor <3 minggu, puncture non-compressible, GI bleeding <1 bulan, refractory hypertension (SBP >180)',
            required: true,
            category: 'safety'
          },
          {
            id: 'fibrinolysis-choose-agent',
            title: 'Pilih Agen Fibrinolitik',
            description: 'Streptokinase 1.5 juta IU IV dalam 60 menit (non-fibrin-specific, murah) ATAU Tenecteplase/TNK (weight-based single bolus, fibrin-specific, lebih mahal)',
            required: true,
            category: 'medication'
          },
          {
            id: 'fibrinolysis-streptokinase-protocol',
            title: 'Jika Streptokinase: 1.5 Juta IU dalam 100 mL NaCl 0.9% Drip 60 Menit',
            description: 'Monitor BP tiap 15 menit (risiko hipotensi), siapkan adrenalin & steroid jika reaksi alergi',
            required: false,
            category: 'medication'
          },
          {
            id: 'fibrinolysis-tnk-protocol',
            title: 'Jika TNK: Weight-Based Single Bolus IV',
            description: '<60kg=30mg, 60-69kg=35mg, 70-79kg=40mg, 80-89kg=45mg, ≥90kg=50mg. Push IV dalam 5-10 detik',
            required: false,
            category: 'medication'
          },
          {
            id: 'fibrinolysis-adjunctive-anticoagulation',
            title: 'Antikoagulan Adjunctive',
            description: 'UFH bolus 60 IU/kg (max 4000) + infus 12 IU/kg/jam (target aPTT 1.5-2x control) ATAU Enoxaparin 30mg IV + 1mg/kg SC q12h',
            required: true,
            category: 'medication'
          },
          {
            id: 'fibrinolysis-monitor-reperfusion',
            title: 'Monitor Tanda Reperfusi (15-60 Menit Post-Lytic)',
            description: 'ST elevasi turun >50%, nyeri dada menghilang, aritmia reperfusi (accelerated idioventricular rhythm, VT/VF), peak CK-MB awal',
            required: true,
            category: 'assessment'
          },
          {
            id: 'fibrinolysis-monitor-bleeding',
            title: 'Monitor Komplikasi Perdarahan',
            description: 'ICH (sakit kepala, muntah, penurunan kesadaran), GI bleeding, hematuria, puncture site bleeding. Stop jika perdarahan mayor',
            required: true,
            category: 'safety'
          },
          {
            id: 'fibrinolysis-ecg-90min',
            title: 'EKG Ulang 90 Menit Post-Fibrinolisis',
            description: 'Evaluasi ST resolution. Jika ST tetap elevasi >50% = FAILED LYSIS → Rescue PCI',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'fibrinolysis-success-decision': {
        id: 'fibrinolysis-success-decision',
        type: 'decision',
        title: 'Evaluasi Keberhasilan Fibrinolisis',
        description: 'Berdasarkan clinical response dan EKG 90 menit',
        warningLevel: 'warning',
        branches: [
          {
            id: 'fibrinolysis-success',
            title: 'Fibrinolisis BERHASIL',
            description: 'ST turun >50%, nyeri hilang, reperfusion arrhythmia, hemodinamik stabil',
            icon: '✅',
            color: 'green',
            nextNodeId: 'post-fibrinolysis-success',
            riskLevel: 'low'
          },
          {
            id: 'fibrinolysis-failed',
            title: 'Fibrinolisis GAGAL (Failed Lysis)',
            description: 'ST tetap elevasi >50%, nyeri persisten, hemodinamik tidak stabil',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'rescue-pci',
            riskLevel: 'high'
          }
        ]
      },

      'post-fibrinolysis-success': {
        id: 'post-fibrinolysis-success',
        type: 'checklist',
        title: 'Post-Fibrinolisis (Successful Reperfusion)',
        items: [
          {
            id: 'post-lysis-continue-antiplatelet',
            title: 'Lanjutkan Dual Antiplatelet Therapy',
            description: 'Aspirin 75-100mg OD + Clopidogrel 75mg OD untuk minimal 12 bulan',
            required: true,
            category: 'medication'
          },
          {
            id: 'post-lysis-angiography-plan',
            title: 'Rencanakan Angiografi dalam 3-24 Jam',
            description: 'Pharmacoinvasive strategy: angiografi + PCI jika perlu untuk residual stenosis',
            required: true,
            category: 'action'
          },
          {
            id: 'post-lysis-monitoring',
            title: 'Monitoring di ICCU/CCU',
            description: 'Cardiac monitoring, observasi aritmia, reinfarction, mechanical complications',
            required: true,
            category: 'action'
          }
        ]
      },

      'rescue-pci': {
        id: 'rescue-pci',
        type: 'checklist',
        title: 'Rescue PCI (Failed Fibrinolysis)',
        description: 'Emergency PCI after failed lysis',
        items: [
          {
            id: 'rescue-activate-cath',
            title: 'Aktivasi Cath Lab STAT',
            description: 'Emergency rescue PCI untuk failed fibrinolysis',
            required: true,
            category: 'action'
          },
          {
            id: 'rescue-transfer-if-needed',
            title: 'Transfer ke PCI Center (Jika Tidak Ada Fasilitas)',
            description: 'Ambulans dengan ACLS, lanjutkan antikoagulan dan antiplatelet',
            required: false,
            category: 'action'
          },
          {
            id: 'rescue-high-bleeding-risk',
            title: 'Waspadai Risiko Perdarahan Lebih Tinggi',
            description: 'Post-lytic state meningkatkan risiko bleeding saat PCI',
            required: true,
            category: 'safety'
          }
        ]
      },

      'transfer-protocol': {
        id: 'transfer-protocol',
        type: 'checklist',
        title: 'Transfer ke PCI Center',
        items: [
          {
            id: 'transfer-contact-receiving',
            title: 'Hubungi RS Rujukan - Konfirmasi Cath Lab Ready',
            description: 'Pre-notify receiving hospital, confirm cath lab availability',
            required: true,
            category: 'action'
          },
          {
            id: 'transfer-continue-meds',
            title: 'Lanjutkan Dual Antiplatelet + Antikoagulan Selama Transfer',
            description: 'Aspirin, P2Y12 inhibitor, heparin infusion',
            required: true,
            category: 'medication'
          },
          {
            id: 'transfer-acls-capable-ambulance',
            title: 'Ambulans dengan Kemampuan ACLS',
            description: 'Paramedic terlatih, defibrillator, obat-obat resusitasi',
            required: true,
            category: 'action'
          },
          {
            id: 'transfer-monitoring-enroute',
            title: 'Monitoring Kontinyu Selama Transfer',
            description: 'Cardiac monitor, pulse oximetry, BP, siap atasi aritmia/komplikasi',
            required: true,
            category: 'action'
          }
        ]
      },

      // ========== NSTEMI PATHWAY ==========

      'nstemi-immediate-treatment': {
        id: 'nstemi-immediate-treatment',
        type: 'checklist',
        title: 'NSTEMI/UA: Initial Management',
        description: 'Anti-ischemic & antithrombotic therapy + risk stratification',
        items: [
          {
            id: 'nstemi-aspirin',
            title: 'Aspirin 160-320mg Loading Dose (Kunyah)',
            description: 'STAT, kecuali alergi atau perdarahan aktif',
            required: true,
            category: 'medication'
          },
          {
            id: 'nstemi-p2y12',
            title: 'P2Y12 Inhibitor: Ticagrelor 180mg ATAU Clopidogrel 300mg',
            description: 'Ticagrelor preferred (PLATO trial) untuk NSTEMI moderate-high risk',
            required: true,
            category: 'medication'
          },
          {
            id: 'nstemi-anticoagulation',
            title: 'Antikoagulan: Fondaparinux 2.5mg SC OD (Pilihan) ATAU Enoxaparin 1mg/kg SC q12h',
            description: 'Fondaparinux lowest bleeding risk (OASIS-5 trial). Hindari UFH kecuali akan angiografi <24h',
            required: true,
            category: 'medication'
          },
          {
            id: 'nstemi-beta-blocker',
            title: 'Beta-Blocker: Bisoprolol 2.5-5mg atau Metoprolol 25-50mg',
            description: 'Kecuali kontraindikasi: bradikardi, hipotension, tanda gagal jantung, COPD berat',
            required: false,
            category: 'medication'
          },
          {
            id: 'nstemi-nitrate-sl-iv',
            title: 'Nitrat: Sublingual ATAU IV Infusion (Jika Nyeri Persisten)',
            description: 'NTG SL 0.4mg q5min PRN ATAU IV infusion 10-200 mcg/min. Hindari jika SBP <90, RV infarct',
            required: false,
            category: 'medication'
          },
          {
            id: 'nstemi-morphine-prn',
            title: 'Morphine 2-4mg IV (Jika Nyeri Tidak Teratasi Nitrat)',
            description: 'PRN untuk nyeri berat, hati-hati depresi napas',
            required: false,
            category: 'medication'
          },
          {
            id: 'nstemi-statin',
            title: 'Statin High-Intensity: Atorvastatin 40-80mg',
            description: 'STAT dose untuk plak stabilization',
            required: true,
            category: 'medication'
          },
          {
            id: 'nstemi-acei',
            title: 'ACE Inhibitor (Jika Hemodinamik Stabil)',
            description: 'Captopril 6.25mg test dose atau Ramipril 2.5mg, terutama jika ada tanda LV dysfunction',
            required: false,
            category: 'medication'
          },
          {
            id: 'nstemi-check-troponin',
            title: 'Check Troponin I/T (Baseline dan Serial)',
            description: 'Baseline + ulang 3-6 jam. Troponin naik = NSTEMI. Troponin normal + EKG normal = Unstable Angina',
            required: true,
            category: 'assessment'
          },
          {
            id: 'nstemi-echo',
            title: 'Echocardiography (Jika Memungkinkan)',
            description: 'Evaluasi LV function (EF), wall motion abnormality, komplikasi mekanik, diagnosis banding',
            required: false,
            category: 'assessment'
          }
        ]
      },

      'nstemi-grace-score': {
        id: 'nstemi-grace-score',
        type: 'checklist',
        title: 'Hitung GRACE Risk Score',
        description: 'Risk stratification untuk timing angiografi',
        items: [
          {
            id: 'grace-age',
            title: 'Age (Umur Pasien)',
            description: 'Variable GRACE: Age in years',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-hr',
            title: 'Heart Rate (Denyut Jantung)',
            description: 'Variable GRACE: Heart rate (beats/min)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-sbp',
            title: 'Systolic Blood Pressure',
            description: 'Variable GRACE: SBP (mmHg)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-creatinine',
            title: 'Serum Creatinine',
            description: 'Variable GRACE: Creatinine level (mg/dL atau μmol/L)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-killip-class',
            title: 'Killip Class (Tanda Gagal Jantung)',
            description: 'I=no CHF, II=rales/S3, III=pulmonary edema, IV=cardiogenic shock',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-cardiac-arrest',
            title: 'Cardiac Arrest at Admission?',
            description: 'Variable GRACE: Apakah ada cardiac arrest saat tiba?',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-st-deviation',
            title: 'ST Segment Deviation di EKG?',
            description: 'Variable GRACE: ST depression atau transient ST elevation',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-elevated-cardiac-enzymes',
            title: 'Elevated Cardiac Enzymes (Troponin)?',
            description: 'Variable GRACE: Troponin positif?',
            required: true,
            category: 'assessment'
          },
          {
            id: 'grace-calculate-total',
            title: 'Hitung Total GRACE Score',
            description: 'Use online calculator or table. Score range 1-372. <109=Low, 109-140=Intermediate, >140=High risk',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'nstemi-risk-stratification': {
        id: 'nstemi-risk-stratification',
        type: 'decision',
        title: 'Risk Stratification NSTEMI (GRACE Score)',
        description: 'Menentukan timing invasive strategy',
        warningLevel: 'warning',
        branches: [
          {
            id: 'grace-very-high-risk',
            title: 'Very High Risk (GRACE >140) ATAU Unstable',
            description: 'Angiografi EMERGENCY (<2 jam): hemodinamik unstable, angina refractory, aritmia life-threatening, mechanical complications, recurrent ST changes',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'nstemi-immediate-angiography',
            riskLevel: 'high'
          },
          {
            id: 'grace-high-risk',
            title: 'High Risk (GRACE 109-140)',
            description: 'Early invasive strategy: Angiografi dalam 24 jam',
            icon: '⚡',
            color: 'orange',
            nextNodeId: 'nstemi-early-invasive',
            riskLevel: 'medium'
          },
          {
            id: 'grace-low-risk',
            title: 'Low Risk (GRACE <109)',
            description: 'Selective invasive strategy: Angiografi dalam 72 jam ATAU stress test dulu',
            icon: '✅',
            color: 'green',
            nextNodeId: 'nstemi-conservative',
            riskLevel: 'low'
          }
        ]
      },

      'nstemi-immediate-angiography': {
        id: 'nstemi-immediate-angiography',
        type: 'checklist',
        title: 'NSTEMI Very High Risk - Immediate Angiography (<2 Jam)',
        items: [
          {
            id: 'immediate-angio-activate',
            title: 'Aktivasi Cath Lab STAT',
            description: 'Emergency coronary angiography untuk very high risk NSTEMI',
            required: true,
            category: 'action'
          },
          {
            id: 'immediate-angio-stabilize',
            title: 'Stabilisasi Hemodinamik',
            description: 'IV fluids jika hipotensi, inotropes/vasopressors jika syok, IABP jika cardiogenic shock',
            required: true,
            category: 'action'
          },
          {
            id: 'immediate-angio-continue-anticoagulation',
            title: 'Lanjutkan Antikoagulan',
            description: 'Switch ke UFH untuk angiografi: bolus 70-100 IU/kg, target ACT 250-350',
            required: true,
            category: 'medication'
          },
          {
            id: 'immediate-angio-procedure',
            title: 'Coronary Angiography + Ad-Hoc PCI',
            description: 'Identifikasi culprit lesion, PCI jika anatomis suitable, CABG jika left main/3-vessel disease severe',
            required: true,
            category: 'action'
          }
        ]
      },

      'nstemi-early-invasive': {
        id: 'nstemi-early-invasive',
        type: 'checklist',
        title: 'NSTEMI High Risk - Early Invasive (<24 Jam)',
        items: [
          {
            id: 'early-invasive-schedule',
            title: 'Schedule Angiografi dalam 24 Jam',
            description: 'Koordinasi dengan tim kateterisasi jantung',
            required: true,
            category: 'action'
          },
          {
            id: 'early-invasive-optimize-medical',
            title: 'Optimalisasi Terapi Medis',
            description: 'Dual antiplatelet, antikoagulan, beta-blocker, statin, ACE-I, kontrol nyeri',
            required: true,
            category: 'medication'
          },
          {
            id: 'early-invasive-monitoring',
            title: 'Monitoring Ketat di ICCU/CCU',
            description: 'Cardiac monitoring, observasi nyeri berulang, perubahan EKG, aritmia',
            required: true,
            category: 'action'
          },
          {
            id: 'early-invasive-pre-cath-prep',
            title: 'Persiapan Pre-Catheterization',
            description: 'Informed consent, puasa 6 jam, hidrasi, cek fungsi ginjal, stop metformin 48h jika eGFR <60',
            required: true,
            category: 'action'
          }
        ]
      },

      'nstemi-conservative': {
        id: 'nstemi-conservative',
        type: 'checklist',
        title: 'NSTEMI Low Risk - Selective Invasive Strategy',
        items: [
          {
            id: 'conservative-medical-therapy',
            title: 'Optimalisasi Terapi Medis',
            description: 'Dual antiplatelet (Aspirin + Clopidogrel/Ticagrelor), beta-blocker, statin, ACE-I',
            required: true,
            category: 'medication'
          },
          {
            id: 'conservative-observation',
            title: 'Observasi 48-72 Jam',
            description: 'Monitor nyeri berulang, perubahan EKG, troponin serial, hemodinamik',
            required: true,
            category: 'assessment'
          },
          {
            id: 'conservative-stress-test',
            title: 'Stress Test Sebelum Discharge (Jika Low Risk)',
            description: 'Treadmill exercise test ATAU dobutamine stress echo ATAU myocardial perfusion imaging',
            required: true,
            category: 'assessment'
          },
          {
            id: 'conservative-angiography-if-positive',
            title: 'Angiografi Jika Stress Test Positif ATAU Gejala Berulang',
            description: 'Invasive strategy jika bukti iskemia inducible atau angina rekuren',
            required: false,
            category: 'action'
          },
          {
            id: 'conservative-discharge-planning',
            title: 'Discharge Planning & Secondary Prevention',
            description: 'Edukasi faktor risiko, target LDL <70, kontrol DM/hipertensi, stop merokok, cardiac rehab',
            required: true,
            category: 'documentation'
          }
        ]
      },

      // ========== POST-INTERVENTION (Common for All Pathways) ==========

      'post-acs-care': {
        id: 'post-acs-care',
        type: 'checklist',
        title: 'Post-ACS Care & Secondary Prevention',
        description: 'Long-term management semua pasien ACS',
        items: [
          {
            id: 'post-acs-dapt',
            title: 'Dual Antiplatelet Therapy (DAPT) Minimal 12 Bulan',
            description: 'Aspirin 75-100mg OD + P2Y12 inhibitor (Clopidogrel 75mg atau Ticagrelor 90mg bid)',
            required: true,
            category: 'medication'
          },
          {
            id: 'post-acs-statin',
            title: 'Statin High-Intensity untuk Target LDL <70 mg/dL',
            description: 'Atorvastatin 40-80mg atau Rosuvastatin 20-40mg',
            required: true,
            category: 'medication'
          },
          {
            id: 'post-acs-beta-blocker',
            title: 'Beta-Blocker (Terutama Jika EF <40%)',
            description: 'Bisoprolol, Carvedilol, atau Metoprolol succinate',
            required: true,
            category: 'medication'
          },
          {
            id: 'post-acs-acei-arb',
            title: 'ACE Inhibitor atau ARB (Terutama Jika EF <40%, DM, Hipertensi)',
            description: 'Ramipril, Perindopril, Lisinopril, atau Valsartan',
            required: true,
            category: 'medication'
          },
          {
            id: 'post-acs-lifestyle',
            title: 'Modifikasi Gaya Hidup',
            description: 'Stop merokok, diet jantung sehat (↓saturated fat, ↑omega-3), exercise 150 min/week, penurunan BB jika overweight',
            required: true,
            category: 'documentation'
          },
          {
            id: 'post-acs-cardiac-rehab',
            title: 'Rujuk ke Program Cardiac Rehabilitation',
            description: 'Supervised exercise training, edukasi, psychological support',
            required: true,
            category: 'action'
          },
          {
            id: 'post-acs-follow-up',
            title: 'Follow-Up: Echo 6-8 Minggu, Lipid Profile 4-6 Minggu',
            description: 'Evaluasi LV function recovery, target lipid tercapai',
            required: true,
            category: 'documentation'
          }
        ]
      }
    }
  }
