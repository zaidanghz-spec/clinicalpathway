import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Clock,
  Pill,
  Activity,
  Stethoscope,
  FileText,
  FlaskConical,
  Heart,
  Utensils
} from 'lucide-react';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

interface PathwayState {
  [key: string]: boolean | null;
}

interface DecisionButtonProps {
  questionKey: string;
  question: string;
  yesLabel?: string;
  noLabel?: string;
  pathwayState: PathwayState;
  onDecision: (key: string, value: boolean) => void;
}

const DecisionButton: React.FC<DecisionButtonProps> = React.memo(({ 
  questionKey, 
  question, 
  yesLabel = "Yes", 
  noLabel = "No",
  pathwayState,
  onDecision
}) => {
  const answer = pathwayState[questionKey];
  
  return (
    <div className="my-4 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
      <p className="font-medium text-slate-900 mb-3">{question}</p>
      <div className="flex gap-3">
        <Button
          onClick={() => onDecision(questionKey, true)}
          variant={answer === true ? "default" : "outline"}
          className={answer === true ? "bg-teal-600 hover:bg-teal-700" : ""}
        >
          <CheckCircle2 className="w-4 h-4 mr-2" />
          {yesLabel}
        </Button>
        <Button
          onClick={() => onDecision(questionKey, false)}
          variant={answer === false ? "destructive" : "outline"}
        >
          <XCircle className="w-4 h-4 mr-2" />
          {noLabel}
        </Button>
      </div>
    </div>
  );
});

DecisionButton.displayName = 'DecisionButton';

