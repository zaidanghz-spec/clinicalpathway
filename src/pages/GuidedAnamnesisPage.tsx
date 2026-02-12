import { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Clock, 
  Activity, 
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  MapPin,
  Zap
} from 'lucide-react';
import Navbar from '../components/Navbar';
import ProgressBar from '../components/ProgressBar';
import { AnamnesisData, calculateCompletion, generateSuggestions } from '../lib/anamnesisEngine';
import { toast } from 'sonner';

const initialData: AnamnesisData = {
  onset: {
    when: '',
    suddenGradual: '',
    activity: '',
  },
  provocation: {
    worsenedBy: [],
    relievedBy: [],
  },
  quality: {
    description: '',
    type: [],
  },
  region: {
    location: '',
    radiation: [],
  },
  severity: {
    scale: 0,
    impact: '',
  },
  time: {
    duration: '',
    pattern: '',
    frequency: '',
  },
};

const sections = [
  { id: 'onset', title: 'Onset', subtitle: 'Kapan gejala dimulai?', icon: Clock, color: 'blue' },
  { id: 'provocation', title: 'Provocation', subtitle: 'Diperberat/diperingan oleh?', icon: Zap, color: 'orange' },
  { id: 'quality', title: 'Quality', subtitle: 'Kualitas gejala', icon: Activity, color: 'purple' },
  { id: 'region', title: 'Region', subtitle: 'Lokasi & radiasi', icon: MapPin, color: 'green' },
  { id: 'severity', title: 'Severity', subtitle: 'Skala keparahan', icon: TrendingUp, color: 'red' },
  { id: 'time', title: 'Time', subtitle: 'Durasi gejala', icon: Clock, color: 'teal' },
];

