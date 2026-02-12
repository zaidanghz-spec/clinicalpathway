import { diseases } from './diseases';

export interface AnamnesisData {
  onset: {
    when: string;
    suddenGradual: string;
    activity: string;
  };
  provocation: {
    worsenedBy: string[];
    relievedBy: string[];
  };
  quality: {
    description: string;
    type: string[];
  };
  region: {
    location: string;
    radiation: string[];
  };
  severity: {
    scale: number;
    impact: string;
  };
  time: {
    duration: string;
    pattern: string;
    frequency: string;
  };
}

export interface PathwaySuggestion {
  diseaseId: string;
  diseaseName: string;
  probability: number;
  matchedCriteria: string[];
  additionalQuestions: string[];
}

export function calculateCompletion(data: AnamnesisData): number {
  const fields = [
    data.onset.when,
    data.onset.suddenGradual,
    data.provocation.worsenedBy.length > 0,
    data.provocation.relievedBy.length > 0,
    data.quality.description,
    data.quality.type.length > 0,
    data.region.location,
    data.severity.scale > 0,
    data.severity.impact,
    data.time.duration,
    data.time.pattern,
  ];

  const filledFields = fields.filter(Boolean).length;
  return (filledFields / fields.length) * 100;
}

export function generateSuggestions(data: AnamnesisData): PathwaySuggestion[] {
  const suggestions: PathwaySuggestion[] = [];

  // Simple scoring algorithm based on OPQRST data
  diseases.forEach(disease => {
    let score = 0;
    const matched: string[] = [];
    const questions: string[] = [];

    // Onset analysis
    if (data.onset.suddenGradual === 'sudden') {
      if (['acs', 'stroke', 'pulmonary-embolism', 'seizures'].includes(disease.id)) {
        score += 15;
        matched.push('Onset mendadak (sesuai dengan ' + disease.name + ')');
      }
    }

    // Severity analysis
    if (data.severity.scale >= 7) {
      if (disease.isEmergency) {
        score += 10;
        matched.push('Severity tinggi → kemungkinan kondisi emergency');
      }
    }

    // Quality analysis for chest pain
    if (data.quality.type.includes('crushing') || data.quality.type.includes('pressure')) {
      if (['acs', 'pulmonary-embolism'].includes(disease.id)) {
        score += 20;
        matched.push('Nyeri tipe crushing/pressure → suspect cardiac');
      }
    }

    // Region analysis
    if (data.region.location.toLowerCase().includes('chest') || 
        data.region.location.toLowerCase().includes('dada')) {
      if (['acs', 'heart-failure', 'pulmonary-embolism', 'pneumonia'].includes(disease.id)) {
        score += 15;
        matched.push('Lokasi nyeri dada');
      }
    }

    if (data.region.radiation.some(r => r.toLowerCase().includes('arm') || r.toLowerCase().includes('lengan'))) {
      if (disease.id === 'acs') {
        score += 20;
        matched.push('Radiasi ke lengan → highly suspicious for ACS');
      }
    }

    // Provocation analysis
    if (data.provocation.worsenedBy.some(p => p.toLowerCase().includes('exertion') || p.toLowerCase().includes('aktivitas'))) {
      if (['acs', 'heart-failure'].includes(disease.id)) {
        score += 15;
        matched.push('Diperberat aktivitas → cardiac origin');
      }
    }

    // Time pattern
    if (data.time.duration === '<1 hour' && data.onset.suddenGradual === 'sudden') {
      if (['acs', 'stroke', 'pulmonary-embolism', 'seizures'].includes(disease.id)) {
        score += 10;
        matched.push('Onset akut <1 jam');
      }
    }

    // Additional targeted questions
    if (score > 30) {
      if (disease.id === 'acs') {
        questions.push('Apakah ada riwayat diabetes, hipertensi, atau merokok?');
        questions.push('Apakah pasien berkeringat dingin saat nyeri?');
        questions.push('Apakah ada riwayat penyakit jantung keluarga?');
      } else if (disease.id === 'stroke') {
        questions.push('Apakah ada kelemahan satu sisi tubuh?');
        questions.push('Apakah bicara pelo atau wajah tidak simetris?');
        questions.push('Apakah ada riwayat hipertensi atau AF?');
      } else if (disease.id === 'pulmonary-embolism') {
        questions.push('Apakah ada riwayat perjalanan jauh atau immobilisasi?');
        questions.push('Apakah ada bengkak di kaki?');
        questions.push('Apakah ada riwayat DVT atau operasi?');
      }
    }

    if (score > 20) {
      suggestions.push({
        diseaseId: disease.id,
        diseaseName: disease.name,
        probability: Math.min(score, 95),
        matchedCriteria: matched,
        additionalQuestions: questions,
      });
    }
  });

  // Sort by probability
  return suggestions.sort((a, b) => b.probability - a.probability).slice(0, 3);
}
