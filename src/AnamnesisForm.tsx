import { motion } from "motion/react";
import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { AlertCircle, CheckCircle2, User, Activity, Stethoscope } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface AnamnesisFormProps {
  onComplete: (suggestedPathway: string) => void;
}

export function AnamnesisForm({ onComplete }: AnamnesisFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Patient Demographics
    age: "",
    gender: "",
    
    // Chief Complaint
    chiefComplaint: "",
    duration: "",
    onset: "",
    
    // Present Illness
    locationPain: "",
    quality: "",
    severity: "",
    timing: "",
    aggravatingFactors: "",
    relievingFactors: "",
    associatedSymptoms: [] as string[],
    
    // Vital Signs
    bloodPressure: "",
    heartRate: "",
    respiratoryRate: "",
    temperature: "",
    oxygenSaturation: "",
    consciousness: "",
    
    // Review of Systems
    fever: "",
    chills: "",
    weightChange: "",
    cardiovascular: [] as string[],
    respiratory: [] as string[],
    gastrointestinal: [] as string[],
    neurological: [] as string[],
    
    // Past Medical History
    comorbidities: [] as string[],
    medications: "",
    allergies: "",
    surgicalHistory: "",
    
    // Risk Factors
    smoking: "",
    alcohol: "",
    travelHistory: "",
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).includes(value)
        ? (prev[field as keyof typeof prev] as string[]).filter(item => item !== value)
        : [...(prev[field as keyof typeof prev] as string[]), value]
    }));
  };

  const analyzeSymptomsAndSuggestPathway = (): string => {
    const { chiefComplaint, associatedSymptoms, fever, cardiovascular, respiratory, neurological, consciousnessLevel, gastrointestinal, travelHistory } = formData;
    const symptoms = chiefComplaint.toLowerCase();
    const temp = formData.temperature ? parseFloat(formData.temperature) : 0;
    
    // Dengue - High priority in Indonesia
    if ((fever === "yes" || temp > 38) && (
        symptoms.includes("dengue") || 
        symptoms.includes("rash") ||
        symptoms.includes("bleeding") ||
        associatedSymptoms.includes("Rash") ||
        associatedSymptoms.includes("Bleeding") ||
        (associatedSymptoms.includes("Nausea/Vomiting") && formData.age && parseInt(formData.age) < 40)
    )) {
      return "dengue";
    }
    
    // Malaria - if travel history or endemic area
    if ((fever === "yes" || temp > 38) && (
        symptoms.includes("malaria") ||
        symptoms.includes("chills") ||
        formData.chills === "yes" ||
        travelHistory.toLowerCase().includes("papua") ||
        travelHistory.toLowerCase().includes("ntt") ||
        travelHistory.toLowerCase().includes("maluku")
    )) {
      return "malaria";
    }
    
    // Typhoid - prolonged fever with GI symptoms
    if ((fever === "yes" || temp > 38) && (
        symptoms.includes("typhoid") ||
        symptoms.includes("tifoid") ||
        symptoms.includes("prolonged fever") ||
        (gastrointestinal.length > 0 && formData.duration && formData.duration.includes("day"))
    )) {
      return "typhoid";
    }
    
    // Chest pain / ACS
    if (symptoms.includes("chest pain") || symptoms.includes("chest discomfort") || 
        cardiovascular.includes("chest-pain") || cardiovascular.includes("palpitations")) {
      return "chest-pain";
    }
    
    // Stroke
    if (symptoms.includes("weakness") || symptoms.includes("facial droop") || 
        symptoms.includes("speech") || neurological.includes("weakness") || 
        neurological.includes("numbness") || neurological.includes("speech-difficulty")) {
      return "stroke";
    }
    
    // Sepsis
    if ((fever === "yes" || temp > 38) && 
        (associatedSymptoms.includes("Confusion") || formData.consciousness === "confused" || formData.consciousness === "drowsy")) {
      return "sepsis";
    }
    
    // Pneumonia
    if (symptoms.includes("cough") || symptoms.includes("dyspnea") || 
        respiratory.includes("cough") || respiratory.includes("dyspnea") || 
        (fever === "yes" && respiratory.length > 0)) {
      return "pneumonia";
    }
    
    // Hip fracture
    if (symptoms.includes("hip pain") || symptoms.includes("fall") || symptoms.includes("unable to walk")) {
      return "hip-fracture";
    }
    
    // Gastroenteritis/Diarrhea
    if (symptoms.includes("diarrhea") || associatedSymptoms.includes("Diarrhea") || 
        gastrointestinal.includes("diarrhea")) {
      return "gastroenteritis";
    }
    
    // Appendicitis
    if (symptoms.includes("abdominal pain") || gastrointestinal.includes("abdominal-pain")) {
      return "appendicitis";
    }
    
    // Default to most common in Indonesia
    if (fever === "yes" || temp > 38) {
      return "dengue";
    }
    
    return "chest-pain";
  };

  const handleSubmit = () => {
    const suggestedPathway = analyzeSymptomsAndSuggestPathway();
    onComplete(suggestedPathway);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="p-8 mb-6 bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-200">
          <h2 className="text-gray-900 text-3xl mb-2">Patient Anamnesis Form</h2>
          <p className="text-gray-600">
            Complete comprehensive patient assessment for pathway recommendation
          </p>
        </Card>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[
              { num: 1, label: "Chief Complaint", icon: User },
              { num: 2, label: "Vital Signs", icon: Activity },
              { num: 3, label: "History & Review", icon: Stethoscope },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      step >= s.num
                        ? "bg-teal-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step > s.num ? (
                      <CheckCircle2 className="size-6" />
                    ) : (
                      <s.icon className="size-6" />
                    )}
                  </div>
                  <span className="text-sm mt-2 text-gray-600">{s.label}</span>
                </div>
                {idx < 2 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      step > s.num ? "bg-teal-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Chief Complaint & Demographics */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-6 mb-6">
              <h3 className="text-xl text-gray-900 mb-6">Patient Demographics & Chief Complaint</h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="age">Age (years) *</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g., 65"
                    value={formData.age}
                    onChange={(e) => updateField("age", e.target.value)}
                  />
                </div>
                
                <div>
                  <Label>Gender *</Label>
                  <RadioGroup value={formData.gender} onValueChange={(v) => updateField("gender", v)}>
                    <div className="flex gap-4 mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="mb-6">
                <Label htmlFor="chiefComplaint">Chief Complaint *</Label>
                <Textarea
                  id="chiefComplaint"
                  placeholder="Describe the main reason for visit (e.g., chest pain, fever, headache)"
                  value={formData.chiefComplaint}
                  onChange={(e) => updateField("chiefComplaint", e.target.value)}
                  rows={3}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 2 hours, 3 days"
                    value={formData.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="onset">Onset</Label>
                  <Select value={formData.onset} onValueChange={(v) => updateField("onset", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select onset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sudden">Sudden</SelectItem>
                      <SelectItem value="gradual">Gradual</SelectItem>
                      <SelectItem value="intermittent">Intermittent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="severity">Severity (1-10)</Label>
                  <Input
                    id="severity"
                    type="number"
                    min="1"
                    max="10"
                    placeholder="1-10"
                    value={formData.severity}
                    onChange={(e) => updateField("severity", e.target.value)}
                  />
                </div>
              </div>

              <div className="mb-6">
                <Label>Associated Symptoms</Label>
                <div className="grid md:grid-cols-3 gap-3 mt-3">
                  {[
                    "Nausea/Vomiting",
                    "Dizziness",
                    "Sweating",
                    "Shortness of breath",
                    "Confusion",
                    "Rash",
                    "Bleeding",
                    "Diarrhea",
                  ].map((symptom) => (
                    <div key={symptom} className="flex items-center space-x-2">
                      <Checkbox
                        id={symptom}
                        checked={formData.associatedSymptoms.includes(symptom)}
                        onCheckedChange={() => toggleArrayItem("associatedSymptoms", symptom)}
                      />
                      <Label htmlFor={symptom} className="cursor-pointer">
                        {symptom}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} size="lg" className="bg-teal-600 hover:bg-teal-700">
                Next: Vital Signs →
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Vital Signs */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-6 mb-6">
              <h3 className="text-xl text-gray-900 mb-6">Vital Signs Assessment</h3>

              <Alert className="mb-6 border-teal-200 bg-teal-50">
                <AlertCircle className="size-4 text-teal-600" />
                <AlertDescription className="text-teal-800">
                  Accurate vital signs are critical for pathway selection and risk stratification
                </AlertDescription>
              </Alert>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="bloodPressure">Blood Pressure (mmHg) *</Label>
                  <Input
                    id="bloodPressure"
                    placeholder="e.g., 120/80"
                    value={formData.bloodPressure}
                    onChange={(e) => updateField("bloodPressure", e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="heartRate">Heart Rate (bpm) *</Label>
                  <Input
                    id="heartRate"
                    type="number"
                    placeholder="e.g., 80"
                    value={formData.heartRate}
                    onChange={(e) => updateField("heartRate", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="respiratoryRate">Respiratory Rate (breaths/min) *</Label>
                  <Input
                    id="respiratoryRate"
                    type="number"
                    placeholder="e.g., 16"
                    value={formData.respiratoryRate}
                    onChange={(e) => updateField("respiratoryRate", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="temperature">Temperature (°C) *</Label>
                  <Input
                    id="temperature"
                    type="number"
                    step="0.1"
                    placeholder="e.g., 37.0"
                    value={formData.temperature}
                    onChange={(e) => updateField("temperature", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="oxygenSaturation">Oxygen Saturation (%) *</Label>
                  <Input
                    id="oxygenSaturation"
                    type="number"
                    placeholder="e.g., 98"
                    value={formData.oxygenSaturation}
                    onChange={(e) => updateField("oxygenSaturation", e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="consciousness">Level of Consciousness *</Label>
                  <Select value={formData.consciousness} onValueChange={(v) => updateField("consciousness", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alert">Alert and Oriented</SelectItem>
                      <SelectItem value="confused">Confused</SelectItem>
                      <SelectItem value="drowsy">Drowsy</SelectItem>
                      <SelectItem value="unconscious">Unconscious</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}>
                ← Previous
              </Button>
              <Button onClick={() => setStep(3)} size="lg" className="bg-teal-600 hover:bg-teal-700">
                Next: Medical History →
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Review of Systems & Medical History */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="p-6 mb-6">
              <h3 className="text-xl text-gray-900 mb-6">Review of Systems</h3>
              
              <div className="space-y-6">
                {/* General Symptoms */}
                <div>
                  <Label className="text-base mb-3 block">General Symptoms</Label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fever">Fever</Label>
                      <RadioGroup value={formData.fever} onValueChange={(v) => updateField("fever", v)}>
                        <div className="flex gap-4 mt-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="fever-yes" />
                            <Label htmlFor="fever-yes">Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="fever-no" />
                            <Label htmlFor="fever-no">No</Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <div>
                      <Label htmlFor="chills">Chills/Rigors</Label>
                      <RadioGroup value={formData.chills} onValueChange={(v) => updateField("chills", v)}>
                        <div className="flex gap-4 mt-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="chills-yes" />
                            <Label htmlFor="chills-yes">Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="chills-no" />
                            <Label htmlFor="chills-no">No</Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                </div>

                {/* Cardiovascular */}
                <div>
                  <Label className="text-base mb-3 block">Cardiovascular</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {["chest-pain", "palpitations", "edema", "syncope"].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={formData.cardiovascular.includes(item)}
                          onCheckedChange={() => toggleArrayItem("cardiovascular", item)}
                        />
                        <Label htmlFor={item} className="cursor-pointer capitalize">
                          {item.replace("-", " ")}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Respiratory */}
                <div>
                  <Label className="text-base mb-3 block">Respiratory</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {["cough", "dyspnea", "wheezing", "hemoptysis"].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={formData.respiratory.includes(item)}
                          onCheckedChange={() => toggleArrayItem("respiratory", item)}
                        />
                        <Label htmlFor={item} className="cursor-pointer capitalize">
                          {item}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gastrointestinal */}
                <div>
                  <Label className="text-base mb-3 block">Gastrointestinal</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {["abdominal-pain", "nausea-vomiting", "diarrhea", "constipation", "melena", "hematochezia"].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={formData.gastrointestinal.includes(item)}
                          onCheckedChange={() => toggleArrayItem("gastrointestinal", item)}
                        />
                        <Label htmlFor={item} className="cursor-pointer capitalize">
                          {item.replace("-", " ")}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Neurological */}
                <div>
                  <Label className="text-base mb-3 block">Neurological</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {["headache", "weakness", "numbness", "speech-difficulty", "vision-changes", "seizure"].map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={item}
                          checked={formData.neurological.includes(item)}
                          onCheckedChange={() => toggleArrayItem("neurological", item)}
                        />
                        <Label htmlFor={item} className="cursor-pointer capitalize">
                          {item.replace("-", " ")}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 mb-6">
              <h3 className="text-xl text-gray-900 mb-6">Past Medical History</h3>
              
              <div className="mb-6">
                <Label className="text-base mb-3 block">Comorbidities</Label>
                <div className="grid md:grid-cols-3 gap-3">
                  {[
                    "Hypertension",
                    "Diabetes",
                    "Coronary Artery Disease",
                    "Heart Failure",
                    "Stroke History",
                    "COPD/Asthma",
                    "Chronic Kidney Disease",
                    "Liver Disease",
                    "Cancer",
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox
                        id={item}
                        checked={formData.comorbidities.includes(item)}
                        onCheckedChange={() => toggleArrayItem("comorbidities", item)}
                      />
                      <Label htmlFor={item} className="cursor-pointer">
                        {item}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="medications">Current Medications</Label>
                  <Textarea
                    id="medications"
                    placeholder="List current medications"
                    value={formData.medications}
                    onChange={(e) => updateField("medications", e.target.value)}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="allergies">Drug Allergies</Label>
                  <Textarea
                    id="allergies"
                    placeholder="List known drug allergies"
                    value={formData.allergies}
                    onChange={(e) => updateField("allergies", e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <Label>Smoking History</Label>
                  <RadioGroup value={formData.smoking} onValueChange={(v) => updateField("smoking", v)}>
                    <div className="flex flex-col gap-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="never" id="smoke-never" />
                        <Label htmlFor="smoke-never">Never</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="former" id="smoke-former" />
                        <Label htmlFor="smoke-former">Former</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="current" id="smoke-current" />
                        <Label htmlFor="smoke-current">Current</Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label>Alcohol Use</Label>
                  <RadioGroup value={formData.alcohol} onValueChange={(v) => updateField("alcohol", v)}>
                    <div className="flex flex-col gap-2 mt-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="none" id="alcohol-none" />
                        <Label htmlFor="alcohol-none">None</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="social" id="alcohol-social" />
                        <Label htmlFor="alcohol-social">Social</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="heavy" id="alcohol-heavy" />
                        <Label htmlFor="alcohol-heavy">Heavy</Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="travelHistory">Recent Travel</Label>
                  <Input
                    id="travelHistory"
                    placeholder="Travel in last 30 days"
                    value={formData.travelHistory}
                    onChange={(e) => updateField("travelHistory", e.target.value)}
                  />
                </div>
              </div>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}>
                ← Previous
              </Button>
              <Button onClick={handleSubmit} size="lg" className="bg-green-600 hover:bg-green-700">
                Analyze & Suggest Pathway →
              </Button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}