export default function GuidedAnamnesisPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(-1);
  const [data, setData] = useState<AnamnesisData>(initialData);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const completion = useMemo(() => calculateCompletion(data), [data]);
  const suggestions = useMemo(() => {
    if (completion >= 70) {
      return generateSuggestions(data);
    }
    return [];
  }, [data, completion]);

  const toggleInArray = (arr: string[], value: string) => {
    return arr.includes(value) ? arr.filter(v => v !== value) : [...arr, value];
  };

  const handleGenerateSuggestions = () => {
    if (completion < 70) {
      toast.error('Lengkapi minimal 70% data anamnesis untuk mendapatkan suggestions');
      return;
    }
    setShowSuggestions(true);
    toast.success('AI suggestions generated!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link 
            to="/home" 
            className="inline-flex items-center gap-2 text-slate-600 hover:text-purple-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Home</span>
          </Link>

          <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-white/20">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Guided Anamnesis - OPQRST Framework
            </h1>
            <p className="text-slate-600 mb-4">
              Sistem anamnesis terstruktur dengan AI-powered differential diagnosis suggestion
            </p>

            <ProgressBar percentage={completion} label="Kelengkapan Anamnesis" />

            {completion < 50 && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <strong>Data anamnesis belum cukup spesifik.</strong> Lengkapi minimal 50% untuk melanjutkan.
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: OPQRST Sections */}
          <div className="lg:col-span-2 space-y-4">
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden"
              >
                <button
                  onClick={() => setActiveSection(activeSection === index ? -1 : index)}
                  className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 bg-${section.color}-100 rounded-xl flex items-center justify-center`}>
                      <section.icon className={`w-6 h-6 text-${section.color}-600`} />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-lg text-slate-900">{section.title}</h3>
                      <p className="text-sm text-slate-600">{section.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${
                    activeSection === index ? 'rotate-90' : ''
                  }`} />
                </button>

                <AnimatePresence>
                  {activeSection === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-slate-200"
                    >
                      <div className="p-6 space-y-4">
                        {/* ONSET Section */}
                        {section.id === 'onset' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Kapan gejala dimulai?
                              </label>
                              <input
                                type="text"
                                value={data.onset.when}
                                onChange={(e) => setData({ ...data, onset: { ...data.onset, when: e.target.value } })}
                                placeholder="Contoh: 2 jam yang lalu, pagi ini pukul 06:00..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Apakah gejala muncul secara tiba-tiba atau perlahan?
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {['sudden', 'gradual'].map((type, idx) => (
                                  <button
                                    key={type}
                                    onClick={() => setData({ ...data, onset: { ...data.onset, suddenGradual: type } })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      data.onset.suddenGradual === type
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                                        : 'border-slate-200 hover:border-purple-300'
                                    }`}
                                  >
                                    {idx === 0 ? 'Tiba-tiba (Sudden)' : 'Bertahap (Gradual)'}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Aktivitas saat gejala muncul:
                              </label>
                              <input
                                type="text"
                                value={data.onset.activity}
                                onChange={(e) => setData({ ...data, onset: { ...data.onset, activity: e.target.value } })}
                                placeholder="Contoh: Berjalan, berolahraga, istirahat..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            </div>
                          </>
                        )}

                        {/* PROVOCATION Section */}
                        {section.id === 'provocation' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Diperberat oleh: (pilih semua yang sesuai)
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {['exertion', 'breathing', 'eating', 'movement', 'stress'].map(factor => (
                                  <button
                                    key={factor}
                                    onClick={() => setData({ 
                                      ...data, 
                                      provocation: { ...data.provocation, worsenedBy: toggleInArray(data.provocation.worsenedBy, factor) }
                                    })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      data.provocation.worsenedBy.includes(factor)
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                                        : 'border-slate-200 hover:border-purple-300'
                                    }`}
                                  >
                                    {factor === 'exertion' ? 'Aktivitas' : factor === 'breathing' ? 'Bernapas' : factor === 'eating' ? 'Makan' : factor === 'movement' ? 'Gerakan' : 'Stres'}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Diperingan oleh:
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {['rest', 'medication', 'position change'].map(factor => (
                                  <button
                                    key={factor}
                                    onClick={() => setData({ 
                                      ...data, 
                                      provocation: { ...data.provocation, relievedBy: toggleInArray(data.provocation.relievedBy, factor) }
                                    })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      data.provocation.relievedBy.includes(factor)
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                                        : 'border-slate-200 hover:border-purple-300'
                                    }`}
                                  >
                                    {factor === 'rest' ? 'Istirahat' : factor === 'medication' ? 'Obat' : 'Ubah posisi'}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}

                        {/* QUALITY Section */}
                        {section.id === 'quality' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Deskripsi kualitas gejala dengan kata-kata pasien:
                              </label>
                              <textarea
                                value={data.quality.description}
                                onChange={(e) => setData({ ...data, quality: { ...data.quality, description: e.target.value } })}
                                placeholder="Seperti apa rasanya? Gunakan kata-kata pasien sendiri..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                                rows={3}
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Pilih deskriptor yang sesuai:
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {['sharp', 'dull', 'burning', 'stabbing', 'crushing', 'pressure'].map(descriptor => (
                                  <button
                                    key={descriptor}
                                    onClick={() => setData({ 
                                      ...data, 
                                      quality: { ...data.quality, type: toggleInArray(data.quality.type, descriptor) }
                                    })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      data.quality.type.includes(descriptor)
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                                        : 'border-slate-200 hover:border-purple-300'
                                    }`}
                                  >
                                    {descriptor === 'sharp' ? 'Tajam' : descriptor === 'dull' ? 'Tumpul' : descriptor === 'burning' ? 'Terbakar' : descriptor === 'stabbing' ? 'Ditusuk' : descriptor === 'crushing' ? 'Dihimpit' : 'Tertekan'}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}

                        {/* REGION Section */}
                        {section.id === 'region' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Lokasi gejala:
                              </label>
                              <input
                                type="text"
                                value={data.region.location}
                                onChange={(e) => setData({ ...data, region: { ...data.region, location: e.target.value } })}
                                placeholder="Dimana tepatnya? Dada, perut, kepala, dll"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Menjalar ke:
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {['left arm', 'right arm', 'jaw', 'back', 'abdomen', 'none'].map(location => (
                                  <button
                                    key={location}
                                    onClick={() => setData({ 
                                      ...data, 
                                      region: { ...data.region, radiation: toggleInArray(data.region.radiation, location) }
                                    })}
                                    className={`p-2 text-sm rounded-lg border transition-all ${
                                      data.region.radiation.includes(location)
                                        ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                                        : 'border-slate-200 hover:border-purple-300'
                                    }`}
                                  >
                                    {location === 'left arm' ? 'Lengan kiri' : location === 'right arm' ? 'Lengan kanan' : location === 'jaw' ? 'Rahang' : location === 'back' ? 'Punggung' : location === 'abdomen' ? 'Perut' : 'Tidak menjalar'}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}

                        {/* SEVERITY Section */}
                        {section.id === 'severity' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Pain Scale (0-10): {data.severity.scale}/10
                              </label>
                              <input
                                type="range"
                                min="0"
                                max="10"
                                value={data.severity.scale}
                                onChange={(e) => setData({ ...data, severity: { ...data.severity, scale: parseInt(e.target.value) } })}
                                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                              />
                              <div className="flex justify-between text-xs text-slate-500 mt-1">
                                <span>No pain</span>
                                <span className="text-red-600 font-semibold">Worst pain imaginable</span>
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Dampak terhadap aktivitas:
                              </label>
                              <textarea
                                value={data.severity.impact}
                                onChange={(e) => setData({ ...data, severity: { ...data.severity, impact: e.target.value } })}
                                placeholder="Bagaimana gejala ini mempengaruhi aktivitas sehari-hari?"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                                rows={2}
                              />
                            </div>

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                              <div className="text-sm font-semibold text-slate-700 mb-2">Pain Scale Reference:</div>
                              <div className="space-y-1 text-xs text-slate-600">
                                <div>0-3: Nyeri ringan, aktivitas tidak terganggu</div>
                                <div>4-6: Nyeri sedang, aktivitas sedikit terganggu</div>
                                <div>7-10: Nyeri berat, aktivitas sangat terganggu</div>
                              </div>
                            </div>
                          </>
                        )}

                        {/* TIME Section */}
                        {section.id === 'time' && (
                          <>
                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Durasi gejala:
                              </label>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                {['<1 hour', '1-6 hours', '6-24 hours', '>24 hours'].map(dur => (
                                  <button
                                    key={dur}
                                    onClick={() => setData({ ...data, time: { ...data.time, duration: dur } })}
                                    className={`p-3 text-sm rounded-lg border transition-all ${
                                      data.time.duration === dur
                                        ? 'border-teal-600 bg-teal-50 text-teal-900 font-semibold'
                                        : 'border-slate-200 hover:border-teal-300'
                                    }`}
                                  >
                                    {dur === '<1 hour' ? '<1 jam' : dur === '1-6 hours' ? '1-6 jam' : dur === '6-24 hours' ? '6-24 jam' : '>24 jam'}
                                  </button>
                                ))}\n                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Pola waktu:
                              </label>
                              <input
                                type="text"
                                value={data.time.pattern}
                                onChange={(e) => setData({ ...data, time: { ...data.time, pattern: e.target.value } })}
                                placeholder="Contoh: Konstan, hilang-timbul, membaik, memburuk..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            </div>

                            <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Frekuensi:
                              </label>
                              <input
                                type="text"
                                value={data.time.frequency}
                                onChange={(e) => setData({ ...data, time: { ...data.time, frequency: e.target.value } })}
                                placeholder="Contoh: Setiap hari, beberapa kali seminggu..."
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Right: AI Suggestions */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 sticky top-20">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-purple-600" />
                <h3 className="font-semibold text-lg text-slate-900">AI Suggestions</h3>
              </div>

              {completion < 70 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-8 h-8 text-purple-600 animate-pulse" />
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                    Lengkapi <strong>{70 - Math.round(completion)}%</strong> lagi untuk mendapatkan AI-powered suggestions
                  </p>
                  <div className="text-xs text-slate-500">
                    Current: {Math.round(completion)}% / Required: 70%
                  </div>
                </div>
              ) : suggestions.length === 0 ? (
                <div className="text-center py-8">
                  <button
                    onClick={handleGenerateSuggestions}
                    className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Sparkles className="w-5 h-5" />
                    Generate Suggestions
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600">
                    Berdasarkan data anamnesis, berikut differential diagnosis:
                  </p>

                  {suggestions.map((suggestion, index) => (
                    <motion.div
                      key={suggestion.diseaseId}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`p-4 rounded-xl border-2 ${
                        index === 0
                          ? 'border-purple-600 bg-purple-50 shadow-lg shadow-purple-200'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {index === 0 && (
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-bold text-purple-600">MOST LIKELY</span>
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-slate-900">{suggestion.diseaseName}</h4>
                        <span className="text-lg font-bold text-purple-600">{Math.round(suggestion.probability)}%</span>
                      </div>

                      {suggestion.matchedCriteria.length > 0 && (
                        <div className="mb-3">
                          <div className="text-xs font-semibold text-slate-600 mb-1">Matched criteria:</div>
                          <ul className="space-y-1">
                            {suggestion.matchedCriteria.slice(0, 2).map((criteria, idx) => (
                              <li key={idx} className="text-xs text-slate-600 flex items-start gap-1">
                                <CheckCircle2 className="w-3 h-3 text-green-600 flex-shrink-0 mt-0.5" />
                                <span>{criteria}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {suggestion.additionalQuestions.length > 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-3">
                          <div className="text-xs font-semibold text-blue-900 mb-2">
                            Pertanyaan targeted untuk konfirmasi:
                          </div>
                          <ul className="space-y-1">
                            {suggestion.additionalQuestions.map((q, idx) => (
                              <li key={idx} className="text-xs text-blue-800">• {q}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <Link
                        to={`/pathway/${suggestion.diseaseId}`}
                        className="block mt-3 text-center py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors"
                      >
                        Lihat Clinical Pathway →
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
