import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import {
  CheckCircle2,
  AlertCircle,
  Clock,
  AlertTriangle,
  ArrowDown,
  Activity,
  RotateCcw,
  ChevronRight,
  XCircle,
} from "lucide-react";

interface PathwayStep {
  type: "start" | "assessment" | "decision" | "intervention" | "monitoring" | "discharge";
  title: string;
  content: string;
  time?: string;
  urgent?: boolean;
  path?: string;
  criteria?: string[];
  branches?: { label: string; path: string; description?: string }[];
}

interface PathwayFlowchartProps {
  title: string;
  description: string;
  steps: PathwayStep[];
}

interface IncompleteItem {
  index: number;
  text: string;
  reason: string;
}

export function PathwayFlowchart({ title, description, steps }: PathwayFlowchartProps) {
  const [completedCriteria, setCompletedCriteria] = useState<Record<string, boolean>>({});
  const [selectedPaths, setSelectedPaths] = useState<string[]>([]);
  const [currentDecisionIndex, setCurrentDecisionIndex] = useState<number | null>(null);
  const [showChecklistWarning, setShowChecklistWarning] = useState(false);
  const [pendingBranch, setPendingBranch] = useState<{ path: string; decisionIndex: number } | null>(null);
  const [showReasonInput, setShowReasonInput] = useState(false);
  const [incompleteItems, setIncompleteItems] = useState<IncompleteItem[]>([]);
  const [itemReasons, setItemReasons] = useState<Record<string, string>>({});
  const [checklistReasons, setChecklistReasons] = useState<Record<string, Record<number, string>>>({});
  const [incompleteStepIndex, setIncompleteStepIndex] = useState<number | null>(null);
  const [unlockedSteps, setUnlockedSteps] = useState<Set<number>>(new Set([0])); // Step 0 always unlocked

  const getStepIcon = (type: PathwayStep["type"]) => {
    switch (type) {
      case "start":
        return Activity;
      case "assessment":
        return Clock;
      case "decision":
        return AlertCircle;
      case "intervention":
        return AlertTriangle;
      case "monitoring":
        return Activity;
      case "discharge":
        return CheckCircle2;
    }
  };

  const getStepColor = (type: PathwayStep["type"], urgent?: boolean) => {
    if (urgent) return "bg-red-500";
    switch (type) {
      case "start":
        return "bg-teal-500";
      case "assessment":
        return "bg-blue-500";
      case "decision":
        return "bg-orange-500";
      case "intervention":
        return "bg-purple-500";
      case "monitoring":
        return "bg-cyan-500";
      case "discharge":
        return "bg-green-500";
    }
  };

  const getStepBorderColor = (type: PathwayStep["type"], urgent?: boolean) => {
    if (urgent) return "border-red-300";
    switch (type) {
      case "start":
        return "border-teal-300";
      case "assessment":
        return "border-blue-300";
      case "decision":
        return "border-orange-300";
      case "intervention":
        return "border-purple-300";
      case "monitoring":
        return "border-cyan-300";
      case "discharge":
        return "border-green-300";
    }
  };

  const toggleCriteria = (stepIndex: number, criteriaIndex: number) => {
    const key = `${stepIndex}-${criteriaIndex}`;
    setCompletedCriteria(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getCriteriaCompletion = (stepIndex: number, totalCriteria: number) => {
    let completed = 0;
    for (let i = 0; i < totalCriteria; i++) {
      if (completedCriteria[`${stepIndex}-${i}`]) {
        completed++;
      }
    }
    return { completed, total: totalCriteria };
  };

  const getAllPreviousStepsWithCriteria = (currentIndex: number) => {
    const stepsWithCriteria: { index: number; step: PathwayStep }[] = [];
    for (let i = 0; i < currentIndex; i++) {
      const step = steps[i];
      if (step.criteria && step.criteria.length > 0 && shouldShowStep(step, i)) {
        stepsWithCriteria.push({ index: i, step });
      }
    }
    return stepsWithCriteria;
  };

  const areAllCriteriaCompleted = (stepIndex: number, totalCriteria: number) => {
    for (let i = 0; i < totalCriteria; i++) {
      if (!completedCriteria[`${stepIndex}-${i}`]) {
        return false;
      }
    }
    return true;
  };

  const findFirstIncompleteStep = (currentIndex: number) => {
    const previousSteps = getAllPreviousStepsWithCriteria(currentIndex);
    for (const { index, step } of previousSteps) {
      if (!areAllCriteriaCompleted(index, step.criteria!.length)) {
        return index;
      }
    }
    return null;
  };

  const handleBranchClick = (branchPath: string, decisionIndex: number, stepIndex: number) => {
    // Check if all previous checklists are completed
    const incompleteStep = findFirstIncompleteStep(stepIndex);
    
    if (incompleteStep !== null) {
      // Show warning dialog
      setIncompleteStepIndex(incompleteStep);
      setPendingBranch({ path: branchPath, decisionIndex });
      setShowChecklistWarning(true);
    } else {
      // Proceed with branch selection
      proceedWithBranch(branchPath, decisionIndex);
    }
  };

  const proceedWithBranch = (branchPath: string, decisionIndex: number) => {
    setSelectedPaths(prev => {
      const newPaths = [...prev];
      newPaths[decisionIndex] = branchPath;
      return newPaths;
    });
    setCurrentDecisionIndex(null);
  };

  const handleWarningCancel = () => {
    setShowChecklistWarning(false);
    setPendingBranch(null);
    setIncompleteStepIndex(null);
  };

  const handleReasonCancel = () => {
    setShowReasonInput(false);
    setIncompleteItems([]);
    setItemReasons({});
    setPendingBranch(null);
    setIncompleteStepIndex(null);
  };

  const handleWarningConfirm = () => {
    // Collect incomplete items with specific details
    if (incompleteStepIndex !== null) {
      const step = steps[incompleteStepIndex];
      if (step.criteria) {
        const incomplete: IncompleteItem[] = [];
        step.criteria.forEach((criterion, idx) => {
          if (!completedCriteria[`${incompleteStepIndex}-${idx}`]) {
            incomplete.push({
              index: idx,
              text: criterion,
              reason: ""
            });
          }
        });
        setIncompleteItems(incomplete);
        
        // Initialize reasons object
        const initialReasons: Record<string, string> = {};
        incomplete.forEach((item) => {
          initialReasons[`${incompleteStepIndex}-${item.index}`] = "";
        });
        setItemReasons(initialReasons);
      }
    }
    
    setShowChecklistWarning(false);
    setShowReasonInput(true);
  };

  const handleItemReasonChange = (stepIndex: number, itemIndex: number, value: string) => {
    const key = `${stepIndex}-${itemIndex}`;
    setItemReasons(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const allReasonsProvided = () => {
    return Object.values(itemReasons).every(reason => reason.trim().length > 0);
  };

  const handleReasonSubmit = () => {
    if (incompleteStepIndex !== null && allReasonsProvided()) {
      // Save all reasons
      const stepReasons: Record<number, string> = {};
      incompleteItems.forEach((item) => {
        const key = `${incompleteStepIndex}-${item.index}`;
        stepReasons[item.index] = itemReasons[key];
      });
      
      setChecklistReasons(prev => ({
        ...prev,
        [incompleteStepIndex]: stepReasons
      }));
    }
    
    // Proceed with the branch
    if (pendingBranch) {
      proceedWithBranch(pendingBranch.path, pendingBranch.decisionIndex);
    }
    
    // Reset states
    setShowReasonInput(false);
    setIncompleteItems([]);
    setItemReasons({});
    setPendingBranch(null);
    setIncompleteStepIndex(null);
  };

  const resetPathway = () => {
    setSelectedPaths([]);
    setCurrentDecisionIndex(null);
    setCompletedCriteria({});
    setChecklistReasons({});
    setIncompleteItems([]);
    setItemReasons({});
  };

  const shouldShowStep = (step: PathwayStep, index: number) => {
    // Always show start and steps without path
    if (!step.path) return true;
    
    // For steps with paths, check if that path is selected
    return selectedPaths.includes(step.path);
  };

  const getDecisionIndex = (step: PathwayStep, globalIndex: number) => {
    let decisionCount = 0;
    for (let i = 0; i < globalIndex; i++) {
      if (steps[i].type === "decision") {
        decisionCount++;
      }
    }
    return decisionCount;
  };

  const getActiveBranch = (step: PathwayStep, decisionIdx: number): string | null => {
    return selectedPaths[decisionIdx] || null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Checklist Warning Dialog */}
      <AlertDialog open={showChecklistWarning} onOpenChange={setShowChecklistWarning}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-orange-500" />
              Checklist Belum Lengkap
            </AlertDialogTitle>
            <AlertDialogDescription>
              Anda belum menyelesaikan semua checklist pada langkah sebelumnya. 
              Apakah Anda yakin ingin melanjutkan?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleWarningCancel}>
              Kembali
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleWarningConfirm} className="bg-orange-500 hover:bg-orange-600">
              Ya, Lanjutkan
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reason Input Dialog */}
      <AlertDialog open={showReasonInput} onOpenChange={setShowReasonInput}>
        <AlertDialogContent className="max-w-2xl" className="max-w-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Alasan Tidak Melakukan Checklist
            </AlertDialogTitle>
            <AlertDialogDescription>
              Mohon jelaskan mengapa checklist tidak dilengkapi sebelum melanjutkan ke langkah berikutnya.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto pr-2 max-h-[60vh] overflow-y-auto pr-2">
            {incompleteItems.map((item) => (
              <div key={item.index} className="mb-4">
                <Label className="text-sm text-gray-600 font-medium">
                  {item.text}
                </Label>
                <Textarea
                  placeholder="Masukkan alasan di sini..."
                  value={itemReasons[`${incompleteStepIndex}-${item.index}`]}
                  onChange={(e) => handleItemReasonChange(incompleteStepIndex!, item.index, e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            ))}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleReasonCancel}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleReasonSubmit}
              disabled={!allReasonsProvided()}
              className="bg-teal-600 hover:bg-teal-700"
            >
              Simpan & Lanjutkan
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card className="p-8 mb-8 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-gray-900 text-2xl mb-2">{title}</h3>
            <p className="text-gray-600">{description}</p>
          </div>
          {selectedPaths.length > 0 && (
            <Button onClick={resetPathway} variant="outline" className="flex items-center gap-2">
              <RotateCcw className="size-4" />
              Reset Pathway
            </Button>
          )}
        </div>
        
        {/* Show active pathway */}
        {selectedPaths.length > 0 && (
          <div className="mt-4 p-4 bg-white rounded-lg border-2 border-teal-400">
            <p className="text-sm text-gray-600 mb-2">Active Pathway:</p>
            <div className="flex flex-wrap gap-2">
              {selectedPaths.map((path, idx) => (
                <Badge key={idx} className="bg-teal-600 text-white">
                  {path}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-teal-500" />
          <span className="text-sm text-gray-600">Start</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-sm text-gray-600">Assessment</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-500" />
          <span className="text-sm text-gray-600">Decision Point</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-500" />
          <span className="text-sm text-gray-600">Intervention</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-cyan-500" />
          <span className="text-sm text-gray-600">Monitoring</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-sm text-gray-600">Discharge</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-sm text-gray-600">Urgent</span>
        </div>
      </div>

      {/* Flowchart */}
      <div className="space-y-4">
        <AnimatePresence mode="sync">
          {steps.map((step, index) => {
            const Icon = getStepIcon(step.type);
            const isDecision = step.type === "decision";
            const hasBranches = step.branches && step.branches.length > 0;
            const hasCriteria = step.criteria && step.criteria.length > 0;
            const completion = hasCriteria ? getCriteriaCompletion(index, step.criteria!.length) : null;
            const decisionIdx = isDecision ? getDecisionIndex(step, index) : -1;
            const activeBranch = isDecision ? getActiveBranch(step, decisionIdx) : null;
            
            // Determine if this step should be shown
            const show = shouldShowStep(step, index);
            if (!show) return null;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                {/* Main Step Card */}
                <Card
                  className={`p-6 border-2 ${getStepBorderColor(step.type, step.urgent)} ${
                    step.urgent ? "shadow-lg shadow-red-100" : ""
                  } hover:shadow-xl transition-shadow ${
                    isDecision ? "bg-orange-50" : "bg-white"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`${getStepColor(step.type, step.urgent)} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <Icon className="text-white size-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="text-gray-900 text-lg mb-1">{step.title}</h4>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {step.path && (
                              <Badge variant="outline" className="text-xs bg-teal-50 border-teal-300">
                                <ChevronRight className="size-3 mr-1" />
                                {step.path}
                              </Badge>
                            )}
                            {step.time && (
                              <Badge variant="outline" className="text-xs">
                                <Clock className="size-3 mr-1" />
                                {step.time}
                              </Badge>
                            )}
                            {step.urgent && (
                              <Badge variant="destructive" className="text-xs">
                                <AlertTriangle className="size-3 mr-1" />
                                Time-Critical
                              </Badge>
                            )}
                            {completion && (
                              <Badge 
                                variant={completion.completed === completion.total ? "default" : "secondary"}
                                className="text-xs"
                              >
                                <CheckCircle2 className="size-3 mr-1" />
                                {completion.completed}/{completion.total} Completed
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-3">{step.content}</p>

                      {hasCriteria && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm text-gray-700">
                              <strong>Checklist - Click to mark as done:</strong>
                            </p>
                            <div className="text-xs text-gray-500">
                              {completion!.completed} of {completion!.total} complete
                            </div>
                          </div>
                          <div className="space-y-2">
                            {step.criteria!.map((criterion, criteriaIdx) => {
                              const isCompleted = completedCriteria[`${index}-${criteriaIdx}`];
                              return (
                                <div
                                  key={criteriaIdx}
                                  className={`flex items-start gap-3 p-2 rounded transition-colors cursor-pointer ${
                                    isCompleted ? "bg-green-50 border border-green-200" : "hover:bg-gray-100"
                                  }`}
                                  onClick={() => toggleCriteria(index, criteriaIdx)}
                                >
                                  <Checkbox
                                    checked={isCompleted}
                                    onCheckedChange={() => toggleCriteria(index, criteriaIdx)}
                                    className="mt-0.5"
                                  />
                                  <span className={`text-sm flex-1 ${isCompleted ? "text-gray-500 line-through" : "text-gray-700"}`}>
                                    {criterion}
                                  </span>
                                  {isCompleted && (
                                    <CheckCircle2 className="size-4 text-green-600 flex-shrink-0" />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          
                          {/* Show reason if checklist was skipped */}
                          {checklistReasons[index] && Object.keys(checklistReasons[index]).length > 0 && (
                            <div className="mt-3 space-y-2">
                              <p className="text-sm font-medium text-orange-900 flex items-center gap-2">
                                <AlertTriangle className="size-4" />
                                Item Checklist yang Dilewati:
                              </p>
                              {step.criteria!.map((criterion, criteriaIdx) => {
                                const reason = checklistReasons[index]?.[criteriaIdx];
                                if (!reason) return null;
                                
                                return (
                                  <div key={criteriaIdx} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                                    <div className="flex items-start gap-2">
                                      <XCircle className="size-4 text-orange-600 mt-0.5 flex-shrink-0" />
                                      <div className="flex-1">
                                        <p className="text-sm font-medium text-orange-900 mb-1">
                                          {criterion}
                                        </p>
                                        <p className="text-sm text-orange-700">
                                          <span className="font-medium">Alasan:</span> {reason}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>

                {/* Decision Branches - Clickable */}
                {hasBranches && !activeBranch && (
                  <div className="my-6">
                    <div className="flex justify-center mb-4">
                      <ArrowDown className="text-gray-400 size-6" />
                    </div>
                    
                    {/* Warning if checklist incomplete */}
                    {(() => {
                      const incompleteStep = findFirstIncompleteStep(index);
                      return incompleteStep !== null ? (
                        <div className="mb-4 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg max-w-2xl mx-auto">
                          <div className="flex items-start gap-3">
                            <AlertTriangle className="size-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="font-medium text-yellow-900 mb-1">
                                Peringatan: Checklist Belum Lengkap
                              </p>
                              <p className="text-sm text-yellow-700">
                                Ada checklist yang belum diselesaikan pada langkah sebelumnya. 
                                Sistem akan meminta konfirmasi dan alasan jika Anda melanjutkan tanpa menyelesaikan semua checklist.
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : null;
                    })()}
                    
                    <div className="text-center mb-4">
                      <p className="text-sm text-gray-600 font-medium">Select pathway to continue:</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {step.branches!.map((branch, branchIdx) => {
                        const hasIncomplete = findFirstIncompleteStep(index) !== null;
                        return (
                          <motion.div
                            key={branchIdx}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button
                              onClick={() => handleBranchClick(branch.path, decisionIdx, index)}
                              className={`w-full h-auto p-6 flex flex-col items-center gap-3 bg-white border-2 hover:bg-teal-50 text-gray-900 ${
                                hasIncomplete 
                                  ? "border-yellow-400 hover:border-yellow-500" 
                                  : "border-teal-300 hover:border-teal-500"
                              }`}
                              variant="outline"
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  hasIncomplete ? "bg-yellow-500" : "bg-teal-500"
                                }`}>
                                  <ChevronRight className="size-5 text-white" />
                                </div>
                                <span className="text-lg font-semibold">{branch.label}</span>
                              </div>
                              {branch.description && (
                                <p className="text-sm text-gray-600 text-center">
                                  {branch.description}
                                </p>
                              )}
                              <Badge className={hasIncomplete ? "bg-yellow-600 text-white" : "bg-teal-600 text-white"}>
                                {hasIncomplete ? "⚠️ Click to continue (will validate checklist)" : "Click to follow this pathway"}
                              </Badge>
                            </Button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Show selected branch */}
                {hasBranches && activeBranch && (
                  <div className="my-6">
                    <div className="flex justify-center mb-4">
                      <ArrowDown className="text-teal-500 size-6" />
                    </div>
                    <div className="max-w-md mx-auto">
                      <Card className="p-4 bg-teal-50 border-2 border-teal-400">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <CheckCircle2 className="size-6 text-teal-600" />
                            <div>
                              <p className="text-sm text-gray-600">Following pathway:</p>
                              <p className="text-lg font-semibold text-gray-900">{activeBranch}</p>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const newPaths = [...selectedPaths];
                              newPaths[decisionIdx] = "";
                              setSelectedPaths(newPaths);
                            }}
                          >
                            Change
                          </Button>
                        </div>
                      </Card>
                    </div>
                    <div className="flex justify-center mt-4">
                      <ArrowDown className="text-teal-500 size-6" />
                    </div>
                  </div>
                )}

                {/* Arrow to next step (non-decision) */}
                {index < steps.length - 1 && !hasBranches && (
                  <div className="flex justify-center py-2">
                    <ArrowDown className="text-gray-400 size-6" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Completion Message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8 p-6 bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200 rounded-lg text-center"
      >
        <CheckCircle2 className="size-12 text-green-600 mx-auto mb-3" />
        <h4 className="text-gray-900 text-xl mb-2">Pathway Complete</h4>
        <p className="text-gray-600">
          Patient successfully progressed through clinical pathway and ready for discharge or next phase of care
        </p>
      </motion.div>
    </motion.div>
  );
}