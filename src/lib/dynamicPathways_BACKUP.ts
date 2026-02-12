// Dynamic Branching Clinical Pathway System
// Based on Indonesian PPK (Panduan Praktik Klinis) + WHO Guidelines

export interface PathwayChecklistItem {
  id: string;
  title: string;
  description: string;
  required: boolean;
  category: 'assessment' | 'action' | 'medication' | 'safety' | 'documentation';
}

export interface PathwayBranch {
  id: string;
  title: string;
  description: string;
  icon?: string;
  color: string;
  nextNodeId: string;
  riskLevel?: 'high' | 'medium' | 'low';
}

export interface DecisionNode {
  id: string;
  type: 'decision';
  title: string;
  description: string;
  warningLevel?: 'info' | 'warning' | 'critical';
  branches: PathwayBranch[];
}

export interface ChecklistNode {
  id: string;
  type: 'checklist';
  title: string;
  description?: string;
  items: PathwayChecklistItem[];
}

export type PathwayNode = DecisionNode | ChecklistNode;

export interface DynamicPathway {
  diseaseId: string;
  diseaseName: string;
  startNodeId: string;
  nodes: Record<string, PathwayNode>;
}

export const dynamicPathways: Record<string, DynamicPathway> = {
  // TUBERKULOSIS PARU - PPK Indonesia + WHO 2021
  'tuberkulosis-paru': {
    diseaseId: 'tuberkulosis-paru',
    diseaseName: 'Tuberkulosis Paru',
    startNodeId: 'tb-initial-assessment',
    nodes: {
      'tb-initial-assessment': {
        id: 'tb-initial-assessment',
        type: 'checklist',
        title: 'Anamnesis & Pemeriksaan Awal TB',
        description: 'Sesuai PPK Indonesia - Skrining TB',
        items: [
          {
            id: 'tb-symptom-screening',
            title: 'Skrining Gejala TB',
            description: 'Batuk produktif ≥2 minggu, demam subfebris, keringat malam, penurunan BB',
            required: true,
            category: 'assessment'
          },
          {
            id: 'tb-risk-factors',
            title: 'Identifikasi Faktor Risiko',
            description: 'Riwayat kontak TB, HIV/AIDS, DM, malnutrisi, imunosupresi',
            required: true,
            category: 'assessment'
          },
          {
            id: 'tb-physical-exam',
            title: 'Pemeriksaan Fisik',
            description: 'Inspeksi dada, perkusi, auskultasi paru (ronki basah), pemeriksaan KGB',
            required: true,
            category: 'assessment'
          },
          {
            id: 'tb-chest-xray',
            title: 'Foto Thorax PA',
            description: 'Cari infiltrat, kavitas, fibrosis di apex paru',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'tb-diagnostic-decision': {
        id: 'tb-diagnostic-decision',
        type: 'decision',
        title: 'Pemilihan Metode Diagnostik',
        description: 'Pilih metode diagnostik berdasarkan ketersediaan fasilitas',
        warningLevel: 'info',
        branches: [
          {
            id: 'genexpert-available',
            title: 'GeneXpert MTB/RIF Tersedia',
            description: 'Gold standard WHO - deteksi MTB dan resistensi Rifampisin dalam 2 jam',
            icon: '🔬',
            color: 'blue',
            nextNodeId: 'tb-genexpert-protocol',
            riskLevel: 'low'
          },
          {
            id: 'genexpert-not-available',
            title: 'GeneXpert Tidak Tersedia',
            description: 'Gunakan BTA mikroskopis (Ziehl-Neelsen staining) 3x pemeriksaan',
            icon: '🧪',
            color: 'green',
            nextNodeId: 'tb-microscopy-protocol',
            riskLevel: 'medium'
          }
        ]
      },

      'tb-genexpert-protocol': {
        id: 'tb-genexpert-protocol',
        type: 'checklist',
        title: 'Pemeriksaan GeneXpert MTB/RIF',
        description: 'Gold standard WHO untuk diagnosis TB',
        items: [
          {
            id: 'collect-sputum-genexpert',
            title: 'Ambil Sampel Sputum',
            description: 'Sputum pagi (spot-morning-spot), minimal 1 sampel untuk GeneXpert',
            required: true,
            category: 'action'
          },
          {
            id: 'process-genexpert',
            title: 'Proses GeneXpert',
            description: 'Hasil dalam 2 jam - deteksi MTB dan resistensi Rifampisin',
            required: true,
            category: 'assessment'
          },
          {
            id: 'interpret-genexpert',
            title: 'Interpretasi Hasil',
            description: 'MTB detected/not detected + Rifampisin resistance detected/not detected',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'tb-genexpert-result': {
        id: 'tb-genexpert-result',
        type: 'decision',
        title: 'Hasil GeneXpert',
        description: 'Interpretasi hasil untuk menentukan regimen terapi',
        warningLevel: 'warning',
        branches: [
          {
            id: 'mtb-detected-rif-sensitive',
            title: 'MTB+ / Rif-Sensitive',
            description: 'TB sensitif obat - Lanjut terapi standar kategori 1',
            icon: '✅',
            color: 'green',
            nextNodeId: 'tb-drug-sensitive',
            riskLevel: 'low'
          },
          {
            id: 'mtb-detected-rif-resistant',
            title: 'MTB+ / Rif-Resistant',
            description: 'Suspek MDR-TB - Rujuk ke TB-MDR center',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'tb-mdr-referral',
            riskLevel: 'high'
          },
          {
            id: 'mtb-not-detected',
            title: 'MTB Not Detected',
            description: 'Pertimbangan klinis - foto thorax suggestif? Ulangi atau kultur',
            icon: '⚠️',
            color: 'orange',
            nextNodeId: 'tb-negative-evaluation',
            riskLevel: 'medium'
          }
        ]
      },

      'tb-microscopy-protocol': {
        id: 'tb-microscopy-protocol',
        type: 'checklist',
        title: 'Pemeriksaan BTA Mikroskopis (Ziehl-Neelsen)',
        items: [
          {
            id: 'sputum-ses',
            title: 'Ambil Sputum SES (Sewaktu-Pagi-Sewaktu)',
            description: 'Minimal 3 spesimen: S (sewaktu), E (early morning), S (sewaktu hari ke-2)',
            required: true,
            category: 'action'
          },
          {
            id: 'ziehl-neelsen-staining',
            title: 'Pewarnaan Ziehl-Neelsen',
            description: 'BTA terlihat sebagai basil merah pada latar belakang biru',
            required: true,
            category: 'assessment'
          },
          {
            id: 'interpret-bta',
            title: 'Interpretasi Hasil BTA',
            description: 'Positif jika ≥2 dari 3 spesimen positif, atau 1 positif + foto thorax suggestif TB',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'tb-bta-result': {
        id: 'tb-bta-result',
        type: 'decision',
        title: 'Hasil BTA Mikroskopis',
        description: 'Klasifikasi berdasarkan hasil BTA',
        warningLevel: 'info',
        branches: [
          {
            id: 'bta-positive',
            title: 'BTA Positif',
            description: '≥2 dari 3 spesimen positif - TB Paru BTA(+)',
            icon: '✅',
            color: 'green',
            nextNodeId: 'tb-drug-sensitive',
            riskLevel: 'medium'
          },
          {
            id: 'bta-negative-xray-positive',
            title: 'BTA(-) Foto Thorax Suggestif',
            description: 'TB Paru BTA(-) Ro(+) - Mulai OAT empiris',
            icon: '📸',
            color: 'yellow',
            nextNodeId: 'tb-drug-sensitive',
            riskLevel: 'medium'
          },
          {
            id: 'bta-negative-xray-negative',
            title: 'BTA(-) Foto Thorax Normal',
            description: 'Evaluasi diagnosis banding, pertimbangan kultur',
            icon: '❌',
            color: 'orange',
            nextNodeId: 'tb-negative-evaluation',
            riskLevel: 'low'
          }
        ]
      },

      'tb-drug-sensitive': {
        id: 'tb-drug-sensitive',
        type: 'checklist',
        title: 'Terapi TB Sensitif Obat - Kategori 1',
        description: 'Regimen 2RHZE / 4RH sesuai PPK Indonesia',
        items: [
          {
            id: 'check-contraindications',
            title: 'Check Kontraindikasi OAT',
            description: 'Riwayat hepatitis, gangguan fungsi hati/ginjal, neuropati, riwayat alergi',
            required: true,
            category: 'safety'
          },
          {
            id: 'calculate-dose',
            title: 'Hitung Dosis Berdasarkan Berat Badan',
            description: 'Gunakan FDC (Fixed-Dose Combination) sesuai BB: <38kg, 38-54kg, 55-70kg, >70kg',
            required: true,
            category: 'medication'
          },
          {
            id: 'intensive-phase',
            title: 'Fase Intensif (2 Bulan): RHZE',
            description: 'Rifampisin + Isoniazid + Pirazinamid + Etambutol - setiap hari, diminum pagi sebelum makan',
            required: true,
            category: 'medication'
          },
          {
            id: 'give-vitamin-b6',
            title: 'Berikan Vitamin B6 (Piridoksin) 10mg/hari',
            description: 'Mencegah neuropati perifer akibat Isoniazid',
            required: true,
            category: 'medication'
          },
          {
            id: 'patient-education',
            title: 'Edukasi Pasien',
            description: 'Pentingnya adherence, efek samping OAT (urin merah, hepatitis), pentingnya DOT',
            required: true,
            category: 'documentation'
          },
          {
            id: 'register-tb',
            title: 'Daftarkan di TB Register',
            description: 'Input ke SITB (Sistem Informasi TB) dan TB01',
            required: true,
            category: 'documentation'
          },
          {
            id: 'arrange-dot',
            title: 'Atur DOT (Directly Observed Treatment)',
            description: 'Tentukan PMO (Pengawas Menelan Obat) - keluarga atau kader',
            required: true,
            category: 'action'
          }
        ]
      },

      'tb-continuation-phase': {
        id: 'tb-continuation-phase',
        type: 'checklist',
        title: 'Fase Lanjutan (4 Bulan): RH',
        description: 'Setelah 2 bulan fase intensif',
        items: [
          {
            id: 'evaluate-after-intensive',
            title: 'Evaluasi Akhir Fase Intensif',
            description: 'BTA ulang bulan ke-2, evaluasi klinis, check hepatotoksisitas',
            required: true,
            category: 'assessment'
          },
          {
            id: 'continuation-rh',
            title: 'Berikan RH (Rifampisin + Isoniazid)',
            description: '4 bulan, setiap hari atau 3x seminggu (DOT)',
            required: true,
            category: 'medication'
          },
          {
            id: 'monthly-monitoring',
            title: 'Monitoring Bulanan',
            description: 'BB, keluhan, adherence, efek samping, BTA bulan ke-5 (akhir pengobatan)',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'tb-mdr-referral': {
        id: 'tb-mdr-referral',
        type: 'checklist',
        title: 'Rujukan TB-MDR',
        description: 'Resistensi Rifampisin terdeteksi',
        items: [
          {
            id: 'isolate-patient',
            title: 'Isolasi Pasien',
            description: 'Ruang isolasi dengan ventilasi adekuat, masker N95 untuk petugas',
            required: true,
            category: 'safety'
          },
          {
            id: 'contact-mdr-center',
            title: 'Hubungi RS Rujukan TB-MDR',
            description: 'RS dengan fasilitas pengobatan TB-MDR/RR',
            required: true,
            category: 'action'
          },
          {
            id: 'prepare-documents',
            title: 'Siapkan Dokumen Rujukan',
            description: 'Hasil GeneXpert, foto thorax, riwayat pengobatan TB sebelumnya',
            required: true,
            category: 'documentation'
          },
          {
            id: 'dont-start-category1',
            title: 'JANGAN Mulai OAT Kategori 1',
            description: 'Tunggu regimen lini ke-2 dari RS rujukan MDR',
            required: true,
            category: 'safety'
          }
        ]
      },

      'tb-negative-evaluation': {
        id: 'tb-negative-evaluation',
        type: 'checklist',
        title: 'Evaluasi TB Negatif',
        items: [
          {
            id: 'review-clinical',
            title: 'Review Klinis & Radiologis',
            description: 'Apakah gejala dan foto thorax sangat suggestif TB?',
            required: true,
            category: 'assessment'
          },
          {
            id: 'consider-culture',
            title: 'Pertimbangkan Kultur MTB',
            description: 'Jika fasilitas tersedia dan kecurigaan klinis tinggi',
            required: false,
            category: 'assessment'
          },
          {
            id: 'differential-diagnosis',
            title: 'Pikirkan Diagnosis Banding',
            description: 'Pneumonia bakterial, bronkiektasis, keganasan paru, TB ekstrapulmonal',
            required: true,
            category: 'assessment'
          },
          {
            id: 'empirical-oat',
            title: 'Jika Sangat Suggestif: Mulai OAT Empiris',
            description: 'Dengan persetujuan konsultan, evaluasi ketat respon terapi',
            required: false,
            category: 'action'
          }
        ]
      }
    }
  },

  // DEMAM BERDARAH DENGUE (DBD) - PPK Indonesia + WHO 2009
  'dbd': {
    diseaseId: 'dbd',
    diseaseName: 'Demam Berdarah Dengue',
    startNodeId: 'dbd-initial',
    nodes: {
      'dbd-initial': {
        id: 'dbd-initial',
        type: 'checklist',
        title: 'Anamnesis & Pemeriksaan Awal DBD',
        description: 'Sesuai WHO 2009 Classification',
        items: [
          {
            id: 'dbd-fever-history',
            title: 'Demam Tinggi Mendadak 2-7 Hari',
            description: 'Demam bifasik (saddle-back fever pattern)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'dbd-manifestations',
            title: 'Manifestasi Perdarahan',
            description: 'Ptekie, purpura, ekimosis, epistaksis, gusi berdarah, hematemesis, melena',
            required: true,
            category: 'assessment'
          },
          {
            id: 'dbd-tourniquet-test',
            title: 'Uji Torniket (Rumple Leede)',
            description: 'Positif jika >20 ptekie per 2.5cm² (area siku)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'dbd-warning-signs',
            title: 'Check Warning Signs',
            description: 'Nyeri perut hebat, muntah persisten, perdarahan mukosa, letargi/gelisah, hepatomegali >2cm, peningkatan Ht + penurunan trombosit cepat',
            required: true,
            category: 'safety'
          },
          {
            id: 'dbd-lab-initial',
            title: 'Pemeriksaan Lab Awal',
            description: 'Hb, Ht, trombosit, leukosit (baseline)',
            required: true,
            category: 'assessment'
          },
          {
            id: 'dbd-ns1-igm-igg',
            title: 'NS1 Antigen / IgM-IgG Dengue',
            description: 'NS1 positif hari 1-5, IgM/IgG untuk konfirmasi',
            required: true,
            category: 'assessment'
          }
        ]
      },

      'dbd-classification': {
        id: 'dbd-classification',
        type: 'decision',
        title: 'Klasifikasi DBD (WHO 2009)',
        description: 'Tentukan derajat untuk manajemen yang tepat',
        warningLevel: 'critical',
        branches: [
          {
            id: 'dengue-no-warning',
            title: 'Dengue TANPA Warning Signs',
            description: 'Stabil, toleransi oral baik, trombosit >100,000, Ht stabil',
            icon: '🏠',
            color: 'green',
            nextNodeId: 'dbd-outpatient',
            riskLevel: 'low'
          },
          {
            id: 'dengue-with-warning',
            title: 'Dengue DENGAN Warning Signs',
            description: 'Ada minimal 1 warning sign - RAWAT INAP',
            icon: '⚠️',
            color: 'orange',
            nextNodeId: 'dbd-inpatient-warning',
            riskLevel: 'high'
          },
          {
            id: 'severe-dengue',
            title: 'Dengue Berat / Syok',
            description: 'Syok (TD turun, nadi lemah, CRT >2"), perdarahan masif, gagal organ',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'dbd-severe-shock',
            riskLevel: 'high'
          }
        ]
      },

      'dbd-outpatient': {
        id: 'dbd-outpatient',
        type: 'checklist',
        title: 'Tatalaksana Rawat Jalan',
        description: 'Dengue tanpa warning signs',
        items: [
          {
            id: 'encourage-oral-fluids',
            title: 'Hidrasi Oral Agresif',
            description: 'Minum 2-3 Liter/hari: ORS, air putih, jus buah, air kelapa',
            required: true,
            category: 'action'
          },
          {
            id: 'paracetamol-only',
            title: 'Antipiretik: Paracetamol SAJA',
            description: '500-1000mg tiap 6 jam PRN. HINDARI: Aspirin, Ibuprofen, Na Diklofenak',
            required: true,
            category: 'medication'
          },
          {
            id: 'monitor-warning-signs',
            title: 'Edukasi Warning Signs',
            description: 'Kembali SEGERA jika: muntah terus, nyeri perut hebat, BAB hitam, lemas, gelisah',
            required: true,
            category: 'documentation'
          },
          {
            id: 'daily-cbc',
            title: 'Cek Lab Harian',
            description: 'Hb/Ht/Trombosit setiap hari sampai 2 hari setelah demam turun',
            required: true,
            category: 'assessment'
          },
          {
            id: 'bed-rest',
            title: 'Tirah Baring & Nutrisi Adekuat',
            description: 'Istirahat total, makan bergizi tinggi protein',
            required: true,
            category: 'action'
          }
        ]
      },

      'dbd-inpatient-warning': {
        id: 'dbd-inpatient-warning',
        type: 'checklist',
        title: 'Tatalaksana Rawat Inap - Dengue WITH Warning Signs',
        description: 'Monitoring ketat & terapi cairan IV',
        items: [
          {
            id: 'admit-ward',
            title: 'Rawat Inap di Ruang Perawatan',
            description: 'Monitoring ketat tanda vital, intake-output',
            required: true,
            category: 'action'
          },
          {
            id: 'iv-crystalloid',
            title: 'Mulai Cairan IV Kristaloid',
            description: 'RL atau NaCl 0.9%: 5-7 mL/kgBB/jam untuk 1-2 jam pertama',
            required: true,
            category: 'medication'
          },
          {
            id: 'reassess-response',
            title: 'Evaluasi Respon Cairan',
            description: 'Setelah 1-2 jam: check tanda vital, Ht, urine output',
            required: true,
            category: 'assessment'
          },
          {
            id: 'titrate-fluids',
            title: 'Titrasi Cairan Berdasarkan Respon',
            description: 'Baik: turunkan 3-5 mL/kg/jam. Buruk: naikkan 5-10 mL/kg/jam atau koloid',
            required: true,
            category: 'medication'
          },
          {
            id: 'monitor-ht-plt',
            title: 'Monitor Ht & Trombosit Tiap 6-12 Jam',
            description: 'Ht naik >20% baseline = hemokonsentrasi, trombosit turun = risiko perdarahan',
            required: true,
            category: 'assessment'
          },
          {
            id: 'watch-critical-phase',
            title: 'Waspadai Fase Kritis (Hari 3-7)',
            description: 'Defervescence = fase kritis! Risiko syok & kebocoran plasma paling tinggi',
            required: true,
            category: 'safety'
          }
        ]
      },

      'dbd-fluid-response': {
        id: 'dbd-fluid-response',
        type: 'decision',
        title: 'Evaluasi Respon Terapi Cairan',
        description: 'Setelah resusitasi cairan awal',
        warningLevel: 'warning',
        branches: [
          {
            id: 'fluid-responsive',
            title: 'Respon Baik',
            description: 'Tanda vital stabil, Ht turun, urin >0.5 mL/kg/jam, perbaikan klinis',
            icon: '✅',
            color: 'green',
            nextNodeId: 'dbd-maintenance-fluids',
            riskLevel: 'low'
          },
          {
            id: 'fluid-not-responsive',
            title: 'Tidak Respon / Memburuk',
            description: 'TD turun, takikardia, Ht tetap naik, oliguria',
            icon: '🚨',
            color: 'red',
            nextNodeId: 'dbd-severe-shock',
            riskLevel: 'high'
          }
        ]
      },

      'dbd-maintenance-fluids': {
        id: 'dbd-maintenance-fluids',
        type: 'checklist',
        title: 'Maintenance Fluids',
        items: [
          {
            id: 'reduce-fluids-gradually',
            title: 'Turunkan Cairan Bertahap',
            description: '5-7 → 3-5 → 2-3 mL/kg/jam dalam 24-48 jam',
            required: true,
            category: 'medication'
          },
          {
            id: 'stop-iv-when-stable',
            title: 'Stop IV Jika Stabil + Toleransi Oral Baik',
            description: 'Minum cukup, tanda vital normal, Ht stabil, urin adekuat',
            required: true,
            category: 'action'
          }
        ]
      },

      'dbd-severe-shock': {
        id: 'dbd-severe-shock',
        type: 'checklist',
        title: 'Tatalaksana Dengue Berat / Syok (DSS)',
        description: 'Resusitasi agresif - TARGET: TD normal, urin >0.5 mL/kg/jam',
        items: [
          {
            id: 'icu-transfer',
            title: 'Transfer ke ICU / Ruang Perawatan Intensif',
            description: 'Monitoring invasif, oksigenasi, akses vena besar',
            required: true,
            category: 'action'
          },
          {
            id: 'oxygen-therapy',
            title: 'Berikan O2 2-4 L/menit',
            description: 'Target SpO2 >95%',
            required: true,
            category: 'medication'
          },
          {
            id: 'fluid-bolus-crystalloid',
            title: 'Bolus Kristaloid 10-20 mL/kgBB',
            description: 'RL atau NaCl 0.9% dalam 15-30 menit',
            required: true,
            category: 'medication'
          },
          {
            id: 'reassess-after-bolus',
            title: 'Re-evaluasi Setelah Bolus',
            description: 'Jika belum membaik: ulangi bolus atau ganti koloid',
            required: true,
            category: 'assessment'
          },
          {
            id: 'colloid-if-needed',
            title: 'Koloid Jika Kristaloid Gagal',
            description: 'HES 6% atau Gelatin 10-20 mL/kg dalam 1 jam',
            required: false,
            category: 'medication'
          },
          {
            id: 'transfusion-criteria',
            title: 'Transfusi Darah Jika',
            description: 'Perdarahan masif, Hb <10 g/dL + syok persisten, trombosit <20,000 + perdarahan aktif',
            required: false,
            category: 'medication'
          },
          {
            id: 'avoid-overload',
            title: 'Hindari Fluid Overload',
            description: 'Setelah stabilisasi: kurangi cairan cepat, waspadai edema paru',
            required: true,
            category: 'safety'
          }
        ]
      }
    }
  },

  // ACUTE CORONARY SYNDROME (ACS) - PERKI 2018 + ESC 2020 - EXPANDED VERSION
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

      // STEMI PATHWAY dengan BANYAK checklist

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

      // NSTEMI PATHWAY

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
      }
    }
  },

  // ISPA NON-PNEUMONIA (PRIMARY CARE RESPIRATORY) - PPK Indonesia + PAPDI
  'ispa-non-pneumonia': {
    diseaseId: 'ispa-non-pneumonia',
    diseaseName: 'ISPA Non-Pneumonia (Primary Care Respiratory Infections)',
    startNodeId: 'respiratory-triage',
    nodes: {
      'respiratory-triage': {
        id: 'respiratory-triage',
        type: 'checklist',
        title: 'Placeholder',
        items: []
      }
    }
  }
};