export function DigestivePathway() {
  const [selectedCondition, setSelectedCondition] = useState<'gerd' | 'achalasia' | 'nsaid' | null>(null);
  const [pathwayState, setPathwayState] = useState<PathwayState>({});

  const handleDecision = useCallback((key: string, value: boolean) => {
    setPathwayState(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetPathway = useCallback(() => {
    setPathwayState({});
    setSelectedCondition(null);
  }, []);

  if (!selectedCondition) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <Card className="border-2 border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-500 rounded-lg">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl text-orange-900">
                  Digestive System Disorders Clinical Pathway
                </CardTitle>
                <CardDescription className="text-orange-700">
                  Evidence-based pathways for GERD, Achalasia, and NSAID Gastropathy
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-3 gap-4">
              <Button
                onClick={() => setSelectedCondition('gerd')}
                className="h-auto flex-col items-start p-6 bg-gradient-to-br from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              >
                <Utensils className="w-8 h-8 mb-2" />
                <span className="font-bold text-lg">GERD</span>
                <span className="text-xs font-normal opacity-90">Gastroesophageal Reflux Disease</span>
              </Button>
              
              <Button
                onClick={() => setSelectedCondition('achalasia')}
                className="h-auto flex-col items-start p-6 bg-gradient-to-br from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
              >
                <Activity className="w-8 h-8 mb-2" />
                <span className="font-bold text-lg">Achalasia</span>
                <span className="text-xs font-normal opacity-90">Esophageal Motility Disorder</span>
              </Button>
              
              <Button
                onClick={() => setSelectedCondition('nsaid')}
                className="h-auto flex-col items-start p-6 bg-gradient-to-br from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
              >
                <Pill className="w-8 h-8 mb-2" />
                <span className="font-bold text-lg">NSAID Gastropathy</span>
                <span className="text-xs font-normal opacity-90">Drug-Induced Gastric Injury</span>
              </Button>
            </div>

            <Alert className="mt-6 border-orange-300 bg-orange-50">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-900">
                <strong>Evidence Base:</strong> Pathways based on PERHOMPEDIN Guidelines, 
                ACG Guidelines 2022, and Indonesian clinical practice patterns
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    );
  }

  // GERD PATHWAY
  if (selectedCondition === 'gerd') {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <Button onClick={resetPathway} variant="outline" className="mb-4">
          ← Back to Selection
        </Button>

        <Card className="border-2 border-orange-500 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Utensils className="w-6 h-6" />
              GERD (Gastroesophageal Reflux Disease) Clinical Pathway
            </CardTitle>
            <CardDescription className="text-orange-100">
              Based on PERHOMPEDIN & ACG 2022 Guidelines
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            
            {/* Initial Assessment */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-orange-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Step 1: Initial Clinical Assessment
              </h3>
              
              <Alert className="border-red-300 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-900">
                  <strong>Alarm Symptoms (Immediate Endoscopy):</strong>
                  <ul className="list-disc ml-6 mt-2">
                    <li>Dysphagia (difficulty swallowing)</li>
                    <li>Odynophagia (painful swallowing)</li>
                    <li>GI bleeding (hematemesis, melena)</li>
                    <li>Unexplained weight loss (&gt;5% in 3 months)</li>
                    <li>Anemia (iron deficiency)</li>
                    <li>Persistent vomiting</li>
                    <li>Age &gt;45-50 years with new onset symptoms</li>
                    <li>Family history of upper GI malignancy</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <DecisionButton
                questionKey="gerd_alarm"
                question="Are any ALARM SYMPTOMS present?"
                pathwayState={pathwayState}
                onDecision={handleDecision}
              />

              {pathwayState.gerd_alarm === true && (
                <Alert className="border-red-500 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-900">
                    <strong>URGENT ACTION REQUIRED:</strong>
                    <div className="mt-2 space-y-2">
                      <p className="font-semibold">⚠️ Refer for URGENT Upper Endoscopy (EGD) within 2-4 weeks</p>
                      <p>• Start PPI while awaiting endoscopy</p>
                      <p>• Complete blood count, iron studies</p>
                      <p>• Consider CT scan if suspicious for malignancy</p>
                      <p>• NPO if active bleeding</p>
                    </div>
                  </AlertDescription>
                </Alert>
              )}

              {pathwayState.gerd_alarm === false && (
                <>
                  <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg">
                    <h4 className="font-bold text-green-900 mb-2">✓ No Alarm Symptoms - Proceed with Clinical Diagnosis</h4>
                    <p className="text-green-800 text-sm">Typical GERD symptoms without alarm features can be treated empirically</p>
                  </div>

                  <Separator className="my-6" />

                  <h3 className="text-lg font-bold text-orange-900 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Step 2: Symptom Assessment
                  </h3>

                  <Card className="bg-slate-50 border-slate-300">
                    <CardHeader>
                      <CardTitle className="text-base">Typical GERD Symptoms</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p>• <strong>Heartburn:</strong> Burning sensation behind sternum, worse after meals/lying down</p>
                      <p>• <strong>Regurgitation:</strong> Sour/bitter taste, effortless return of gastric contents</p>
                      <p>• <strong>Epigastric pain:</strong> May mimic dyspepsia</p>
                      <p>• <strong>Atypical symptoms:</strong> Chronic cough, hoarseness, asthma, dental erosion</p>
                    </CardContent>
                  </Card>

                  <DecisionButton
                    questionKey="gerd_typical"
                    question="Are typical GERD symptoms (heartburn ± regurgitation) present ≥2x per week?"
                    pathwayState={pathwayState}
                    onDecision={handleDecision}
                  />

                  {pathwayState.gerd_typical === true && (
                    <>
                      <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
                        <h4 className="font-bold text-blue-900 mb-2">Diagnosis: Symptomatic GERD</h4>
                        <p className="text-blue-800 text-sm">Proceed with empirical PPI trial (PERHOMPEDIN recommendation)</p>
                      </div>

                      <Separator className="my-6" />

                      <h3 className="text-lg font-bold text-orange-900 flex items-center gap-2">
                        <Pill className="w-5 h-5" />
                        Step 3: Initial Treatment - PPI Trial (8 weeks)
                      </h3>

                      <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-300">
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Pill className="w-4 h-4" />
                            First-Line PPI Therapy (PERHOMPEDIN 2023)
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="font-semibold text-orange-900">Standard Dose PPI (Choose ONE):</div>
                          <div className="space-y-2 text-sm">
                            <p>• <strong>Omeprazole 20 mg</strong> once daily (30 min before breakfast)</p>
                            <p>• <strong>Lansoprazole 30 mg</strong> once daily (before breakfast)</p>
                            <p>• <strong>Pantoprazole 40 mg</strong> once daily (before breakfast)</p>
                            <p>• <strong>Rabeprazole 20 mg</strong> once daily (before breakfast)</p>
                            <p>• <strong>Esomeprazole 40 mg</strong> once daily (before breakfast)</p>
                          </div>
                          <Alert className="border-amber-400 bg-amber-50">
                            <Clock className="h-4 w-4 text-amber-600" />
                            <AlertDescription className="text-amber-900 text-sm">
                              <strong>Duration:</strong> 8 weeks initial trial. If symptom relief, continue for 8-12 weeks total
                            </AlertDescription>
                          </Alert>
                        </CardContent>
                      </Card>

                      <Card className="bg-blue-50 border-blue-300 mt-4">
                        <CardHeader>
                          <CardTitle className="text-base">Lifestyle Modifications (Essential)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p>• Elevate head of bed 15-20 cm (use blocks, not pillows)</p>
                          <p>• Avoid meals 2-3 hours before bedtime</p>
                          <p>• Weight loss if BMI &gt;25 (strongest evidence)</p>
                          <p>• Avoid trigger foods: fatty foods, chocolate, coffee, alcohol, citrus, tomato, mint</p>
                          <p>• Stop smoking (significantly worsens GERD)</p>
                          <p>• Avoid tight clothing around waist</p>
                          <p>• Small frequent meals instead of large meals</p>
                        </CardContent>
                      </Card>

                      <DecisionButton
                        questionKey="gerd_ppi_response"
                        question="After 8 weeks PPI: Are symptoms controlled (≥50% improvement)?"
                        pathwayState={pathwayState}
                        onDecision={handleDecision}
                      />

                      {pathwayState.gerd_ppi_response === true && (
                        <div className="space-y-4">
                          <Alert className="border-green-500 bg-green-50">
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                            <AlertDescription className="text-green-900">
                              <strong>Good Response to PPI Therapy</strong>
                              <div className="mt-2 space-y-2 text-sm">
                                <p>✓ Continue PPI for total 8-12 weeks</p>
                                <p>✓ Then attempt step-down therapy:</p>
                                <div className="ml-4">
                                  <p>• Option 1: Reduce to lowest effective dose</p>
                                  <p>• Option 2: On-demand therapy (take when symptoms occur)</p>
                                  <p>• Option 3: H2RA at bedtime (ranitidine 150mg, famotidine 20mg)</p>
                                </div>
                                <p>✓ Maintain lifestyle modifications</p>
                                <p>✓ Follow-up in 3 months to assess step-down success</p>
                              </div>
                            </AlertDescription>
                          </Alert>

                          <Card className="bg-slate-50 border-slate-300">
                            <CardHeader>
                              <CardTitle className="text-base">Long-Term Management Strategy</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                              <p><strong>Intermittent GERD:</strong> On-demand PPI or H2RA</p>
                              <p><strong>Frequent symptoms:</strong> Continuous low-dose PPI</p>
                              <p><strong>Severe erosive esophagitis:</strong> Long-term PPI maintenance</p>
                              <p><strong>Monitoring:</strong> Annual review, consider endoscopy if symptoms change</p>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {pathwayState.gerd_ppi_response === false && (
                        <div className="space-y-4">
                          <Alert className="border-orange-500 bg-orange-50">
                            <AlertTriangle className="h-4 w-4 text-orange-600" />
                            <AlertDescription className="text-orange-900">
                              <strong>Inadequate Response to Standard PPI</strong>
                              <p className="mt-2">Proceed to Step 4: Refractory GERD Evaluation</p>
                            </AlertDescription>
                          </Alert>

                          <h3 className="text-lg font-bold text-orange-900 flex items-center gap-2 mt-6">
                            <FlaskConical className="w-5 h-5" />
                            Step 4: Refractory GERD Management
                          </h3>

                          <DecisionButton
                            questionKey="gerd_compliance"
                            question="Is patient compliant with PPI timing (30 min before meals) and lifestyle modifications?"
                            pathwayState={pathwayState}
                            onDecision={handleDecision}
                          />

                          {pathwayState.gerd_compliance === false && (
                            <Alert className="border-yellow-500 bg-yellow-50">
                              <AlertCircle className="h-4 w-4 text-yellow-600" />
                              <AlertDescription className="text-yellow-900">
                                <strong>Poor Compliance Identified</strong>
                                <div className="mt-2 space-y-2 text-sm">
                                  <p>• Re-educate on proper PPI timing (crucial for efficacy)</p>
                                  <p>• Review and reinforce lifestyle modifications</p>
                                  <p>• Retry 8-week PPI course with documented compliance</p>
                                  <p>• Consider switching PPI if absorption issues suspected</p>
                                </div>
                              </AlertDescription>
                            </Alert>
                          )}

                          {pathwayState.gerd_compliance === true && (
                            <div className="space-y-4">
                              <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-300">
                                <CardHeader>
                                  <CardTitle className="text-base">Step-Up Therapy Options</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <div>
                                    <p className="font-semibold text-red-900">Option 1: Double-Dose PPI (12 weeks)</p>
                                    <p className="ml-4">• Omeprazole 40 mg daily OR 20 mg twice daily</p>
                                    <p className="ml-4">• Esomeprazole 40 mg twice daily</p>
                                    <p className="ml-4">• Lansoprazole 30 mg twice daily</p>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-red-900">Option 2: Add H2RA at Bedtime</p>
                                    <p className="ml-4">• Continue standard PPI in morning</p>
                                    <p className="ml-4">• Add Famotidine 20-40 mg at bedtime</p>
                                    <p className="ml-4">• Note: Tachyphylaxis may develop in 2-4 weeks</p>
                                  </div>
                                  <div>
                                    <p className="font-semibold text-red-900">Option 3: Add Prokinetic (for regurgitation)</p>
                                    <p className="ml-4">• Domperidone 10 mg 3x daily before meals</p>
                                    <p className="ml-4">• Metoclopramide 10 mg 3x daily (short-term, watch for EPS)</p>
                                  </div>
                                </CardContent>
                              </Card>

                              <Alert className="border-purple-400 bg-purple-50">
                                <Stethoscope className="h-4 w-4 text-purple-600" />
                                <AlertDescription className="text-purple-900">
                                  <strong>Indications for Upper Endoscopy (EGD) in Refractory GERD:</strong>
                                  <ul className="list-disc ml-6 mt-2 text-sm">
                                    <li>Persistent symptoms despite 8 weeks standard PPI OR 4 weeks double-dose PPI</li>
                                    <li>Need to confirm diagnosis and assess for complications</li>
                                    <li>Rule out Barrett's esophagus (Indonesia: prevalence 5-10% in chronic GERD)</li>
                                    <li>Assess for erosive esophagitis severity (LA Classification)</li>
                                    <li>Rule out alternative diagnoses (eosinophilic esophagitis, malignancy)</li>
                                  </ul>
                                </AlertDescription>
                              </Alert>

                              <DecisionButton
                                questionKey="gerd_endoscopy_done"
                                question="Has upper endoscopy been performed?"
                                pathwayState={pathwayState}
                                onDecision={handleDecision}
                              />

                              {pathwayState.gerd_endoscopy_done === true && (
                                <div className="space-y-4">
                                  <DecisionButton
                                    questionKey="gerd_erosive"
                                    question="Endoscopy Result: Erosive esophagitis present (LA Grade A-D)?"
                                    pathwayState={pathwayState}
                                    onDecision={handleDecision}
                                  />

                                  {pathwayState.gerd_erosive === true && (
                                    <Card className="bg-red-50 border-red-400">
                                      <CardHeader>
                                        <CardTitle className="text-base text-red-900">Erosive Esophagitis Management</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-3 text-sm">
                                        <div>
                                          <p className="font-semibold">LA Grade A-B (Mild):</p>
                                          <p className="ml-4">• Continue standard PPI for 8 weeks</p>
                                          <p className="ml-4">• Repeat endoscopy if symptoms persist</p>
                                        </div>
                                        <div>
                                          <p className="font-semibold">LA Grade C-D (Severe):</p>
                                          <p className="ml-4">• Double-dose PPI for 12 weeks</p>
                                          <p className="ml-4">• Lifelong PPI maintenance therapy</p>
                                          <p className="ml-4">• Repeat endoscopy at 8-12 weeks to confirm healing</p>
                                          <p className="ml-4">• Screen for Barrett's esophagus</p>
                                        </div>
                                        <Alert className="border-red-500 bg-red-100">
                                          <AlertCircle className="h-4 w-4 text-red-700" />
                                          <AlertDescription className="text-red-900">
                                            <strong>Barrett's Esophagus Detected?</strong>
                                            <p className="mt-1">→ Refer to Gastroenterology for surveillance protocol</p>
                                            <p>→ High-grade dysplasia: Consider endoscopic therapy/surgery</p>
                                          </AlertDescription>
                                        </Alert>
                                      </CardContent>
                                    </Card>
                                  )}

                                  {pathwayState.gerd_erosive === false && (
                                    <Card className="bg-blue-50 border-blue-400">
                                      <CardHeader>
                                        <CardTitle className="text-base text-blue-900">Non-Erosive Reflux Disease (NERD)</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-3 text-sm">
                                        <p>Endoscopy normal but symptoms persist - Consider:</p>
                                        <div className="space-y-2">
                                          <p><strong>1. pH Monitoring/Impedance Study</strong></p>
                                          <p className="ml-4">• Confirm pathological acid exposure</p>
                                          <p className="ml-4">• Differentiate acid vs non-acid reflux</p>
                                          
                                          <p><strong>2. Esophageal Manometry</strong></p>
                                          <p className="ml-4">• Rule out achalasia or other motility disorders</p>
                                          <p className="ml-4">• Assess LES function</p>
                                          
                                          <p><strong>3. Alternative Diagnoses to Consider:</strong></p>
                                          <p className="ml-4">• Functional heartburn</p>
                                          <p className="ml-4">• Eosinophilic esophagitis</p>
                                          <p className="ml-4">• Rumination syndrome</p>
                                          <p className="ml-4">• Psychological factors (anxiety, depression)</p>
                                        </div>
                                        <Alert className="border-blue-500 bg-blue-100 mt-3">
                                          <AlertCircle className="h-4 w-4 text-blue-700" />
                                          <AlertDescription className="text-blue-900">
                                            <strong>Refer to Gastroenterology</strong> for advanced testing and management
                                          </AlertDescription>
                                        </Alert>
                                      </CardContent>
                                    </Card>
                                  )}
                                </div>
                              )}

                              {pathwayState.gerd_endoscopy_done === false && (
                                <Alert className="border-orange-500 bg-orange-50">
                                  <AlertCircle className="h-4 w-4 text-orange-600" />
                                  <AlertDescription className="text-orange-900">
                                    <strong>Recommendation:</strong> Perform upper endoscopy before further escalation of therapy
                                  </AlertDescription>
                                </Alert>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {pathwayState.gerd_typical === false && (
                    <div className="space-y-4">
                      <Alert className="border-amber-400 bg-amber-50">
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <AlertDescription className="text-amber-900">
                          <strong>Atypical or Extra-Esophageal Symptoms</strong>
                          <p className="mt-2">Consider other diagnoses or refer for specialist evaluation</p>
                        </AlertDescription>
                      </Alert>

                      <Card className="bg-amber-50 border-amber-300">
                        <CardHeader>
                          <CardTitle className="text-base">Extra-Esophageal GERD Manifestations</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p>• <strong>Chronic cough:</strong> Rule out asthma, post-nasal drip first</p>
                          <p>• <strong>Laryngitis/Hoarseness:</strong> ENT evaluation, trial of PPI</p>
                          <p>• <strong>Asthma:</strong> Difficult to prove causation, consider PPI trial</p>
                          <p>• <strong>Dental erosions:</strong> Dental evaluation + PPI therapy</p>
                          <p>• <strong>Chest pain:</strong> MUST rule out cardiac causes first</p>
                          <Alert className="border-red-500 bg-red-100 mt-3">
                            <Heart className="h-4 w-4 text-red-700" />
                            <AlertDescription className="text-red-900">
                              <strong>CRITICAL:</strong> Always exclude cardiac disease before attributing chest pain to GERD
                            </AlertDescription>
                          </Alert>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </>
              )}
            </div>

            <Separator className="my-8" />

            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-300">
              <CardHeader>
                <CardTitle className="text-base">Key Points - GERD Management (PERHOMPEDIN)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>✓ Alarm symptoms → Urgent endoscopy (2-4 weeks)</p>
                <p>✓ Typical symptoms → 8-week PPI trial before endoscopy</p>
                <p>✓ PPI timing critical: 30 min before breakfast</p>
                <p>✓ Lifestyle modifications essential (especially weight loss)</p>
                <p>✓ PPI failure → Check compliance, double dose, then endoscopy</p>
                <p>✓ Erosive esophagitis (LA C-D) → Long-term PPI maintenance</p>
                <p>✓ Barrett's esophagus → Gastroenterology referral for surveillance</p>
                <p>✓ Refractory GERD → Consider pH monitoring, manometry, or surgery</p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ACHALASIA PATHWAY
  if (selectedCondition === 'achalasia') {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <Button onClick={resetPathway} variant="outline" className="mb-4">
          ← Back to Selection
        </Button>

        <Card className="border-2 border-amber-500 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-500 to-orange-500 text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Activity className="w-6 h-6" />
              Achalasia Clinical Pathway
            </CardTitle>
            <CardDescription className="text-amber-100">
              Based on PERHOMPEDIN & IFFGD Guidelines for Esophageal Motility Disorders
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Step 1: Clinical Presentation
              </h3>

              <Card className="bg-amber-50 border-amber-300">
                <CardHeader>
                  <CardTitle className="text-base">Classic Triad of Achalasia</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>1. <strong>Dysphagia:</strong> Progressive, to both solids AND liquids (key feature)</p>
                  <p>2. <strong>Regurgitation:</strong> Undigested food, especially at night (aspiration risk)</p>
                  <p>3. <strong>Chest Pain:</strong> Retrosternal, may mimic cardiac pain</p>
                  <p className="mt-3 text-amber-900"><strong>Additional features:</strong></p>
                  <p>• Weight loss (can be significant)</p>
                  <p>• Heartburn (paradoxical - due to fermentation, not acid reflux)</p>
                  <p>• Nocturnal cough (aspiration)</p>
                  <p>• Symptoms worsen with stress/rapid eating</p>
                </CardContent>
              </Card>

              <DecisionButton
                questionKey="achalasia_dysphagia"
                question="Is dysphagia present for BOTH solids AND liquids?"
                pathwayState={pathwayState}
                onDecision={handleDecision}
              />

              {pathwayState.achalasia_dysphagia === false && (
                <Alert className="border-yellow-500 bg-yellow-50">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-900">
                    <strong>Dysphagia to solids only</strong> suggests mechanical obstruction (stricture, tumor) rather than motility disorder
                    <p className="mt-2">→ Proceed with upper endoscopy to rule out structural lesions</p>
                  </AlertDescription>
                </Alert>
              )}

              {pathwayState.achalasia_dysphagia === true && (
                <>
                  <div className="p-4 bg-amber-50 border-2 border-amber-400 rounded-lg">
                    <h4 className="font-bold text-amber-900 mb-2">Dysphagia to Solids AND Liquids</h4>
                    <p className="text-amber-800 text-sm">This pattern is highly suggestive of esophageal motility disorder - proceed with diagnostic workup</p>
                  </div>

                  <Alert className="border-red-400 bg-red-50 mt-4">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-900">
                      <strong>RED FLAGS requiring urgent evaluation:</strong>
                      <ul className="list-disc ml-6 mt-2 text-sm">
                        <li>Rapid progressive dysphagia (&lt;3 months)</li>
                        <li>Weight loss &gt;10% body weight</li>
                        <li>Age &gt;50 with new onset dysphagia</li>
                        <li>Hematemesis or melena</li>
                        <li>→ May indicate pseudoachalasia (malignancy mimicking achalasia)</li>
                      </ul>
                    </AlertDescription>
                  </Alert>

                  <DecisionButton
                    questionKey="achalasia_red_flags"
                    question="Are any RED FLAGS present?"
                    pathwayState={pathwayState}
                    onDecision={handleDecision}
                  />

                  {pathwayState.achalasia_red_flags === true && (
                    <Alert className="border-red-600 bg-red-50">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-900">
                        <strong>URGENT WORKUP REQUIRED:</strong>
                        <div className="mt-2 space-y-2 text-sm">
                          <p>1. <strong>Immediate upper endoscopy</strong> - rule out malignancy at GE junction</p>
                          <p>2. <strong>CT chest/abdomen</strong> - assess for masses, lymphadenopathy</p>
                          <p>3. <strong>Endoscopic ultrasound (EUS)</strong> if mass suspected</p>
                          <p>4. Consider <strong>pseudoachalasia</strong> (tumor at GE junction or metastatic disease)</p>
                          <p className="font-semibold text-red-700">→ Refer to Gastroenterology/Oncology URGENTLY</p>
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}

                  {pathwayState.achalasia_red_flags === false && (
                    <>
                      <Separator className="my-6" />

                      <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                        <FlaskConical className="w-5 h-5" />
                        Step 2: Diagnostic Workup
                      </h3>

                      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-300">
                        <CardHeader>
                          <CardTitle className="text-base">Diagnostic Algorithm</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <p className="font-semibold text-blue-900">1. Upper Endoscopy (EGD) - FIRST TEST</p>
                            <p className="text-sm ml-4 mt-1">Purpose: Rule out mechanical obstruction, stricture, malignancy</p>
                            <p className="text-sm ml-4">Classic findings in achalasia:</p>
                            <p className="text-sm ml-6">• Dilated esophagus with retained food/fluid</p>
                            <p className="text-sm ml-6">• Tight but traversable GE junction</p>
                            <p className="text-sm ml-6">• Absence of structural lesions</p>
                          </div>
                          
                          <div>
                            <p className="font-semibold text-blue-900">2. Barium Esophagram - HIGHLY RECOMMENDED</p>
                            <p className="text-sm ml-4 mt-1">Classic "bird's beak" appearance at GE junction</p>
                            <p className="text-sm ml-4">Dilated esophagus with poor emptying</p>
                            <p className="text-sm ml-4">Helps assess esophageal diameter and tortuosity (sigmoid esophagus)</p>
                          </div>

                          <div className="p-3 bg-green-50 border-2 border-green-400 rounded">
                            <p className="font-semibold text-green-900">3. High-Resolution Manometry (HRM) - GOLD STANDARD</p>
                            <p className="text-sm ml-4 mt-1"><strong>REQUIRED for definitive diagnosis</strong></p>
                            <p className="text-sm ml-4">Chicago Classification v4.0 criteria:</p>
                            <p className="text-sm ml-6">• Impaired LES relaxation (IRP &gt;15 mmHg)</p>
                            <p className="text-sm ml-6">• Absent peristalsis</p>
                            <p className="text-sm ml-4 mt-2">Subtypes based on pressurization pattern:</p>
                            <p className="text-sm ml-6">• Type I: No pressurization</p>
                            <p className="text-sm ml-6">• Type II: Pan-esophageal pressurization (best prognosis)</p>
                            <p className="text-sm ml-6">• Type III: Spastic contractions (worst prognosis)</p>
                          </div>
                        </CardContent>
                      </Card>

                      <DecisionButton
                        questionKey="achalasia_manometry"
                        question="Has high-resolution manometry confirmed achalasia diagnosis?"
                        pathwayState={pathwayState}
                        onDecision={handleDecision}
                      />

                      {pathwayState.achalasia_manometry === false && (
                        <Alert className="border-orange-500 bg-orange-50">
                          <AlertCircle className="h-4 w-4 text-orange-600" />
                          <AlertDescription className="text-orange-900">
                            <strong>Manometry NOT yet done:</strong>
                            <p className="mt-2">→ Refer to center with high-resolution manometry capability</p>
                            <p>→ ESSENTIAL for diagnosis confirmation and treatment planning</p>
                            <p>→ Do NOT proceed with definitive treatment without manometry</p>
                          </AlertDescription>
                        </Alert>
                      )}

                      {pathwayState.achalasia_manometry === true && (
                        <>
                          <div className="p-4 bg-green-50 border-2 border-green-500 rounded-lg">
                            <h4 className="font-bold text-green-900 mb-2">✓ Achalasia Confirmed by Manometry</h4>
                            <p className="text-green-800 text-sm">Proceed with treatment planning based on subtype and patient factors</p>
                          </div>

                          <Separator className="my-6" />

                          <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                            <Pill className="w-5 h-5" />
                            Step 3: Treatment Selection
                          </h3>

                          <Alert className="border-purple-400 bg-purple-50">
                            <AlertCircle className="h-4 w-4 text-purple-600" />
                            <AlertDescription className="text-purple-900">
                              <strong>Important:</strong> Achalasia is NOT cured by any treatment - goal is symptom relief by reducing LES pressure
                            </AlertDescription>
                          </Alert>

                          <DecisionButton
                            questionKey="achalasia_good_candidate"
                            question="Is patient a good surgical candidate? (Age <60-65, no major comorbidities, willing for invasive procedure)"
                            pathwayState={pathwayState}
                            onDecision={handleDecision}
                          />

                          {pathwayState.achalasia_good_candidate === true && (
                            <div className="space-y-4">
                              <Card className="bg-gradient-to-br from-green-50 to-teal-50 border-green-400">
                                <CardHeader>
                                  <CardTitle className="text-base text-green-900">
                                    Preferred Treatment: Laparoscopic Heller Myotomy (LHM) + Partial Fundoplication
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <div className="p-3 bg-green-100 border-l-4 border-green-600 rounded">
                                    <p className="font-semibold text-green-900">✓ BEST Long-term Outcomes</p>
                                    <p className="mt-1">• Success rate: 85-95% at 10 years</p>
                                    <p>• Durable symptom relief</p>
                                    <p>• Lower re-intervention rate vs other treatments</p>
                                  </div>
                                  
                                  <div>
                                    <p className="font-semibold">Procedure Details:</p>
                                    <p className="ml-4">• Laparoscopic myotomy of LES (extends 6cm proximal, 3cm distal)</p>
                                    <p className="ml-4">• Partial fundoplication (Dor or Toupet) to prevent GERD</p>
                                    <p className="ml-4">• Hospital stay: 1-2 days</p>
                                    <p className="ml-4">• Return to normal diet: 2-4 weeks</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-amber-900">Complications (~5-10%):</p>
                                    <p className="ml-4">• GERD (10-30% - managed with PPI)</p>
                                    <p className="ml-4">• Mucosal perforation (intraoperative, repaired immediately)</p>
                                    <p className="ml-4">• Dysphagia (incomplete myotomy or too tight fundoplication)</p>
                                  </div>

                                  <Alert className="border-green-600 bg-green-100 mt-3">
                                    <CheckCircle2 className="h-4 w-4 text-green-700" />
                                    <AlertDescription className="text-green-900">
                                      <strong>Recommendation:</strong> Refer to experienced thoracic/GI surgeon for LHM evaluation
                                    </AlertDescription>
                                  </Alert>
                                </CardContent>
                              </Card>

                              <Card className="bg-blue-50 border-blue-300">
                                <CardHeader>
                                  <CardTitle className="text-base text-blue-900">
                                    Alternative: Peroral Endoscopic Myotomy (POEM)
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <p className="font-semibold">Newer Endoscopic Technique (Limited availability in Indonesia)</p>
                                  <div className="space-y-2">
                                    <p><strong>Advantages:</strong></p>
                                    <p className="ml-4">• No external incisions</p>
                                    <p className="ml-4">• Shorter hospital stay</p>
                                    <p className="ml-4">• Good short-term outcomes (similar to LHM at 2-5 years)</p>
                                    <p className="ml-4">• Especially good for Type III achalasia (spastic)</p>
                                    
                                    <p><strong>Disadvantages:</strong></p>
                                    <p className="ml-4">• Higher GERD rate (30-50% - requires PPI)</p>
                                    <p className="ml-4">• Limited long-term data (&gt;10 years)</p>
                                    <p className="ml-4">• Requires specialized expertise (not widely available)</p>
                                    <p className="ml-4">• No fundoplication performed</p>
                                  </div>
                                  <Alert className="border-blue-500 bg-blue-100">
                                    <AlertCircle className="h-4 w-4 text-blue-700" />
                                    <AlertDescription className="text-blue-900">
                                      Available at select centers: RSCM Jakarta, RS Hasan Sadikin Bandung (check availability)
                                    </AlertDescription>
                                  </Alert>
                                </CardContent>
                              </Card>
                            </div>
                          )}

                          {pathwayState.achalasia_good_candidate === false && (
                            <div className="space-y-4">
                              <Alert className="border-amber-500 bg-amber-50">
                                <AlertCircle className="h-4 w-4 text-amber-600" />
                                <AlertDescription className="text-amber-900">
                                  <strong>Poor Surgical Candidate:</strong> Consider less invasive options
                                </AlertDescription>
                              </Alert>

                              <Card className="bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-400">
                                <CardHeader>
                                  <CardTitle className="text-base text-amber-900">
                                    Pneumatic Dilation (PD) - Non-Surgical Option
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <div className="p-3 bg-yellow-100 border-l-4 border-yellow-600 rounded">
                                    <p className="font-semibold text-yellow-900">Graded Balloon Dilation Protocol</p>
                                    <p className="mt-1">• Start with 30mm balloon</p>
                                    <p>• Progress to 35mm, then 40mm if needed (at intervals)</p>
                                    <p>• Performed under fluoroscopy + sedation</p>
                                  </div>
                                  
                                  <div>
                                    <p className="font-semibold">Efficacy:</p>
                                    <p className="ml-4">• Success rate: 70-90% initially</p>
                                    <p className="ml-4">• 50% success at 5 years (many need repeat dilations)</p>
                                    <p className="ml-4">• Better outcomes: older patients, Type II achalasia</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-red-900">Complications:</p>
                                    <p className="ml-4">• <strong>Perforation: 2-5%</strong> (SERIOUS - may need surgery)</p>
                                    <p className="ml-4">• GERD: 15-30%</p>
                                    <p className="ml-4">• Chest pain (common, self-limited)</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold">Post-Procedure:</p>
                                    <p className="ml-4">• Monitor for perforation (chest pain, fever, subcutaneous emphysema)</p>
                                    <p className="ml-4">• CXR 4-6 hours post-procedure</p>
                                    <p className="ml-4">• Liquid diet → advance slowly over 1-2 weeks</p>
                                    <p className="ml-4">• Repeat dilation may be needed (30-50% within 5 years)</p>
                                  </div>

                                  <Alert className="border-amber-600 bg-amber-100 mt-3">
                                    <AlertCircle className="h-4 w-4 text-amber-700" />
                                    <AlertDescription className="text-amber-900">
                                      <strong>Best for:</strong> Elderly, high surgical risk, patient preference, or as bridge to surgery
                                    </AlertDescription>
                                  </Alert>
                                </CardContent>
                              </Card>

                              <Card className="bg-orange-50 border-orange-400">
                                <CardHeader>
                                  <CardTitle className="text-base text-orange-900">
                                    Botulinum Toxin Injection - Temporary Relief Only
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <div>
                                    <p className="font-semibold">Procedure:</p>
                                    <p className="ml-4">• Endoscopic injection of BoNT (100 units) into LES</p>
                                    <p className="ml-4">• 4 quadrants around GE junction</p>
                                    <p className="ml-4">• Outpatient procedure</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold">Efficacy:</p>
                                    <p className="ml-4">• Success: 60-80% initially</p>
                                    <p className="ml-4">• <strong>Duration: Only 6-12 months</strong></p>
                                    <p className="ml-4">• Decreasing efficacy with repeated injections</p>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-orange-900">Limitations:</p>
                                    <p className="ml-4">• Temporary relief - NOT a definitive treatment</p>
                                    <p className="ml-4">• May cause fibrosis, making subsequent myotomy harder</p>
                                    <p className="ml-4">• Expensive if repeated frequently</p>
                                  </div>

                                  <Alert className="border-orange-600 bg-orange-100 mt-3">
                                    <AlertCircle className="h-4 w-4 text-orange-700" />
                                    <AlertDescription className="text-orange-900">
                                      <strong>Indications:</strong> Very elderly, severe comorbidities, palliative care, awaiting definitive treatment
                                    </AlertDescription>
                                  </Alert>
                                </CardContent>
                              </Card>

                              <Card className="bg-red-50 border-red-400">
                                <CardHeader>
                                  <CardTitle className="text-base text-red-900">
                                    Medical Therapy - NOT Recommended as Primary Treatment
                                  </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3 text-sm">
                                  <p className="font-semibold">Options (Limited efficacy):</p>
                                  <div className="space-y-2 ml-4">
                                    <p>• <strong>Calcium Channel Blockers:</strong> Nifedipine 10-30 mg before meals</p>
                                    <p>• <strong>Nitrates:</strong> Isosorbide dinitrate 5-10 mg before meals</p>
                                  </div>
                                  
                                  <div className="p-3 bg-red-100 border-l-4 border-red-600 rounded mt-3">
                                    <p className="font-semibold text-red-900">⚠️ Minimal Benefit</p>
                                    <p className="mt-1">• Success rate: &lt;20%</p>
                                    <p>• Significant side effects (hypotension, headache, edema)</p>
                                    <p>• <strong>Only for patients who refuse/cannot tolerate any procedure</strong></p>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          )}

                          <Separator className="my-6" />

                          <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                            <Activity className="w-5 h-5" />
                            Step 4: Post-Treatment Follow-Up
                          </h3>

                          <Card className="bg-slate-50 border-slate-300">
                            <CardHeader>
                              <CardTitle className="text-base">Long-Term Management</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <div>
                                <p className="font-semibold">Post-LHM or POEM:</p>
                                <p className="ml-4">• PPI therapy (especially post-POEM) for GERD prevention</p>
                                <p className="ml-4">• Slow eating, chew thoroughly, avoid late meals</p>
                                <p className="ml-4">• Barium swallow at 6-12 months to assess emptying</p>
                                <p className="ml-4">• Endoscopy if new dysphagia develops</p>
                              </div>

                              <div>
                                <p className="font-semibold">Post-Pneumatic Dilation:</p>
                                <p className="ml-4">• Repeat dilation if symptoms recur (common)</p>
                                <p className="ml-4">• Consider surgery if multiple dilations needed</p>
                              </div>

                              <div className="p-3 bg-red-50 border-2 border-red-400 rounded mt-3">
                                <p className="font-semibold text-red-900">⚠️ Cancer Risk</p>
                                <p className="mt-1 text-sm">• Long-standing achalasia: 14-33x increased risk of esophageal squamous cell carcinoma</p>
                                <p className="text-sm">• Risk increases with duration and severity (megaesophagus)</p>
                                <p className="text-sm">• Surveillance endoscopy every 3 years after 10-15 years of disease</p>
                              </div>
                            </CardContent>
                          </Card>
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </div>

            <Separator className="my-8" />

            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-300">
              <CardHeader>
                <CardTitle className="text-base">Key Points - Achalasia Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>✓ Dysphagia to BOTH solids AND liquids = motility disorder</p>
                <p>✓ High-resolution manometry = GOLD STANDARD for diagnosis</p>
                <p>✓ EGD first to rule out pseudoachalasia (malignancy)</p>
                <p>✓ Laparoscopic Heller myotomy = BEST long-term outcomes for surgical candidates</p>
                <p>✓ POEM = Good alternative, higher GERD rate, limited availability</p>
                <p>✓ Pneumatic dilation = Good for non-surgical candidates (2-5% perforation risk)</p>
                <p>✓ Botulinum toxin = Temporary only (6-12 months), for palliative/elderly</p>
                <p>✓ Medical therapy = Very limited efficacy, NOT recommended as primary</p>
                <p>✓ Long-term cancer surveillance needed (after 10-15 years disease)</p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    );
  }

  // NSAID GASTROPATHY PATHWAY
  if (selectedCondition === 'nsaid') {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <Button onClick={resetPathway} variant="outline" className="mb-4">
          ← Back to Selection
        </Button>

        <Card className="border-2 border-red-500 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-red-500 to-pink-500 text-white">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Pill className="w-6 h-6" />
              NSAID Gastropathy Clinical Pathway
            </CardTitle>
            <CardDescription className="text-red-100">
              Prevention, Diagnosis, and Management - PERHOMPEDIN & ACG Guidelines
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Step 1: Risk Assessment
              </h3>

              <Alert className="border-orange-400 bg-orange-50">
                <AlertCircle className="h-4 w-4 text-orange-600" />
                <AlertDescription className="text-orange-900">
                  <strong>Indonesia Context:</strong> NSAID use is very common (often over-the-counter). 
                  Up to 25% of chronic NSAID users develop ulcers, 2-4% have serious GI complications annually.
                </AlertDescription>
              </Alert>

              <Card className="bg-gradient-to-br from-red-50 to-pink-50 border-red-300">
                <CardHeader>
                  <CardTitle className="text-base text-red-900">Risk Factors for NSAID-Induced GI Injury</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-red-900">HIGH RISK Factors (≥1 = High Risk):</p>
                      <ul className="list-disc ml-6 mt-2 space-y-1">
                        <li>History of peptic ulcer or GI bleeding</li>
                        <li>Age ≥65 years</li>
                        <li>Concurrent anticoagulation (warfarin, NOAC)</li>
                        <li>Concurrent dual antiplatelet (aspirin + clopidogrel)</li>
                        <li>Concurrent corticosteroid use</li>
                        <li>High-dose NSAID or multiple NSAIDs</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-red-900">MODERATE RISK Factors:</p>
                      <ul className="list-disc ml-6 mt-2 space-y-1">
                        <li>Dyspepsia symptoms</li>
                        <li>H. pylori infection</li>
                        <li>Smoking</li>
                        <li>Alcohol use</li>
                        <li>Aspirin (even low-dose 80-100 mg)</li>
                        <li>Severe systemic illness</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <DecisionButton
                questionKey="nsaid_current_user"
                question="Is patient currently using or planning to use NSAIDs?"
                pathwayState={pathwayState}
                onDecision={handleDecision}
              />

              {pathwayState.nsaid_current_user === false && (
                <Alert className="border-green-500 bg-green-50">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-900">
                    <strong>Not requiring NSAIDs:</strong> No gastroprotection needed. Consider alternative analgesics (acetaminophen, topical agents) for pain management.
                  </AlertDescription>
                </Alert>
              )}

              {pathwayState.nsaid_current_user === true && (
                <>
                  <DecisionButton
                    questionKey="nsaid_high_risk"
                    question="Does patient have HIGH RISK factors (age ≥65, prior ulcer/bleeding, anticoagulation, dual antiplatelet, corticosteroids)?"
                    pathwayState={pathwayState}
                    onDecision={handleDecision}
                  />

                  {pathwayState.nsaid_high_risk === true && (
                    <div className="space-y-4">
                      <Alert className="border-red-600 bg-red-50">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-900">
                          <strong>HIGH RISK for NSAID Gastropathy</strong>
                          <p className="mt-2 font-semibold">⚠️ Consider if NSAID is truly necessary - explore alternatives first!</p>
                        </AlertDescription>
                      </Alert>

                      <Card className="bg-amber-50 border-amber-400">
                        <CardHeader>
                          <CardTitle className="text-base text-amber-900">Step 2A: Consider NSAID Alternatives (Preferred)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                          <div>
                            <p className="font-semibold">Non-NSAID Analgesics:</p>
                            <p className="ml-4">• <strong>Acetaminophen/Paracetamol:</strong> 500-1000 mg q6-8h (max 4g/day)</p>
                            <p className="ml-6 text-xs text-amber-900">First-line for osteoarthritis, safe for GI tract</p>
                            <p className="ml-4">• <strong>Tramadol:</strong> 50-100 mg q6-8h for moderate pain</p>
                            <p className="ml-4">• <strong>Topical NSAIDs:</strong> Diclofenac gel, piroxicam gel (minimal systemic absorption)</p>
                          </div>

                          <div>
                            <p className="font-semibold">Specific Pain Conditions:</p>
                            <p className="ml-4">• <strong>Osteoarthritis:</strong> Acetaminophen, topical NSAIDs, intra-articular injections</p>
                            <p className="ml-4">• <strong>Neuropathic pain:</strong> Gabapentin, pregabalin, duloxetine</p>
                            <p className="ml-4">• <strong>Inflammatory arthritis:</strong> DMARDs (methotrexate, etc.), biologics if RA</p>
                          </div>
                        </CardContent>
                      </Card>

                      <DecisionButton
                        questionKey="nsaid_essential"
                        question="NSAID is absolutely essential and alternatives insufficient?"
                        pathwayState={pathwayState}
                        onDecision={handleDecision}
                      />

                      {pathwayState.nsaid_essential === false && (
                        <Alert className="border-green-500 bg-green-50">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          <AlertDescription className="text-green-900">
                            <strong>Excellent!</strong> Use non-NSAID alternatives. No gastroprotection needed unless patient has active ulcer requiring treatment.
                          </AlertDescription>
                        </Alert>
                      )}

                      {pathwayState.nsaid_essential === true && (
                        <>
                          <Alert className="border-red-500 bg-red-50">
                            <AlertCircle className="h-4 w-4 text-red-600" />
                            <AlertDescription className="text-red-900">
                              <strong>NSAID essential in high-risk patient:</strong> Mandatory gastroprotection required
                            </AlertDescription>
                          </Alert>

                          <Separator className="my-6" />

                          <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                            <FlaskConical className="w-5 h-5" />
                            Step 2B: H. pylori Testing & Eradication
                          </h3>

                          <Card className="bg-purple-50 border-purple-400">
                            <CardHeader>
                              <CardTitle className="text-base text-purple-900">H. pylori Status Assessment</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <p className="font-semibold">Why test for H. pylori?</p>
                              <p className="ml-4">• H. pylori + NSAID = synergistic risk (6x increased ulcer risk)</p>
                              <p className="ml-4">• Eradication reduces ulcer risk by 50%</p>
                              <p className="ml-4">• Prevalence in Indonesia: 50-80% (very high!)</p>
                              
                              <div className="p-3 bg-purple-100 border-l-4 border-purple-600 rounded mt-3">
                                <p className="font-semibold text-purple-900">Testing Methods:</p>
                                <p className="mt-1"><strong>Non-Invasive (Preferred if no alarm symptoms):</strong></p>
                                <p className="ml-4">• Urea Breath Test (UBT) - Gold standard, 95% accuracy</p>
                                <p className="ml-4">• Stool Antigen Test - Good alternative, 90% accuracy</p>
                                <p className="ml-4">• Serology - NOT recommended (can't distinguish active vs past infection)</p>
                                
                                <p className="mt-2"><strong>Invasive (if endoscopy needed):</strong></p>
                                <p className="ml-4">• Rapid urease test (CLO test) - 90% sensitivity</p>
                                <p className="ml-4">• Histology + culture (for antibiotic resistance testing)</p>
                                
                                <Alert className="border-orange-500 bg-orange-100 mt-3">
                                  <AlertCircle className="h-4 w-4 text-orange-700" />
                                  <AlertDescription className="text-orange-900 text-xs">
                                    <strong>IMPORTANT:</strong> Stop PPI 2 weeks before testing (false negative risk)
                                  </AlertDescription>
                                </Alert>
                              </div>
                            </CardContent>
                          </Card>

                          <DecisionButton
                            questionKey="nsaid_hp_positive"
                            question="Is H. pylori infection confirmed?"
                            pathwayState={pathwayState}
                            onDecision={handleDecision}
                          />

                          {pathwayState.nsaid_hp_positive === true && (
                            <Card className="bg-red-50 border-red-400">
                              <CardHeader>
                                <CardTitle className="text-base text-red-900">
                                  H. pylori Eradication Therapy (Indonesia-Adapted Protocol)
                                </CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-4 text-sm">
                                <Alert className="border-red-500 bg-red-100">
                                  <AlertCircle className="h-4 w-4 text-red-700" />
                                  <AlertDescription className="text-red-900">
                                    <strong>Indonesia Context:</strong> High clarithromycin resistance (20-30%). 
                                    Bismuth quadruple therapy or concomitant therapy preferred over standard triple therapy.
                                  </AlertDescription>
                                </Alert>

                                <div className="space-y-4">
                                  <div className="p-4 bg-green-50 border-2 border-green-500 rounded">
                                    <p className="font-semibold text-green-900">FIRST-LINE (Recommended): Bismuth Quadruple Therapy (14 days)</p>
                                    <div className="mt-2 space-y-1">
                                      <p>1. <strong>PPI</strong> (double dose):</p>
                                      <p className="ml-4">• Omeprazole 40 mg OR Esomeprazole 40 mg OR Lansoprazole 60 mg</p>
                                      <p className="ml-4">• Twice daily (before breakfast and dinner)</p>
                                      
                                      <p className="mt-2">2. <strong>Bismuth subcitrate</strong> 120 mg (or subsalicylate 300 mg)</p>
                                      <p className="ml-4">• 4 times daily (with meals and bedtime)</p>
                                      
                                      <p className="mt-2">3. <strong>Tetracycline</strong> 500 mg</p>
                                      <p className="ml-4">• 4 times daily (with meals and bedtime)</p>
                                      
                                      <p className="mt-2">4. <strong>Metronidazole</strong> 500 mg</p>
                                      <p className="ml-4">• 3 times daily (with meals)</p>
                                    </div>
                                    <p className="mt-3 text-green-800"><strong>Success rate:</strong> 85-95% in Indonesia</p>
                                  </div>

                                  <div className="p-4 bg-blue-50 border-2 border-blue-500 rounded">
                                    <p className="font-semibold text-blue-900">ALTERNATIVE: Concomitant Therapy (14 days)</p>
                                    <p className="text-xs text-blue-800 mb-2">(If bismuth unavailable or patient intolerant)</p>
                                    <div className="mt-2 space-y-1">
                                      <p>1. <strong>PPI</strong> (double dose) - same as above</p>
                                      <p>2. <strong>Amoxicillin</strong> 1000 mg twice daily</p>
                                      <p>3. <strong>Clarithromycin</strong> 500 mg twice daily</p>
                                      <p>4. <strong>Metronidazole</strong> 500 mg twice daily</p>
                                    </div>
                                    <p className="mt-3 text-blue-800"><strong>Success rate:</strong> 80-85% (lower due to resistance)</p>
                                  </div>

                                  <div className="p-4 bg-amber-50 border-2 border-amber-500 rounded">
                                    <p className="font-semibold text-amber-900">NOT RECOMMENDED: Standard Triple Therapy</p>
                                    <p className="text-xs text-amber-800 mt-1">(PPI + Amoxicillin + Clarithromycin)</p>
                                    <p className="mt-2"><strong>Reason:</strong> High failure rate in Indonesia (&gt;30%) due to clarithromycin resistance</p>
                                    <p><strong>Only use if:</strong> Known clarithromycin susceptibility from culture</p>
                                  </div>
                                </div>

                                <div className="mt-4 space-y-2">
                                  <p className="font-semibold text-red-900">Post-Eradication Management:</p>
                                  <p className="ml-4">• Continue PPI for 4-8 weeks after eradication (ulcer healing)</p>
                                  <p className="ml-4">• Confirm eradication with UBT or stool antigen 4-6 weeks after completing therapy</p>
                                  <p className="ml-4">• If eradication fails → Second-line therapy or refer to GI specialist</p>
                                  <p className="ml-4">• Once eradicated, proceed with NSAID + gastroprotection as below</p>
                                </div>
                              </CardContent>
                            </Card>
                          )}

                          {pathwayState.nsaid_hp_positive === false && (
                            <Alert className="border-blue-500 bg-blue-50">
                              <CheckCircle2 className="h-4 w-4 text-blue-600" />
                              <AlertDescription className="text-blue-900">
                                <strong>H. pylori negative:</strong> Proceed with NSAID gastroprotection strategy
                              </AlertDescription>
                            </Alert>
                          )}

                          <Separator className="my-6" />

                          <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                            <Pill className="w-5 h-5" />
                            Step 3: NSAID Selection + Gastroprotection (HIGH RISK patients)
                          </h3>

                          <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-400">
                            <CardHeader>
                              <CardTitle className="text-base text-teal-900">Strategy: Selective COX-2 Inhibitor + PPI</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <div className="p-3 bg-teal-100 border-l-4 border-teal-600 rounded">
                                <p className="font-semibold text-teal-900">✓ BEST GI Safety Profile for High-Risk Patients</p>
                                <p className="mt-1">Combination of COX-2 inhibitor + PPI reduces GI events by 80-90%</p>
                              </div>

                              <div>
                                <p className="font-semibold text-teal-900">COX-2 Selective NSAIDs (Choose ONE):</p>
                                <div className="ml-4 mt-2 space-y-2">
                                  <div>
                                    <p><strong>Celecoxib</strong> 100-200 mg once or twice daily</p>
                                    <p className="text-xs text-teal-800 ml-4">• Most evidence, widely available in Indonesia</p>
                                    <p className="text-xs text-teal-800 ml-4">• Good for osteoarthritis, rheumatoid arthritis</p>
                                  </div>
                                  <div>
                                    <p><strong>Etoricoxib</strong> 60-90 mg once daily</p>
                                    <p className="text-xs text-teal-800 ml-4">• Longer half-life, once daily dosing</p>
                                    <p className="text-xs text-teal-800 ml-4">• Good for acute pain, gout</p>
                                  </div>
                                </div>
                              </div>

                              <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded">
                                <p className="font-semibold text-red-900">⚠️ COX-2 Inhibitor Contraindications:</p>
                                <p className="mt-1 text-xs">• Active cardiovascular disease (MI, stroke, unstable angina)</p>
                                <p className="text-xs">• Uncontrolled hypertension</p>
                                <p className="text-xs">• Heart failure (NYHA III-IV)</p>
                                <p className="text-xs">→ If contraindicated, use non-selective NSAID + PPI (see below)</p>
                              </div>

                              <div>
                                <p className="font-semibold text-teal-900">PLUS High-Dose PPI (Mandatory):</p>
                                <div className="ml-4 mt-2 space-y-1">
                                  <p>• <strong>Esomeprazole 40 mg</strong> once daily (before breakfast)</p>
                                  <p>• <strong>Lansoprazole 30 mg</strong> once daily</p>
                                  <p>• <strong>Omeprazole 20-40 mg</strong> once daily</p>
                                  <p className="text-xs text-teal-800 mt-2">Duration: Entire duration of NSAID use</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-400 mt-4">
                            <CardHeader>
                              <CardTitle className="text-base text-blue-900">
                                Alternative Strategy: Non-Selective NSAID + PPI
                              </CardTitle>
                              <CardDescription className="text-blue-700 text-xs">
                                If COX-2 contraindicated (CV disease) or unavailable/unaffordable
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <div>
                                <p className="font-semibold text-blue-900">Choose Lowest GI-Risk Non-Selective NSAID:</p>
                                <div className="ml-4 mt-2 space-y-2">
                                  <div>
                                    <p className="text-green-700"><strong>Lower GI Risk (Preferred):</strong></p>
                                    <p className="ml-4">• <strong>Ibuprofen</strong> 400-800 mg TID (max 2400 mg/day)</p>
                                    <p className="ml-4">• <strong>Naproxen</strong> 250-500 mg BID (max 1000 mg/day)</p>
                                  </div>
                                  <div>
                                    <p className="text-amber-700"><strong>Moderate GI Risk (Use with caution):</strong></p>
                                    <p className="ml-4">• <strong>Diclofenac</strong> 50 mg TID or 75 mg SR BID</p>
                                    <p className="ml-4">• <strong>Meloxicam</strong> 7.5-15 mg once daily</p>
                                  </div>
                                  <div className="p-2 bg-red-100 border border-red-400 rounded">
                                    <p className="text-red-900"><strong>HIGH GI Risk (AVOID in high-risk patients):</strong></p>
                                    <p className="ml-4 text-xs">• Piroxicam, Ketoprofen, Ketorolac</p>
                                    <p className="ml-4 text-xs">• Indomethacin (highest GI toxicity)</p>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <p className="font-semibold text-blue-900">PLUS Mandatory PPI Co-Therapy:</p>
                                <p className="ml-4">Same PPI regimen as above (entire duration of NSAID use)</p>
                              </div>

                              <Alert className="border-blue-500 bg-blue-100 mt-3">
                                <AlertCircle className="h-4 w-4 text-blue-700" />
                                <AlertDescription className="text-blue-900 text-xs">
                                  <strong>Note:</strong> Naproxen may have lower CV risk than other NSAIDs, making it preferred for patients with CV risk factors
                                </AlertDescription>
                              </Alert>
                            </CardContent>
                          </Card>

                          <Card className="bg-orange-50 border-orange-400 mt-4">
                            <CardHeader>
                              <CardTitle className="text-base text-orange-900">
                                What About Misoprostol?
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                              <p><strong>Misoprostol 200 mcg QID</strong> is effective for gastroprotection (reduces ulcers by 70%)</p>
                              <p className="text-orange-800"><strong>BUT:</strong> Poorly tolerated due to side effects:</p>
                              <p className="ml-4">• Diarrhea (30-40% of patients)</p>
                              <p className="ml-4">• Abdominal cramping</p>
                              <p className="ml-4">• QID dosing (poor compliance)</p>
                              <p className="ml-4">• Contraindicated in pregnancy (abortifacient)</p>
                              <p className="mt-2 font-semibold text-orange-900">Conclusion: PPI preferred over misoprostol (better tolerance, once-daily dosing)</p>
                            </CardContent>
                          </Card>
                        </>
                      )}
                    </div>
                  )}

                  {pathwayState.nsaid_high_risk === false && (
                    <div className="space-y-4">
                      <Alert className="border-blue-500 bg-blue-50">
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-900">
                          <strong>MODERATE or LOW RISK for NSAID Gastropathy</strong>
                          <p className="mt-2">Proceed with individualized approach based on specific risk factors</p>
                        </AlertDescription>
                      </Alert>

                      <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                        <Pill className="w-5 h-5" />
                        Step 3: NSAID Selection for Moderate/Low Risk Patients
                      </h3>

                      <DecisionButton
                        questionKey="nsaid_moderate_risk"
                        question="Does patient have MODERATE risk factors (1-2 moderate risks like H. pylori, age 45-64, smoking, dyspepsia, low-dose aspirin)?"
                        pathwayState={pathwayState}
                        onDecision={handleDecision}
                      />

                      {pathwayState.nsaid_moderate_risk === true && (
                        <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-400">
                          <CardHeader>
                            <CardTitle className="text-base text-yellow-900">
                              Moderate Risk Strategy
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3 text-sm">
                            <div className="p-3 bg-yellow-100 border-l-4 border-yellow-600 rounded">
                              <p className="font-semibold text-yellow-900">Recommended Approach:</p>
                              <p className="mt-1">Standard NSAID + PPI prophylaxis</p>
                            </div>

                            <div>
                              <p className="font-semibold">NSAID Options:</p>
                              <p className="ml-4">• Ibuprofen 400-600 mg TID (with meals)</p>
                              <p className="ml-4">• Naproxen 250-500 mg BID (with meals)</p>
                              <p className="ml-4">• Diclofenac 50 mg TID or slow-release 75 mg BID</p>
                              <p className="ml-4">• Meloxicam 7.5-15 mg once daily</p>
                              <p className="ml-4 text-xs text-yellow-800 mt-2">→ Use lowest effective dose, shortest duration</p>
                            </div>

                            <div>
                              <p className="font-semibold">PLUS PPI Co-Therapy:</p>
                              <p className="ml-4">• Omeprazole 20 mg once daily OR</p>
                              <p className="ml-4">• Esomeprazole 20-40 mg once daily OR</p>
                              <p className="ml-4">• Lansoprazole 30 mg once daily</p>
                              <p className="ml-4 text-xs text-yellow-800 mt-2">Duration: Entire duration of NSAID use</p>
                            </div>

                            <Alert className="border-yellow-600 bg-yellow-100 mt-3">
                              <AlertCircle className="h-4 w-4 text-yellow-700" />
                              <AlertDescription className="text-yellow-900 text-xs">
                                <strong>Alternative if PPI not tolerated:</strong> H2RA (famotidine 40 mg BID) - less effective than PPI but better than nothing
                              </AlertDescription>
                            </Alert>
                          </CardContent>
                        </Card>
                      )}

                      {pathwayState.nsaid_moderate_risk === false && (
                        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-400">
                          <CardHeader>
                            <CardTitle className="text-base text-green-900">
                              Low Risk Strategy
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3 text-sm">
                            <div className="p-3 bg-green-100 border-l-4 border-green-600 rounded">
                              <p className="font-semibold text-green-900">Low GI Risk Profile</p>
                              <p className="mt-1">Age &lt;45, no risk factors, short-term NSAID use</p>
                            </div>

                            <div>
                              <p className="font-semibold">NSAID Monotherapy (No PPI required):</p>
                              <p className="ml-4">• Any standard NSAID at standard doses</p>
                              <p className="ml-4">• Take with food to minimize GI upset</p>
                              <p className="ml-4">• Use lowest effective dose</p>
                              <p className="ml-4">• Limit duration when possible</p>
                            </div>

                            <div className="p-3 bg-blue-50 border-l-4 border-blue-400 rounded mt-3">
                              <p className="font-semibold text-blue-900">When to Add PPI Even in Low Risk:</p>
                              <p className="ml-4 text-xs mt-1">• Dyspepsia symptoms develop</p>
                              <p className="ml-4 text-xs">• Long-term NSAID use anticipated (&gt;3 months)</p>
                              <p className="ml-4 text-xs">• Patient anxiety about GI side effects</p>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      <Separator className="my-6" />

                      <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Patient Education & Monitoring
                      </h3>

                      <Card className="bg-slate-50 border-slate-300">
                        <CardHeader>
                          <CardTitle className="text-base">NSAID Safety Education</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                          <p><strong>Warning Signs (Seek immediate care):</strong></p>
                          <p className="ml-4">• Black tarry stools (melena) or blood in stool</p>
                          <p className="ml-4">• Vomiting blood or coffee-ground material</p>
                          <p className="ml-4">• Severe abdominal pain</p>
                          <p className="ml-4">• Lightheadedness, dizziness (anemia from bleeding)</p>
                          
                          <p className="mt-3"><strong>General Precautions:</strong></p>
                          <p className="ml-4">• Take with food or milk</p>
                          <p className="ml-4">• Avoid alcohol (increases GI bleeding risk)</p>
                          <p className="ml-4">• Drink plenty of water (renal protection)</p>
                          <p className="ml-4">• Don't combine multiple NSAIDs or with aspirin (unless prescribed)</p>
                          <p className="ml-4">• Report dyspepsia symptoms early</p>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  <Separator className="my-6" />

                  <h3 className="text-lg font-bold text-red-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Step 4: Managing Acute NSAID-Induced Ulcer/Bleeding
                  </h3>

                  <DecisionButton
                    questionKey="nsaid_acute_symptoms"
                    question="Does patient have ACTIVE GI symptoms (dyspepsia, bleeding, suspected ulcer)?"
                    pathwayState={pathwayState}
                    onDecision={handleDecision}
                  />

                  {pathwayState.nsaid_acute_symptoms === true && (
                    <div className="space-y-4">
                      <Alert className="border-red-600 bg-red-50">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-900">
                          <strong>ACUTE GI EVENT - Immediate Actions</strong>
                        </AlertDescription>
                      </Alert>

                      <DecisionButton
                        questionKey="nsaid_gi_bleeding"
                        question="Signs of GI BLEEDING present? (hematemesis, melena, hemodynamic instability, Hb drop)"
                        pathwayState={pathwayState}
                        onDecision={handleDecision}
                      />

                      {pathwayState.nsaid_gi_bleeding === true && (
                        <Card className="bg-red-50 border-red-600">
                          <CardHeader>
                            <CardTitle className="text-base text-red-900">
                              EMERGENCY: Acute Upper GI Bleeding Protocol
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3 text-sm">
                            <div className="p-3 bg-red-100 border-2 border-red-600 rounded">
                              <p className="font-semibold text-red-900">⚠️ IMMEDIATE ACTIONS (Within 1 hour):</p>
                              <div className="ml-4 mt-2 space-y-1">
                                <p>1. <strong>STOP NSAID immediately</strong></p>
                                <p>2. <strong>NPO</strong> (nil per oral)</p>
                                <p>3. <strong>IV access</strong> (2 large bore cannulas)</p>
                                <p>4. <strong>Resuscitation:</strong></p>
                                <p className="ml-4">• Crystalloid IV fluids (target SBP &gt;100, HR &lt;100)</p>
                                <p className="ml-4">• Type & cross match (prepare for transfusion)</p>
                                <p className="ml-4">• Transfuse if Hb &lt;7 g/dL (or &lt;8-9 if cardiac disease)</p>
                                <p>5. <strong>Labs:</strong> CBC, PT/INR, liver/renal function, type & screen</p>
                                <p>6. <strong>Risk stratification:</strong> Glasgow-Blatchford Score</p>
                              </div>
                            </div>

                            <div className="p-3 bg-orange-100 border-l-4 border-orange-600 rounded">
                              <p className="font-semibold text-orange-900">Pharmacotherapy:</p>
                              <div className="ml-4 mt-2 space-y-1">
                                <p>• <strong>High-dose IV PPI:</strong></p>
                                <p className="ml-6">→ Omeprazole/Esomeprazole 80 mg IV bolus</p>
                                <p className="ml-6">→ Then 8 mg/hour continuous IV infusion for 72 hours</p>
                                <p className="ml-6">→ After 72h: Oral PPI 40 mg BID for 2 weeks, then daily</p>
                                
                                <p className="mt-2">• <strong>Tranexamic acid</strong> (if available): 1g IV q8h for 3 days</p>
                                <p className="ml-6">→ Reduces mortality in GI bleeding (HALT-IT trial)</p>
                                
                                <p className="mt-2">• <strong>Reverse anticoagulation if on:</strong></p>
                                <p className="ml-6">→ Warfarin: Vitamin K 10 mg IV + PCC/FFP</p>
                                <p className="ml-6">→ NOAC: Consider reversal agents if available</p>
                              </div>
                            </div>

                            <div className="p-3 bg-purple-100 border-l-4 border-purple-600 rounded">
                              <p className="font-semibold text-purple-900">Urgent Upper Endoscopy (EGD):</p>
                              <div className="ml-4 mt-2 space-y-1">
                                <p>• <strong>Timing:</strong> Within 24 hours (within 12h if high risk)</p>
                                <p>• <strong>Pre-endoscopy:</strong> Erythromycin 250 mg IV (prokinetic, clears stomach)</p>
                                <p>• <strong>Therapeutic:</strong> Hemostasis if active bleeding (clips, thermal, injection)</p>
                                <p>• <strong>Assess ulcer risk:</strong> Forrest classification</p>
                              </div>
                            </div>

                            <Alert className="border-red-700 bg-red-100 mt-3">
                              <AlertCircle className="h-4 w-4 text-red-800" />
                              <AlertDescription className="text-red-900">
                                <strong>HIGH-RISK FEATURES (Urgent EGD within 12 hours):</strong>
                                <p className="text-xs mt-1 ml-4">• Hemodynamic instability despite resuscitation</p>
                                <p className="text-xs ml-4">• Hematemesis (fresh blood)</p>
                                <p className="text-xs ml-4">• Glasgow-Blatchford Score ≥12</p>
                              </AlertDescription>
                            </Alert>
                          </CardContent>
                        </Card>
                      )}

                      {pathwayState.nsaid_gi_bleeding === false && (
                        <div className="space-y-4">
                          <Alert className="border-orange-500 bg-orange-50">
                            <AlertCircle className="h-4 w-4 text-orange-600" />
                            <AlertDescription className="text-orange-900">
                              <strong>Uncomplicated Dyspepsia or Suspected Ulcer (No Bleeding)</strong>
                            </AlertDescription>
                          </Alert>

                          <Card className="bg-orange-50 border-orange-400">
                            <CardHeader>
                              <CardTitle className="text-base text-orange-900">
                                Management of NSAID-Induced Dyspepsia
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                              <div>
                                <p className="font-semibold">Immediate Actions:</p>
                                <p className="ml-4">1. <strong>STOP NSAID</strong> (or switch to COX-2 + PPI if essential)</p>
                                <p className="ml-4">2. <strong>Start PPI therapy:</strong></p>
                                <p className="ml-6">• Omeprazole 40 mg OR Esomeprazole 40 mg once daily</p>
                                <p className="ml-6">• Continue for 4-8 weeks</p>
                                <p className="ml-4">3. <strong>Test for H. pylori</strong> (if not recently tested)</p>
                                <p className="ml-6">• Eradicate if positive (see protocol above)</p>
                              </div>

                              <div>
                                <p className="font-semibold">Indications for Endoscopy:</p>
                                <p className="ml-4">• Age ≥55 years with new-onset dyspepsia</p>
                                <p className="ml-4">• Alarm symptoms (see below)</p>
                                <p className="ml-4">• Symptoms persist despite 4-8 weeks PPI therapy</p>
                                <p className="ml-4">• Recurrent symptoms after stopping PPI</p>
                              </div>

                              <div className="p-3 bg-red-100 border-l-4 border-red-600 rounded">
                                <p className="font-semibold text-red-900">Alarm Symptoms (Immediate Endoscopy):</p>
                                <p className="ml-4 text-xs mt-1">• Dysphagia or odynophagia</p>
                                <p className="ml-4 text-xs">• Unintended weight loss</p>
                                <p className="ml-4 text-xs">• Persistent vomiting</p>
                                <p className="ml-4 text-xs">• GI bleeding (overt or occult)</p>
                                <p className="ml-4 text-xs">• Anemia (iron deficiency)</p>
                                <p className="ml-4 text-xs">• Palpable mass or lymphadenopathy</p>
                              </div>

                              <div className="mt-3">
                                <p className="font-semibold">If Ulcer Confirmed on Endoscopy:</p>
                                <p className="ml-4">• Continue PPI 40 mg daily for 8-12 weeks (gastric ulcer) or 4-8 weeks (duodenal)</p>
                                <p className="ml-4">• Repeat endoscopy at 8-12 weeks if gastric ulcer (rule out malignancy)</p>
                                <p className="ml-4">• Avoid NSAIDs indefinitely if possible</p>
                                <p className="ml-4">• If NSAID essential → COX-2 inhibitor + high-dose PPI</p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </div>
                  )}

                  {pathwayState.nsaid_acute_symptoms === false && (
                    <Alert className="border-green-500 bg-green-50">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <AlertDescription className="text-green-900">
                        <strong>No acute symptoms:</strong> Continue preventive strategy as outlined above based on risk level
                      </AlertDescription>
                    </Alert>
                  )}
                </>
              )}
            </div>

            <Separator className="my-8" />

            <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-300">
              <CardHeader>
                <CardTitle className="text-base">Key Points - NSAID Gastropathy Prevention (PERHOMPEDIN)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>✓ Risk assessment FIRST - identify high-risk patients</p>
                <p>✓ High risk: Consider NSAID alternatives (acetaminophen, topical, tramadol)</p>
                <p>✓ Test & treat H. pylori (50-80% prevalence in Indonesia!)</p>
                <p>✓ High risk + essential NSAID: COX-2 inhibitor + PPI (best strategy)</p>
                <p>✓ COX-2 contraindicated: Naproxen/ibuprofen + PPI</p>
                <p>✓ Moderate risk: Standard NSAID + PPI</p>
                <p>✓ Low risk: NSAID monotherapy acceptable (short-term)</p>
                <p>✓ AVOID: Piroxicam, ketorolac, indomethacin (highest GI toxicity)</p>
                <p>✓ GI bleeding: STOP NSAID, IV PPI, urgent endoscopy within 24h</p>
                <p>✓ H. pylori eradication: Bismuth quadruple &gt; concomitant &gt; triple therapy</p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}
