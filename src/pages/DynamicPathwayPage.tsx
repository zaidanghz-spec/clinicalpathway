import { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Circle,
  StickyNote,
  AlertTriangle,
  Info,
  AlertCircle,
  ChevronRight,
  Send,
  X,
  FileText,
  Sparkles,
  Target,
  TrendingUp,
  Pill,
  Heart,
  Activity
} from 'lucide-react';
import { diseases } from '../lib/diseases';
import { dynamicPathways, PathwayNode, ChecklistNode, DecisionNode } from '../lib/dynamicPathways';
import { toast } from 'sonner';
import { EvidenceTag } from '../components/clinical/EvidenceTag';
import { MedicationCard } from '../components/clinical/MedicationCard';
import { useAuth } from '../contexts/AuthContext';
import { usePathwaySessions } from '../hooks/usePathwaySessions';

export default function DynamicPathwayPage() {
  const { diseaseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { currentSession, createSession, updateSession, completeSession } = usePathwaySessions();
  
  const disease = diseases.find(d => d.id === diseaseId);
  const pathway = dynamicPathways[diseaseId || ''];
  
  const [currentNodeId, setCurrentNodeId] = useState<string>(pathway?.startNodeId || '');
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [stepNotes, setStepNotes] = useState<Record<string, string>>({});
  const [showNotesFor, setShowNotesFor] = useState<string | null>(null);
  const [showValidationWarning, setShowValidationWarning] = useState(false);
  const [pendingBranchId, setPendingBranchId] = useState<string | null>(null);
  const [showVariationModal, setShowVariationModal] = useState(false);
  const [variationReason, setVariationReason] = useState('');
  const [pathwayHistory, setPathwayHistory] = useState<Array<{ nodeId: string; nodeName: string }>>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  const nodeRef = useRef<HTMLDivElement>(null);

  const currentNode = pathway?.nodes[currentNodeId];
  
  // Initialize pathway session on mount
  useEffect(() => {
    if (disease && pathway && user && !sessionId) {
      createSession(diseaseId || '', disease.name).then(session => {
        if (session) {
          setSessionId(session.id);
          toast.success('Session started - progress will be auto-saved');
        }
      });
    }
  }, [disease, pathway, user]);

  // Auto-scroll to new node
  useEffect(() => {
    if (nodeRef.current) {
      nodeRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [currentNodeId]);

  // Check if current checklist node is complete
  const isCurrentNodeComplete = useMemo(() => {
    if (!currentNode || currentNode.type !== 'checklist') return true;
    const node = currentNode as ChecklistNode;
    const requiredItems = node.items.filter(item => item.required);
    return requiredItems.every(item => checkedSteps[item.id]);
  }, [currentNode, checkedSteps]);

  // Get incomplete steps for current node
  const incompleteSteps = useMemo(() => {
    if (!currentNode || currentNode.type !== 'checklist') return [];
    const node = currentNode as ChecklistNode;
    return node.items.filter(item => !checkedSteps[item.id]);
  }, [currentNode, checkedSteps]);

  const handleToggle = (stepId: string) => {
    setCheckedSteps(prev => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  const handleBranchSelect = (branchId: string, nextNodeId: string, branchTitle: string) => {
    // Check if previous node validation is needed
    const previousNode = pathwayHistory.length > 0 ? 
      pathway?.nodes[pathwayHistory[pathwayHistory.length - 1].nodeId] : null;
    
    if (previousNode && previousNode.type === 'checklist' && !isCurrentNodeComplete) {
      setShowValidationWarning(true);
      setPendingBranchId(nextNodeId);
      return;
    }

    // Navigate to next node
    navigateToNode(nextNodeId, branchTitle);
  };

  const navigateToNode = (nextNodeId: string, branchTitle: string) => {
    if (currentNode) {
      setCompletedNodes(prev => [...prev, currentNodeId]);
      setPathwayHistory(prev => [...prev, { nodeId: currentNodeId, nodeName: currentNode.type === 'checklist' ? currentNode.title : currentNode.title }]);
    }
    setCurrentNodeId(nextNodeId);
    setShowValidationWarning(false);
    setPendingBranchId(null);
    toast.success(`Navigating to: ${branchTitle}`);
  };

  const handleContinueWithIncomplete = () => {
    setShowValidationWarning(false);
    setShowVariationModal(true);
  };

  const handleVariationSubmit = () => {
    if (!variationReason.trim() || variationReason.length < 30) {
      toast.error('Alasan variasi klinis minimal 30 karakter');
      return;
    }
    
    if (pendingBranchId) {
      const nextNode = pathway?.nodes[pendingBranchId];
      navigateToNode(pendingBranchId, nextNode?.type === 'checklist' ? nextNode.title : (nextNode as DecisionNode).title);
      setShowVariationModal(false);
      setVariationReason('');
      toast.success('Variasi klinis didokumentasikan');
    }
  };

  const handleSubmitPathway = () => {
    toast.success(`Clinical pathway for ${disease?.name} completed!`);
    navigate('/home');
  };

  // Get next node for automatic progression
  const getNextNodeId = (currentNodeId: string): string | null => {
    const nodeNextMap: Record<string, string> = {
      // Vertigo pathway auto-progression
      'vertigo-initial-assessment': 'vertigo-central-peripheral-decision',
      'peripheral-vertigo-workup': 'peripheral-diagnosis-decision',
      'bppv-diagnostic-maneuvers': 'bppv-treatment-decision',
      
      // ISPA pathway auto-progression
      'ispa-initial-assessment': 'ispa-severity-triage',
      'ispa-pneumonia-workup': 'pneumonia-severity-decision',
      
      // DM Type 2 pathway auto-progression
      'dm2-initial-assessment': 'dm2-new-vs-established-decision',
      'dm2-glycemic-control-assessment': 'dm2-control-stratification-decision',
      
      // Alergi & Dermatitis pathway auto-progression
      'allergy-initial-assessment': 'allergy-acute-vs-chronic-decision',
      
      // Fraktur pathway auto-progression
      'fracture-atls-assessment': 'fracture-open-vs-closed-decision',
      'closed-fracture-management': 'closed-fracture-urgency-decision',
      
      // PMR pathway auto-progression
      'pmr-initial-assessment': 'pmr-acr-eular-scoring',
      'pmr-acr-eular-scoring': 'pmr-diagnosis-decision',
      'pmr-standard-treatment': 'pmr-tapering-protocol',
      'pmr-tapering-protocol': 'pmr-monitoring-followup',
      
      // RA pathway auto-progression
      'ra-initial-assessment': 'ra-laboratory-workup',
      'ra-laboratory-workup': 'ra-acr-eular-classification',
      'ra-acr-eular-classification': 'ra-diagnosis-decision',
      'ra-disease-activity-assessment': 'ra-treatment-initiation',
      'ra-treatment-initiation': 'ra-monitoring-protocol',
      'ra-monitoring-protocol': 'ra-treatment-escalation-decision',
      
      // CAP pathway auto-progression
      'cap-initial-assessment': 'cap-diagnostic-workup',
      'cap-diagnostic-workup': 'cap-severity-scoring',
      'cap-severity-scoring': 'cap-severity-decision',
      
      // TB pathway auto-progression
      'tb-symptoms-screening': 'tb-diagnostic-workup',
      'tb-diagnostic-workup': 'tb-classification-decision',
      'tb-ds-treatment-initiation': 'tb-intensive-phase-monitoring',
      'tb-intensive-phase-monitoring': 'tb-continuation-phase-monitoring',
      'tb-continuation-phase-monitoring': 'tb-treatment-outcome-decision',
      
      // Stroke pathway auto-progression
      'stroke-emergency-assessment': 'stroke-diagnostic-workup',
      'stroke-diagnostic-workup': 'stroke-thrombolysis-decision',
    };
    return nodeNextMap[currentNodeId] || null;
  };

  const handleContinueToNext = () => {
    const nextId = getNextNodeId(currentNodeId);
    if (nextId && pathway?.nodes[nextId]) {
      const nextNode = pathway.nodes[nextId];
      navigateToNode(nextId, nextNode.type === 'checklist' ? nextNode.title : (nextNode as DecisionNode).title);
    }
  };

  if (!disease || !pathway) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
          <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4 text-slate-900">Pathway Not Found</h2>
          <button 
            onClick={() => navigate('/home')}
            className="px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-20 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
            
            <div className="text-center">
              <div className="font-bold text-slate-900">{disease.name}</div>
              <div className="text-xs text-slate-500">Dynamic Clinical Guideline</div>
            </div>

            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pathway Breadcrumb */}
        {pathwayHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm"
          >
            <div className="flex items-center gap-2 text-sm text-slate-600 overflow-x-auto">
              <Target className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span className="font-semibold text-slate-900">Pathway:</span>
              {pathwayHistory.map((item, idx) => (
                <span key={idx} className="flex items-center gap-2 flex-shrink-0">
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-700">{item.nodeName}</span>
                </span>
              ))}
              <ChevronRight className="w-4 h-4 text-slate-400" />
              <span className="text-teal-700 font-semibold">
                {currentNode?.type === 'checklist' ? currentNode.title : (currentNode as DecisionNode)?.title}
              </span>
            </div>
          </motion.div>
        )}

        {/* Current Node */}
        <div ref={nodeRef}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentNodeId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              {currentNode?.type === 'checklist' && (
                <ChecklistNodeComponent
                  node={currentNode as ChecklistNode}
                  checkedSteps={checkedSteps}
                  stepNotes={stepNotes}
                  showNotesFor={showNotesFor}
                  onToggle={handleToggle}
                  onNotesChange={(id, notes) => setStepNotes(prev => ({ ...prev, [id]: notes }))}
                  onToggleNotes={(id) => setShowNotesFor(showNotesFor === id ? null : id)}
                  isComplete={isCurrentNodeComplete}
                />
              )}

              {currentNode?.type === 'decision' && (
                <DecisionNodeComponent
                  node={currentNode as DecisionNode}
                  onBranchSelect={handleBranchSelect}
                  pathway={pathway}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Validation Warning */}
        <AnimatePresence>
          {showValidationWarning && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-2xl px-4"
            >
              <div className="bg-orange-50 border-2 border-orange-300 rounded-2xl shadow-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-orange-900 mb-2">
                      Peringatan: Checklist Belum Lengkap
                    </h3>
                    <p className="text-sm text-orange-800 mb-4">
                      {incompleteSteps.length} langkah belum diselesaikan pada node saat ini. 
                      Anda bisa melengkapi checklist atau melanjutkan dengan dokumentasi variasi klinis.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setShowValidationWarning(false);
                          setPendingBranchId(null);
                        }}
                        className="px-4 py-2 bg-white border-2 border-orange-300 text-orange-700 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
                      >
                        Kembali ke Checklist
                      </button>
                      <button
                        onClick={handleContinueWithIncomplete}
                        className="px-4 py-2 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 transition-colors"
                      >
                        Lanjutkan dengan Variasi
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue Button (shown for intermediate checklist nodes with next decision) - PRIORITY FIRST */}
        {currentNode?.type === 'checklist' && isCurrentNodeComplete && getNextNodeId(currentNodeId) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 sticky bottom-6 z-10"
          >
            <button
              onClick={handleContinueToNext}
              className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 hover:shadow-xl"
            >
              <TrendingUp className="w-5 h-5" />
              <span>Continue to Next Step</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {/* Submit Button (shown at terminal nodes ONLY when no next step exists) */}
        {currentNode?.type === 'checklist' && isCurrentNodeComplete && !getNextNodeId(currentNodeId) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 sticky bottom-6 z-10"
          >
            <button
              onClick={handleSubmitPathway}
              className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg shadow-teal-200 hover:shadow-xl"
            >
              <Send className="w-5 h-5" />
              <span>Complete Pathway</span>
              <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Variation Modal */}
      <AnimatePresence>
        {showVariationModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVariationModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Dokumentasi Variasi Klinis</h3>
                    <p className="text-sm text-slate-600">Jelaskan alasan modifikasi protokol</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowVariationModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>

              <div className="p-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      Variasi dari protokol standar memerlukan dokumentasi untuk audit klinis dan 
                      pembelajaran sistem. Jelaskan kondisi pasien yang memerlukan modifikasi.
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Langkah yang belum diselesaikan:
                  </label>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-h-48 overflow-y-auto">
                    <ul className="space-y-2">
                      {incompleteSteps.map((step, idx) => (
                        <li key={step.id} className="text-sm text-slate-700 flex items-start gap-2">
                          <span className="text-slate-400">{idx + 1}.</span>
                          <span>{step.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Alasan Variasi Klinis: <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    value={variationReason}
                    onChange={(e) => setVariationReason(e.target.value)}
                    placeholder="Contoh: Pasien memiliki riwayat alergi terhadap aspirin, sehingga antiplatelet diganti dengan clopidogrel monoterapi sesuai diskusi dengan senior. Troponin negative dengan ECG normal, sehingga loading dose tidak diberikan..."
                    className="w-full p-4 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none"
                    rows={6}
                  />
                  <div className="mt-2 text-xs text-slate-500">
                    {variationReason.length}/30 karakter minimum
                  </div>
                </div>

                <button
                  onClick={handleVariationSubmit}
                  disabled={variationReason.length < 30}
                  className={`w-full mt-6 py-4 rounded-xl font-semibold text-white transition-all ${
                    variationReason.length >= 30
                      ? 'bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 shadow-lg'
                      : 'bg-slate-300 cursor-not-allowed'
                  }`}
                >
                  Simpan Variasi & Lanjutkan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Checklist Node Component
function ChecklistNodeComponent({ 
  node, 
  checkedSteps, 
  stepNotes,
  showNotesFor,
  onToggle, 
  onNotesChange,
  onToggleNotes,
  isComplete
}: { 
  node: ChecklistNode; 
  checkedSteps: Record<string, boolean>;
  stepNotes: Record<string, string>;
  showNotesFor: string | null;
  onToggle: (id: string) => void;
  onNotesChange: (id: string, notes: string) => void;
  onToggleNotes: (id: string) => void;
  isComplete: boolean;
}) {
  const completedCount = node.items.filter(item => checkedSteps[item.id]).length;
  const percentage = Math.round((completedCount / node.items.length) * 100);

  const categoryColors: Record<string, { bg: string; text: string }> = {
    assessment: { bg: 'bg-purple-100', text: 'text-purple-700' },
    action: { bg: 'bg-teal-100', text: 'text-teal-700' },
    medication: { bg: 'bg-green-100', text: 'text-green-700' },
    safety: { bg: 'bg-red-100', text: 'text-red-700' },
    documentation: { bg: 'bg-blue-100', text: 'text-blue-700' }
  };

  // Separate medication items from other items
  const medicationItems = node.items.filter(item => item.category === 'medication');
  const otherItems = node.items.filter(item => item.category !== 'medication');
  const isEmergencyNode = node.title.toLowerCase().includes('stemi') || 
                          node.title.toLowerCase().includes('emergency') ||
                          node.title.toLowerCase().includes('immediate');

  return (
    <div className="space-y-6">
      {/* Node Header */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{node.title}</h2>
            {node.description && (
              <p className="text-slate-600">{node.description}</p>
            )}
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-teal-600">{percentage}%</div>
            <div className="text-xs text-slate-500">{completedCount}/{node.items.length}</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full"
          />
        </div>

        {isComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 p-3 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-green-800">
              Node complete - Ready to proceed
            </span>
          </motion.div>
        )}
      </div>

      {/* Medications Section */}
      {medicationItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Pill className="w-6 h-6 text-emerald-600" />
            <h3 className="text-xl font-bold text-slate-900">Medications</h3>
            <span className="text-sm text-slate-500">
              {medicationItems.filter(item => checkedSteps[item.id]).length}/{medicationItems.length} completed
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {medicationItems.map((item) => {
              const isChecked = checkedSteps[item.id];
              const medicationType = item.required && isEmergencyNode ? 'emergency' : 'standard';
              
              // Parse medication details from title and description
              const name = item.title.split(':')[0].replace(/(STAT|-|–)/g, '').trim();
              const dose = item.title.includes(':') ? item.title.split(':')[1].trim() : item.title;
              const indication = item.description.split('.')[0];
              const contraindication = item.description.toLowerCase().includes('kontraindikasi') ||
                                      item.description.toLowerCase().includes('hindari') ||
                                      item.description.toLowerCase().includes('hati-hati')
                ? item.description.split(/kontraindikasi|hindari|hati-hati/i)[1]?.split('.')[0]
                : undefined;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: medicationItems.indexOf(item) * 0.1 }}
                  className="relative"
                >
                  <div
                    className={`transition-all duration-300 ${
                      isChecked ? 'opacity-60 scale-95' : 'opacity-100'
                    }`}
                  >
                    <MedicationCard
                      name={name}
                      dose={dose}
                      route="As prescribed"
                      indication={indication}
                      contraindication={contraindication}
                      type={medicationType}
                    />
                  </div>
                  
                  {/* Checkbox overlay */}
                  <button
                    onClick={() => onToggle(item.id)}
                    className="absolute top-3 right-3 z-10"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isChecked ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600 drop-shadow-lg" />
                      ) : (
                        <Circle className="w-7 h-7 text-white drop-shadow-lg hover:text-emerald-400" />
                      )}
                    </motion.div>
                  </button>

                  {/* Notes button */}
                  {item.required && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
                        REQUIRED
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Other Checklist Items */}
      {otherItems.length > 0 && (
        <div className="space-y-3">
          {medicationItems.length > 0 && (
            <div className="flex items-center gap-3 mt-6">
              <Activity className="w-6 h-6 text-teal-600" />
              <h3 className="text-xl font-bold text-slate-900">Clinical Actions & Assessment</h3>
              <span className="text-sm text-slate-500">
                {otherItems.filter(item => checkedSteps[item.id]).length}/{otherItems.length} completed
              </span>
            </div>
          )}
          
          {otherItems.map((item, index) => {
            const isChecked = checkedSteps[item.id];
            const colors = categoryColors[item.category];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div
                  className={`bg-white rounded-xl border-2 transition-all duration-300 hover:shadow-md ${
                    isChecked ? 'border-teal-300 bg-teal-50/30' : 'border-slate-200 hover:border-teal-200'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => onToggle(item.id)}
                        className="flex-shrink-0 mt-1"
                      >
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {isChecked ? (
                            <CheckCircle2 className="w-6 h-6 text-teal-600" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-400 hover:text-teal-400" />
                          )}
                        </motion.div>
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded ${colors.bg} ${colors.text}`}>
                                {item.category.toUpperCase()}
                              </span>
                              {item.required && (
                                <span className="text-xs text-red-600 font-semibold">REQUIRED</span>
                              )}
                            </div>
                            <h3 className={`font-semibold ${isChecked ? 'text-teal-900' : 'text-slate-900'}`}>
                              {item.title}
                            </h3>
                          </div>

                          <button
                            onClick={() => onToggleNotes(item.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              stepNotes[item.id] || showNotesFor === item.id
                                ? 'bg-blue-100 text-blue-600'
                                : 'bg-slate-100 text-slate-400 hover:text-slate-600'
                            }`}
                          >
                            <StickyNote className="w-4 h-4" />
                          </button>
                        </div>

                        <p className={`text-sm ${isChecked ? 'text-teal-700' : 'text-slate-600'}`}>
                          {item.description}
                        </p>

                        <AnimatePresence>
                          {showNotesFor === item.id && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-3"
                            >
                              <textarea
                                value={stepNotes[item.id] || ''}
                                onChange={(e) => onNotesChange(item.id, e.target.value)}
                                placeholder="Catatan klinis untuk langkah ini..."
                                className="w-full p-3 text-sm border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none bg-white"
                                rows={3}
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Decision Node Component
function DecisionNodeComponent({ 
  node, 
  onBranchSelect,
  pathway
}: { 
  node: DecisionNode; 
  onBranchSelect: (branchId: string, nextNodeId: string, branchTitle: string) => void;
  pathway: any;
}) {
  const warningColors = {
    info: { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'bg-blue-100', iconColor: 'text-blue-600' },
    warning: { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'bg-orange-100', iconColor: 'text-orange-600' },
    critical: { bg: 'bg-red-50', border: 'border-red-200', icon: 'bg-red-100', iconColor: 'text-red-600' }
  };

  const levelColors = node.warningLevel ? warningColors[node.warningLevel] : warningColors.info;
  const IconComponent = node.warningLevel === 'critical' ? AlertTriangle : 
                        node.warningLevel === 'warning' ? AlertCircle : Info;

  const branchColors: Record<string, string> = {
    red: 'from-red-500 to-red-600 hover:from-red-600 hover:to-red-700',
    orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
    yellow: 'from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700',
    green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
    blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
    purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
    teal: 'from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700'
  };

  return (
    <div className="space-y-6">
      {/* Decision Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${levelColors.bg} border-2 ${levelColors.border} rounded-2xl p-6`}
      >
        <div className="flex items-start gap-4">
          <div className={`w-14 h-14 ${levelColors.icon} rounded-xl flex items-center justify-center flex-shrink-0`}>
            <IconComponent className={`w-7 h-7 ${levelColors.iconColor}`} />
          </div>
          <div className="flex-1">
            <div className="text-sm font-semibold text-slate-500 uppercase mb-1">Decision Point</div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{node.title}</h2>
            <p className="text-slate-700">{node.description}</p>
          </div>
        </div>
      </motion.div>

      {/* Branch Options */}
      <div className="space-y-4">
        <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
          Select Pathway:
        </div>

        <div className="grid gap-4">
          {node.branches.map((branch, index) => (
            <motion.button
              key={branch.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onBranchSelect(branch.id, branch.nextNodeId, branch.title)}
              className="group relative overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${branchColors[branch.color]} text-white rounded-2xl p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]`}>
                <div className="flex items-center gap-4">
                  {branch.icon && (
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center text-4xl flex-shrink-0">
                      {branch.icon}
                    </div>
                  )}
                  
                  <div className="flex-1 text-left">
                    {branch.riskLevel && (
                      <div className="text-xs font-semibold uppercase mb-1 opacity-90">
                        {branch.riskLevel} Risk
                      </div>
                    )}
                    <h3 className="text-xl font-bold mb-2">{branch.title}</h3>
                    <p className="text-sm opacity-90">{branch.description}</p>
                  </div>

                  <ChevronRight className="w-8 h-8 opacity-70 group-hover:translate-x-2 transition-transform" />
                </div>

                {/* Ripple effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-white/10"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}