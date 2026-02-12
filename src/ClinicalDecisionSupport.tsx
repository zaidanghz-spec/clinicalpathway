import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ChevronRight,
  RotateCcw,
  FileText,
  ClipboardList,
  Activity,
  Clock,
  MapPin,
  Zap,
  TrendingUp,
  Shield,
} from 'lucide-react';
import { toast } from 'sonner';

interface AnamnesisAnswer {
  question: string;
  answer: string;
  category: string;
}

interface DifferentialDiagnosis {
  id: string;
  name: string;
  confidence: number;
  keyFeatures: string[];
  whyLikely?: string;
  whyUnlikely?: string;
  pathwayId?: string; // Add pathway mapping
}

type AnamnesisState = 'too-general' | 'narrowing' | 'final';

interface ClinicalDecisionSupportProps {
  onComplete?: (pathwayId: string) => void;
}

export function ClinicalDecisionSupport({ onComplete }: ClinicalDecisionSupportProps) {
  const [currentState, setCurrentState] = useState<AnamnesisState>('too-general');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedDiagnosis, setSelectedDiagnosis] = useState<string | null>(null);
  const [showGuidelineModal, setShowGuidelineModal] = useState(false);

  // Comprehensive disease database with symptoms mapping
  const diseaseDatabase = [
    {
      id: 'acs',
      name: 'Acute Coronary Syndrome (ACS)',
      pathwayId: 'acs',
      keySymptoms: [
        'nyeri dada', 'chest pain', 'dada nyeri', 'dada tertekan', 'dada berat',
        'menjalar', 'lengan', 'rahang', 'leher', 'punggung',
        'keringat dingin', 'cold sweat', 'mual', 'muntah',
        'sesak', 'napas pendek', 'dyspnea'
      ],
      redFlags: ['severe-chest-pain', 'radiation-pain', 'cold-sweat'],
      criticalScore: 100, // Emergency priority
      baseConfidence: 90,
      keyFeatures: [
        'Nyeri dada sentral/retrosternal yang berat',
        'Nyeri menjalar ke lengan kiri, rahang, leher, atau punggung',
        'Keringat dingin dan mual/muntah',
        'Onset mendadak, berlangsung >20 menit',
      ],
      whyLikely: 'Nyeri dada tipikal cardiac dengan red flags emergency',
      whyUnlikely: 'Tidak ada faktor risiko kardiovaskular',
    },
    {
      id: 'angina-pectoris',
      name: 'Angina Pectoris Stabil',
      pathwayId: 'acs',
      keySymptoms: [
        'nyeri dada', 'dada tertekan', 'aktivitas', 'exercise',
        'istirahat berkurang', 'hilang istirahat'
      ],
      redFlags: [],
      criticalScore: 80,
      baseConfidence: 75,
      keyFeatures: [
        'Nyeri dada saat aktivitas/exercise',
        'Hilang dengan istirahat dalam <10 menit',
        'Pola nyeri konsisten dan predictable',
        'Tidak ada perburukan progresif',
      ],
      whyLikely: 'Nyeri dada terkait aktivitas dengan pola stabil',
      whyUnlikely: 'Nyeri terlalu lama atau tidak terkait aktivitas',
    },
    {
      id: 'gerd',
      name: 'GERD / Gastroesophageal Reflux',
      pathwayId: 'gastritis',
      keySymptoms: [
        'nyeri ulu hati', 'heartburn', 'asam lambung', 'perut panas',
        'makan', 'berbaring', 'regurgitasi', 'asam mulut'
      ],
      redFlags: [],
      criticalScore: 30,
      baseConfidence: 60,
      keyFeatures: [
        'Nyeri/rasa terbakar di ulu hati',
        'Memburuk setelah makan atau berbaring',
        'Regurgitasi asam ke mulut',
        'Tidak ada nyeri menjalar ke lengan/rahang',
      ],
      whyLikely: 'Gejala tipikal refluks asam lambung',
      whyUnlikely: 'Ada red flags cardiac atau onset sangat mendadak',
    },
    {
      id: 'pneumonia',
      name: 'Pneumonia (Infeksi Paru)',
      pathwayId: 'pneumonia',
      keySymptoms: [
        'demam', 'fever', 'batuk', 'cough', 'dahak', 'sputum',
        'sesak', 'napas cepat', 'nyeri dada pleuritik', 'inspirasi'
      ],
      redFlags: ['severe-dyspnea', 'high-fever'],
      criticalScore: 70,
      baseConfidence: 70,
      keyFeatures: [
        'Demam tinggi persisten (>38.5°C)',
        'Batuk produktif dengan dahak purulen',
        'Nyeri dada pleuritik (memberat saat napas dalam)',
        'Sesak napas progresif',
      ],
      whyLikely: 'Trias pneumonia: demam, batuk produktif, sesak',
      whyUnlikely: 'Tidak ada demam atau batuk minimal',
    },
    {
      id: 'ispa-common-cold',
      name: 'ISPA - Common Cold (Selesma)',
      pathwayId: 'ispa',
      keySymptoms: [
        'pilek', 'hidung', 'bersin', 'sneeze', 'batuk ringan',
        'tenggorokan', 'demam ringan', 'low grade fever'
      ],
      redFlags: [],
      criticalScore: 20,
      baseConfidence: 50,
      keyFeatures: [
        'Onset bertahap dalam 1-2 hari',
        'Demam ringan atau tidak ada (<38°C)',
        'Gejala hidung dominan (pilek, tersumbat, bersin)',
        'Nyeri tenggorokan ringan',
      ],
      whyLikely: 'Gejala ringan ISPA non-komplikata',
      whyUnlikely: 'Ada gejala sistemik berat atau demam tinggi',
    },
    {
      id: 'ispa-influenza',
      name: 'ISPA - Influenza',
      pathwayId: 'ispa',
      keySymptoms: [
        'demam tinggi', 'high fever', 'menggigil', 'chills',
        'myalgia', 'pegal', 'sakit badan', 'fatigue', 'lemas',
        'sakit kepala', 'headache', 'onset mendadak'
      ],
      redFlags: [],
      criticalScore: 40,
      baseConfidence: 65,
      keyFeatures: [
        'Onset mendadak dalam beberapa jam',
        'Demam tinggi (38-40°C) dan menggigil',
        'Myalgia berat dan fatigue',
        'Sakit kepala dan gejala sistemik dominan',
      ],
      whyLikely: 'Onset mendadak dengan gejala sistemik menonjol',
      whyUnlikely: 'Onset bertahap atau gejala lokal dominan',
    },
    {
      id: 'musculoskeletal',
      name: 'Nyeri Muskuloskeletal (MSK) Dada',
      pathwayId: 'msk-pain',
      keySymptoms: [
        'nyeri ditekan', 'tenderness', 'palpation', 'gerak',
        'movement', 'trauma', 'batuk nyeri', 'bernapas nyeri lokal'
      ],
      redFlags: [],
      criticalScore: 15,
      baseConfidence: 55,
      keyFeatures: [
        'Nyeri saat dinding dada ditekan/palpasi',
        'Nyeri memberat dengan gerakan tertentu',
        'Riwayat trauma atau batuk berkepanjangan',
        'Tidak ada gejala sistemik',
      ],
      whyLikely: 'Nyeri lokal dengan tenderness point jelas',
      whyUnlikely: 'Tidak ada nyeri pada palpasi',
    },
  ];

  // Intelligent scoring algorithm - REACTIVE with useMemo
  const differentialDiagnoses = useMemo(() => {
    const scores: { [key: string]: number } = {};
    
    // Initialize all diseases with base score
    diseaseDatabase.forEach(disease => {
      scores[disease.id] = 0;
    });

    // Get all answer values as lowercase text
    const answerText = Object.entries(answers)
      .map(([key, value]) => `${key}:${value}`)
      .join(' ')
      .toLowerCase();

    // Check for RED FLAGS (cardiac emergency) - HIGHEST PRIORITY
    const hasChestPainRedFlags = 
      answers['severe-chest-pain'] === 'Ya' ||
      answers['radiation-pain'] === 'Ya' ||
      answers['cold-sweat'] === 'Ya' ||
      answerText.includes('menjalar') ||
      answerText.includes('lengan') ||
      answerText.includes('rahang') ||
      answerText.includes('keringat dingin');

    if (hasChestPainRedFlags) {
      scores['acs'] += 150; // Emergency priority boost
      scores['angina-pectoris'] += 80;
    }

    // Check for chest pain type
    const hasChestPain = 
      answerText.includes('nyeri dada') ||
      answerText.includes('dada nyeri') ||
      answerText.includes('dada sakit') ||
      answerText.includes('chest pain') ||
      answerText.includes('dada tertekan');

    if (hasChestPain) {
      scores['acs'] += 50;
      scores['angina-pectoris'] += 40;
      scores['gerd'] += 30;
      scores['pneumonia'] += 20;
      scores['musculoskeletal'] += 20;
    }

    // Symptom matching with keyword scoring
    diseaseDatabase.forEach(disease => {
      disease.keySymptoms.forEach(symptom => {
        if (answerText.includes(symptom.toLowerCase())) {
          scores[disease.id] += 10;
        }
      });

      // Red flag bonus
      disease.redFlags.forEach(flag => {
        if (answers[flag] === 'Ya') {
          scores[disease.id] += 30;
        }
      });
    });

    // Check for respiratory symptoms
    const hasRespiratorySymptoms =
      answerText.includes('batuk') ||
      answerText.includes('dahak') ||
      answerText.includes('pilek') ||
      answerText.includes('hidung');

    if (hasRespiratorySymptoms) {
      scores['pneumonia'] += 40;
      scores['ispa-common-cold'] += 35;
      scores['ispa-influenza'] += 30;
    }

    // Check for fever pattern
    const hasFever = 
      answerText.includes('demam') ||
      answerText.includes('fever') ||
      answerText.includes('panas');

    if (hasFever) {
      scores['pneumonia'] += 30;
      scores['ispa-influenza'] += 25;
      scores['ispa-common-cold'] += 15;
    }

    // Check for GI symptoms
    const hasGISymptoms =
      answerText.includes('makan') ||
      answerText.includes('perut') ||
      answerText.includes('ulu hati') ||
      answerText.includes('asam');

    if (hasGISymptoms) {
      scores['gerd'] += 40;
    }

    // Check for musculoskeletal pattern
    const hasMSKPattern =
      answers['pain-on-palpation'] === 'Ya' ||
      answers['trauma-history'] === 'Ya' ||
      answerText.includes('ditekan') ||
      answerText.includes('palpation');

    if (hasMSKPattern) {
      scores['musculoskeletal'] += 50;
      scores['acs'] -= 30; // Reduce cardiac likelihood
    }

    // Check for pleuritic pattern
    const hasPleuriticPain =
      answers['pleuritic-pain'] === 'Ya' ||
      answerText.includes('napas dalam') ||
      answerText.includes('inspirasi');

    if (hasPleuriticPain) {
      scores['pneumonia'] += 40;
      scores['musculoskeletal'] += 20;
      scores['acs'] -= 20; // Less likely cardiac
    }

    // Convert scores to differential diagnoses
    const differentials = diseaseDatabase
      .map(disease => {
        const score = Math.max(0, scores[disease.id]);
        const confidence = Math.min(95, disease.baseConfidence + (score / 5));
        
        return {
          id: disease.id,
          name: disease.name,
          confidence: Math.round(confidence),
          keyFeatures: disease.keyFeatures,
          whyLikely: disease.whyLikely,
          whyUnlikely: disease.whyUnlikely,
          pathwayId: disease.pathwayId,
        };
      })
      .filter(d => d.confidence > 30) // Filter out very unlikely
      .sort((a, b) => b.confidence - a.confidence) // Sort by confidence
      .slice(0, 5); // Top 5 differentials

    // If no good matches, return common diagnoses
    if (differentials.length === 0) {
      return [
        {
          id: 'ispa-common-cold',
          name: 'ISPA - Common Cold',
          confidence: 50,
          keyFeatures: diseaseDatabase.find(d => d.id === 'ispa-common-cold')!.keyFeatures,
          whyLikely: 'Diagnosis umum untuk gejala respirasi ringan',
          pathwayId: 'ispa',
        },
      ];
    }

    return differentials;
  }, [answers]);

  const finalDiagnosis = differentialDiagnoses[0]; // Most likely diagnosis

  const requiredAnamnesisBlocks = [
    {
      id: 'chief-complaint',
      title: 'Keluhan Utama',
      icon: AlertCircle,
      questions: [
        {
          id: 'main-complaint',
          text: 'Apa keluhan utama pasien?',
          type: 'text',
          placeholder: 'Contoh: Nyeri dada kiri',
        },
        {
          id: 'complaint-duration',
          text: 'Sudah berapa lama keluhan dirasakan?',
          type: 'radio',
          options: ['< 24 jam', '1-3 hari', '3-7 hari', '> 1 minggu'],
        },
      ],
    },
    {
      id: 'onset-duration',
      title: 'Onset dan Durasi',
      icon: Clock,
      questions: [
        {
          id: 'onset-type',
          text: 'Bagaimana onset (awitan) keluhan?',
          type: 'radio',
          options: ['Mendadak', 'Bertahap', 'Tidak jelas'],
        },
        {
          id: 'symptom-pattern',
          text: 'Pola keluhan:',
          type: 'radio',
          options: ['Terus-menerus', 'Hilang timbul', 'Memburuk progresif'],
        },
      ],
    },
    {
      id: 'location',
      title: 'Lokasi dan Penjalaran',
      icon: MapPin,
      questions: [
        {
          id: 'pain-location',
          text: 'Di mana lokasi keluhan yang dirasakan?',
          type: 'text',
          placeholder: 'Contoh: Dada kiri, menjalar ke punggung',
        },
        {
          id: 'radiation',
          text: 'Apakah keluhan menjalar ke area lain?',
          type: 'radio',
          options: ['Ya, menjalar', 'Tidak menjalar', 'Tidak yakin'],
        },
      ],
    },
    {
      id: 'character',
      title: 'Karakteristik Gejala',
      icon: Activity,
      questions: [
        {
          id: 'pain-character',
          text: 'Bagaimana sifat/karakteristik keluhan?',
          type: 'radio',
          options: ['Tajam/menusuk', 'Tumpul/pegal', 'Terbakar', 'Tertekan/berat', 'Lainnya'],
        },
        {
          id: 'pain-intensity',
          text: 'Skala intensitas keluhan (0-10):',
          type: 'radio',
          options: ['1-3 (Ringan)', '4-6 (Sedang)', '7-10 (Berat)'],
        },
      ],
    },
    {
      id: 'aggravating-relieving',
      title: 'Faktor Memperberat dan Memperingan',
      icon: TrendingUp,
      questions: [
        {
          id: 'aggravating',
          text: 'Apa yang membuat keluhan bertambah berat?',
          type: 'text',
          placeholder: 'Contoh: Menarik napas dalam, bergerak, batuk',
        },
        {
          id: 'relieving',
          text: 'Apa yang membuat keluhan berkurang?',
          type: 'text',
          placeholder: 'Contoh: Istirahat, obat tertentu, posisi tertentu',
        },
      ],
    },
    {
      id: 'associated-symptoms',
      title: 'Gejala Penyerta',
      icon: ClipboardList,
      questions: [
        {
          id: 'fever',
          text: 'Apakah disertai demam?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'cough',
          text: 'Apakah disertai batuk?',
          type: 'radio',
          options: ['Ya, batuk kering', 'Ya, batuk berdahak', 'Tidak'],
        },
        {
          id: 'dyspnea',
          text: 'Apakah disertai sesak napas?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
      ],
    },
    {
      id: 'red-flags',
      title: 'Tanda Bahaya (Red Flags)',
      icon: Shield,
      questions: [
        {
          id: 'severe-chest-pain',
          text: 'Apakah nyeri dada sangat berat dan menetap?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'severe-dyspnea',
          text: 'Apakah sesak napas berat hingga sulit bicara?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'hemoptysis',
          text: 'Apakah batuk disertai darah?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'syncope',
          text: 'Apakah pernah pingsan/hampir pingsan?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'radiation-pain',
          text: 'Apakah nyeri dada menjalar ke lengan/rahang?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
        {
          id: 'cold-sweat',
          text: 'Apakah ada keringat dingin?',
          type: 'radio',
          options: ['Ya', 'Tidak'],
        },
      ],
    },
  ];

  const followUpQuestions = [
    {
      id: 'pleuritic-pain',
      text: 'Apakah nyeri memberat saat menarik napas dalam?',
      type: 'radio',
      options: ['Ya', 'Tidak'],
    },
    {
      id: 'pain-on-palpation',
      text: 'Apakah ada nyeri saat dinding dada ditekan?',
      type: 'radio',
      options: ['Ya', 'Tidak'],
    },
    {
      id: 'trauma-history',
      text: 'Apakah ada riwayat trauma pada dada?',
      type: 'radio',
      options: ['Ya', 'Tidak'],
    },
    {
      id: 'previous-respiratory',
      text: 'Apakah ada riwayat infeksi saluran napas sebelumnya?',
      type: 'radio',
      options: ['Ya', 'Tidak'],
    },
  ];

  const keyFindings = [
    'Nyeri bertambah saat inspirasi dalam',
    'Tidak ada riwayat trauma',
    'Disertai sesak napas akut',
    'Onset mendadak < 24 jam',
  ];

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const getCompletedCount = () => {
    return Object.keys(answers).length;
  };

  const getRequiredCount = () => {
    return requiredAnamnesisBlocks.reduce((sum, block) => sum + block.questions.length, 0);
  };

  const isMinimumFilled = () => {
    return getCompletedCount() >= Math.ceil(getRequiredCount() * 0.5);
  };

  const handleContinueToDifferential = () => {
    if (isMinimumFilled()) {
      setCurrentState('narrowing');
      toast.success('Anamnesis berhasil dilengkapi. Menampilkan diagnosis banding...');
    }
  };

  const handleUpdateDifferential = () => {
    setCurrentState('final');
    toast.success('Diagnosis banding berhasil diperbarui berdasarkan anamnesis terbaru.');
  };

  const handleSelectDiagnosis = (diagnosisId: string) => {
    setSelectedDiagnosis(diagnosisId);
    setCurrentState('final');
    toast.success('Diagnosis dipilih. Menampilkan rekomendasi lengkap...');
    const selectedDiagnosis = differentialDiagnoses.find(d => d.id === diagnosisId);
    if (selectedDiagnosis && selectedDiagnosis.pathwayId && onComplete) {
      onComplete(selectedDiagnosis.pathwayId);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSelectedDiagnosis(null);
    setCurrentState('too-general');
    toast.info('Anamnesis telah direset.');
  };

  const getProgressStep = () => {
    if (currentState === 'too-general') return 1;
    if (currentState === 'narrowing') return 2;
    return 3;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-white border-b-2 border-blue-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl text-gray-900 flex items-center gap-2">
                <FileText className="w-7 h-7 text-teal-600" />
                Sistem Pendukung Keputusan Klinis
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Penyempitan Diagnosis Berbasis Anamnesis
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      getProgressStep() >= 1
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    1
                  </div>
                  <span className={`text-sm ${getProgressStep() >= 1 ? 'text-teal-700 font-medium' : 'text-gray-500'}`}>
                    Anamnesis
                  </span>
                </div>

                <ChevronRight className="w-4 h-4 text-gray-400" />

                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      getProgressStep() >= 2
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    2
                  </div>
                  <span className={`text-sm ${getProgressStep() >= 2 ? 'text-teal-700 font-medium' : 'text-gray-500'}`}>
                    Diagnosis Banding
                  </span>
                </div>

                <ChevronRight className="w-4 h-4 text-gray-400" />

                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                      getProgressStep() >= 3
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    3
                  </div>
                  <span className={`text-sm ${getProgressStep() >= 3 ? 'text-teal-700 font-medium' : 'text-gray-500'}`}>
                    Konfirmasi
                  </span>
                </div>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-teal-600"
                  initial={{ width: '0%' }}
                  animate={{ width: `${(getProgressStep() / 3) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Scenario 2: Too General */}
          {currentState === 'too-general' && (
            <motion.div
              key="too-general"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Alert className="mb-6 border-2 border-red-300 bg-red-50">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <AlertDescription className="text-red-900 ml-2">
                  <strong>Anamnesis belum cukup spesifik</strong> untuk menentukan diagnosis banding.
                </AlertDescription>
              </Alert>

              <Card className="border-2 border-gray-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-teal-50">
                  <CardTitle className="text-xl text-gray-900 flex items-center gap-2">
                    <ClipboardList className="w-6 h-6 text-teal-600" />
                    Panduan Anamnesis Terstruktur
                  </CardTitle>
                  <CardDescription>
                    Lengkapi anamnesis sesuai pertanyaan panduan berikut agar diagnosis dapat mengerucut.
                    <span className="block mt-2 text-sm font-medium text-teal-700">
                      Progress: {getCompletedCount()} / {getRequiredCount()} pertanyaan terjawab
                    </span>
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-6 max-h-[calc(100vh-400px)] overflow-y-auto">
                  <Accordion type="multiple" className="space-y-3">
                    {requiredAnamnesisBlocks.map((block) => {
                      const Icon = block.icon;
                      const blockAnswers = block.questions.filter(q => answers[q.id]).length;
                      const isComplete = blockAnswers === block.questions.length;

                      return (
                        <AccordionItem
                          key={block.id}
                          value={block.id}
                          className={`border-2 rounded-lg px-4 ${
                            isComplete
                              ? 'border-green-300 bg-green-50'
                              : 'border-gray-200 bg-white'
                          }`}
                        >
                          <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center gap-3 flex-1">
                              <div
                                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                  isComplete ? 'bg-green-500' : 'bg-teal-500'
                                }`}
                              >
                                {isComplete ? (
                                  <CheckCircle2 className="w-5 h-5 text-white" />
                                ) : (
                                  <Icon className="w-5 h-5 text-white" />
                                )}
                              </div>
                              <div className="flex-1 text-left">
                                <p className="font-semibold text-gray-900">{block.title}</p>
                                <p className="text-sm text-gray-600">
                                  {blockAnswers} / {block.questions.length} terjawab
                                </p>
                              </div>
                              <Badge
                                variant={isComplete ? 'default' : 'secondary'}
                                className={isComplete ? 'bg-green-600' : ''}
                              >
                                {isComplete ? 'Lengkap' : 'Belum lengkap'}
                              </Badge>
                            </div>
                          </AccordionTrigger>

                          <AccordionContent className="pt-4 pb-6 space-y-4">
                            {block.questions.map((question) => (
                              <div key={question.id} className="space-y-2">
                                <Label className="text-sm font-medium text-gray-700">
                                  {question.text}
                                </Label>
                                {question.type === 'radio' && question.options ? (
                                  <RadioGroup
                                    value={answers[question.id] || ''}
                                    onValueChange={(value) =>
                                      handleAnswerChange(question.id, value)
                                    }
                                    className="space-y-2"
                                  >
                                    {question.options.map((option) => (
                                      <div
                                        key={option}
                                        className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50"
                                      >
                                        <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                                        <Label
                                          htmlFor={`${question.id}-${option}`}
                                          className="cursor-pointer flex-1 text-sm"
                                        >
                                          {option}
                                        </Label>
                                      </div>
                                    ))}
                                  </RadioGroup>
                                ) : (
                                  <input
                                    type="text"
                                    placeholder={question.placeholder}
                                    value={answers[question.id] || ''}
                                    onChange={(e) =>
                                      handleAnswerChange(question.id, e.target.value)
                                    }
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                                  />
                                )}
                              </div>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </CardContent>
              </Card>

              {/* Fixed Bottom Action Bar */}
              <div className="mt-6 p-4 bg-white rounded-lg border-2 border-gray-200 shadow-lg sticky bottom-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">
                      {isMinimumFilled() ? (
                        <span className="text-green-600 font-medium flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          Anamnesis minimal terpenuhi
                        </span>
                      ) : (
                        <span className="text-orange-600 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4" />
                          Tombol aktif setelah anamnesis utama dilengkapi (minimal 50%)
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Dialog open={showGuidelineModal} onOpenChange={setShowGuidelineModal}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          Lihat Guideline Lengkap
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto" style={{ backgroundColor: '#ffffff', color: '#1e293b' }}>
                        <DialogHeader>
                          <DialogTitle style={{ color: '#0f172a' }}>Guideline Anamnesis Lengkap</DialogTitle>
                          <DialogDescription style={{ color: '#64748b' }}>
                            Panduan lengkap pengambilan anamnesis terstruktur
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2">Prinsip Anamnesis yang Baik</h4>
                            <ul className="space-y-2 text-sm text-slate-700">
                              <li>• Gunakan pertanyaan terbuka terlebih dahulu</li>
                              <li>• Dengarkan dengan aktif dan empati</li>
                              <li>• Klarifikasi setiap informasi yang tidak jelas</li>
                              <li>• Dokumentasikan dengan lengkap dan sistematis</li>
                            </ul>
                          </div>
                          <Separator />
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2">Komponen Anamnesis Wajib (OPQRST)</h4>
                            <div className="space-y-3 text-sm">
                              <div>
                                <p className="font-medium text-teal-700">O - Onset</p>
                                <p className="text-slate-600">Kapan gejala mulai muncul? Mendadak atau bertahap?</p>
                              </div>
                              <div>
                                <p className="font-medium text-teal-700">P - Provocation/Palliation</p>
                                <p className="text-slate-600">Apa yang memperberat dan memperingan?</p>
                              </div>
                              <div>
                                <p className="font-medium text-teal-700">Q - Quality</p>
                                <p className="text-slate-600">Bagaimana karakteristik gejala?</p>
                              </div>
                              <div>
                                <p className="font-medium text-teal-700">R - Region/Radiation</p>
                                <p className="text-slate-600">Di mana lokasi dan apakah menjalar?</p>
                              </div>
                              <div>
                                <p className="font-medium text-teal-700">S - Severity</p>
                                <p className="text-slate-600">Seberapa berat gejala (skala 1-10)?</p>
                              </div>
                              <div>
                                <p className="font-medium text-teal-700">T - Time</p>
                                <p className="text-slate-600">Berapa lama dan pola waktu kejadian?</p>
                              </div>
                            </div>
                          </div>
                          <Separator />
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-2">Red Flags yang Harus Dikenali</h4>
                            <Alert className="border-red-300 bg-red-50">
                              <AlertTriangle className="h-4 w-4 text-red-600" />
                              <AlertDescription className="text-sm text-red-900 ml-2">
                                Nyeri dada berat, sesak napas berat, batuk darah, pingsan, keringat dingin, 
                                nyeri menjalar ke lengan/rahang - <strong>RUJUK SEGERA</strong>
                              </AlertDescription>
                            </Alert>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Button
                      onClick={handleContinueToDifferential}
                      disabled={!isMinimumFilled()}
                      className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
                    >
                      Lanjutkan ke Diagnosis Banding
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scenario 1: Narrowing (Multiple Differential) */}
          {currentState === 'narrowing' && (
            <motion.div
              key="narrowing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Alert className="mb-6 border-2 border-amber-300 bg-amber-50">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <AlertDescription className="text-amber-900 ml-2">
                  <strong>Diagnosis belum final.</strong> Lengkapi pertanyaan berikut untuk mengerucutkan diagnosis banding.
                </AlertDescription>
              </Alert>

              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Pilih diagnosis yang paling sesuai atau lanjutkan anamnesis
                </h2>

                {/* Differential Diagnosis Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {differentialDiagnoses.map((diagnosis) => (
                    <motion.div
                      key={diagnosis.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card
                        className={`cursor-pointer border-2 transition-all h-full ${
                          selectedDiagnosis === diagnosis.id
                            ? 'border-teal-500 bg-teal-50 shadow-lg'
                            : 'border-gray-200 hover:border-teal-300 hover:shadow-md'
                        }`}
                        onClick={() => setSelectedDiagnosis(diagnosis.id)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <CardTitle className="text-base">{diagnosis.name}</CardTitle>
                            <Badge
                              variant={diagnosis.confidence > 75 ? 'default' : 'secondary'}
                              className={diagnosis.confidence > 75 ? 'bg-teal-600' : ''}
                            >
                              {diagnosis.confidence}%
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="mb-4">
                            <p className="text-xs font-medium text-gray-600 mb-2">Fitur Kunci:</p>
                            <ul className="space-y-1">
                              {diagnosis.keyFeatures.map((feature, idx) => (
                                <li key={idx} className="text-xs text-gray-700 flex gap-2">
                                  <span className="text-teal-600 flex-shrink-0">•</span>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <Button
                            onClick={() => handleSelectDiagnosis(diagnosis.id)}
                            className="w-full bg-teal-600 hover:bg-teal-700"
                            size="sm"
                          >
                            Pilih Diagnosis Ini
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Follow-up Questions */}
                <Card className="border-2 border-gray-200">
                  <Accordion type="single" collapsible defaultValue="follow-up">
                    <AccordionItem value="follow-up" className="border-none">
                      <AccordionTrigger className="px-6 py-4 hover:no-underline">
                        <div className="flex items-center gap-3">
                          <Zap className="w-5 h-5 text-orange-600" />
                          <div className="text-left">
                            <p className="font-semibold text-gray-900">Pertanyaan Anamnesis Lanjutan</p>
                            <p className="text-sm text-gray-600">Jawab pertanyaan ini untuk mempersempit diagnosis</p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                          {followUpQuestions.map((question) => (
                            <div
                              key={question.id}
                              className="p-4 bg-slate-50 rounded-lg border border-slate-200"
                            >
                              <Label className="text-sm font-medium text-gray-900 mb-3 block">
                                {question.text}
                              </Label>
                              <RadioGroup
                                value={answers[question.id] || ''}
                                onValueChange={(value) => handleAnswerChange(question.id, value)}
                                className="flex gap-4"
                              >
                                {question.options?.map((option) => (
                                  <div key={option} className="flex items-center space-x-2">
                                    <RadioGroupItem
                                      value={option}
                                      id={`${question.id}-${option}`}
                                    />
                                    <Label
                                      htmlFor={`${question.id}-${option}`}
                                      className="cursor-pointer text-sm font-medium"
                                    >
                                      {option}
                                    </Label>
                                  </div>
                                ))}
                              </RadioGroup>
                            </div>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </Card>
              </div>

              {/* Bottom Action Bar */}
              <div className="mt-6 p-4 bg-white rounded-lg border-2 border-gray-200 shadow-lg sticky bottom-4">
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={handleReset}>
                    Reset Anamnesis
                  </Button>
                  <Button
                    onClick={handleUpdateDifferential}
                    className="bg-teal-600 hover:bg-teal-700 flex items-center gap-2"
                  >
                    Perbarui Diagnosis Banding
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Scenario 1 Final: Single Recommended Diagnosis */}
          {currentState === 'final' && (
            <motion.div
              key="final"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Alert className="mb-6 border-2 border-green-300 bg-green-50">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <AlertDescription className="text-green-900 ml-2">
                  <strong>Diagnosis telah mengerucut</strong> berdasarkan anamnesis terbaru.
                </AlertDescription>
              </Alert>

              {/* Main Diagnosis Card */}
              <Card className="border-4 border-green-300 bg-gradient-to-br from-green-50 to-teal-50 shadow-xl mb-6">
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <Badge className="bg-green-600 text-white mb-2">
                        Diagnosis Paling Mungkin
                      </Badge>
                      <CardTitle className="text-2xl text-gray-900 mb-2">
                        {finalDiagnosis.name}
                      </CardTitle>
                      <p className="text-sm text-green-700 font-medium">
                        Tingkat Keyakinan: {finalDiagnosis.confidence}% • Berdasarkan anamnesis yang dilengkapi
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Clinical Summary */}
                  <div className="p-4 bg-white rounded-lg border-2 border-green-200">
                    <h4 className="font-semibold text-gray-900 mb-2">Ringkasan Klinis:</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Berdasarkan anamnesis yang telah dilengkapi, diagnosis <strong>{finalDiagnosis.name}</strong> merupakan
                      diagnosis yang paling sesuai dengan temuan klinis. {finalDiagnosis.whyLikely}. 
                      Karakteristik nyeri pleuritik yang khas disertai onset akut mendukung diagnosis ini.
                    </p>
                  </div>

                  {/* Key Findings */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <ClipboardList className="w-5 h-5 text-teal-600" />
                      Temuan Kunci dari Anamnesis:
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {keyFindings.map((finding, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-200"
                        >
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{finding}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      onClick={() => {
                        if (finalDiagnosis.pathwayId && onComplete) {
                          onComplete(finalDiagnosis.pathwayId);
                          toast.success('Mengakses Clinical Guideline...');
                        }
                      }}
                      className="flex-1 bg-teal-600 hover:bg-teal-700 flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Akses Clinical Guideline
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 border-2 border-teal-300 hover:bg-teal-50"
                      onClick={() => setCurrentState('narrowing')}
                    >
                      Lihat Diagnosis Banding Lain
                    </Button>
                  </div>

                  {/* Important Note */}
                  <Alert className="border-amber-300 bg-amber-50">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                    <AlertDescription className="text-sm text-amber-900 ml-2">
                      <strong>Catatan Penting:</strong> Konfirmasi diagnosis tetap memerlukan pemeriksaan fisik 
                      dan/atau pemeriksaan penunjang sesuai guideline klinis.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Other Differential Diagnoses */}
              <Card className="border-2 border-gray-200">
                <Accordion type="single" collapsible>
                  <AccordionItem value="other-dd" className="border-none">
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-gray-600" />
                        <div className="text-left">
                          <p className="font-semibold text-gray-900">Diagnosis Banding yang Masih Mungkin</p>
                          <p className="text-sm text-gray-600">
                            {differentialDiagnoses.length - 1} diagnosis banding lainnya
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-3">
                        {differentialDiagnoses
                          .filter((d) => d.id !== finalDiagnosis.id)
                          .map((diagnosis) => (
                            <div
                              key={diagnosis.id}
                              className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                            >
                              <div className="flex items-start justify-between gap-3 mb-2">
                                <h5 className="font-semibold text-gray-900">{diagnosis.name}</h5>
                                <Badge variant="secondary">{diagnosis.confidence}%</Badge>
                              </div>
                              <p className="text-sm text-gray-600 italic">
                                Kurang mungkin: {diagnosis.whyUnlikely}
                              </p>
                            </div>
                          ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Helper Button */}
      <Dialog open={showGuidelineModal} onOpenChange={setShowGuidelineModal}>
        <DialogTrigger asChild>
          <Button
            className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-2xl bg-teal-600 hover:bg-teal-700 z-40"
            size="icon"
          >
            <FileText className="w-6 h-6" />
          </Button>
        </DialogTrigger>
      </Dialog>
    </div>
  );
}