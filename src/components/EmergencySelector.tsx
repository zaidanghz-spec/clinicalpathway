import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertTriangle, Clock, Zap } from "lucide-react";

interface EmergencySelectorProps {
  onSelect: (pathwayId: string) => void;
}

const emergencyCases = [
  // Kardiovaskular
  {
    id: "cardiac-arrest",
    name: "Cardiac Arrest / Henti Jantung",
    system: "Cardiovascular",
    timeTarget: "CPR immediately, ROSC <20 min",
    color: "bg-red-600",
    priority: 1,
  },
  {
    id: "stemi",
    name: "STEMI / Acute Myocardial Infarction",
    system: "Cardiovascular",
    timeTarget: "Door-to-ECG <10 min, Door-to-balloon <90 min",
    color: "bg-red-600",
    priority: 1,
  },
  {
    id: "lethal-arrhythmia",
    name: "Lethal Arrhythmia (VT/VF, Symptomatic Bradycardia, Torsades)",
    system: "Cardiovascular",
    timeTarget: "Immediate defibrillation/cardioversion",
    color: "bg-red-600",
    priority: 1,
  },
  {
    id: "cardiogenic-shock",
    name: "Cardiogenic Shock",
    system: "Cardiovascular",
    timeTarget: "Golden hour <60 min",
    color: "bg-red-600",
    priority: 1,
  },
  {
    id: "hypertensive-emergency",
    name: "Hypertensive Emergency (with Target Organ Damage)",
    system: "Cardiovascular",
    timeTarget: "BP reduction within 1 hour",
    color: "bg-red-500",
    priority: 1,
  },
  
  // Neurologi
  {
    id: "ischemic-stroke-emergency",
    name: "Acute Ischemic Stroke",
    system: "Neurological",
    timeTarget: "Door-to-needle <60 min, CT <25 min",
    color: "bg-purple-600",
    priority: 1,
  },
  {
    id: "tia-emergency",
    name: "Transient Ischemic Attack (TIA) - High Risk",
    system: "Neurological",
    timeTarget: "Complete workup <24 hrs, DAPT within 24 hrs",
    color: "bg-purple-500",
    priority: 1,
  },
  {
    id: "hemorrhagic-stroke-emergency",
    name: "Acute Hemorrhagic Stroke",
    system: "Neurological",
    timeTarget: "CT <25 min, Neurosurgery consult <30 min",
    color: "bg-purple-600",
    priority: 1,
  },
  {
    id: "status-epilepticus",
    name: "Status Epilepticus (Seizure >5 min)",
    system: "Neurological",
    timeTarget: "Benzodiazepine <5 min",
    color: "bg-purple-600",
    priority: 1,
  },
  {
    id: "severe-head-trauma",
    name: "Severe Head Trauma (GCS ≤8)",
    system: "Neurological",
    timeTarget: "ABCDE + CT <30 min",
    color: "bg-purple-600",
    priority: 1,
  },
  {
    id: "bacterial-meningitis",
    name: "Acute Bacterial Meningitis / Severe Encephalitis",
    system: "Neurological",
    timeTarget: "Antibiotics <60 min",
    color: "bg-purple-600",
    priority: 1,
  },
  
  // Respirasi
  {
    id: "respiratory-arrest",
    name: "Acute Respiratory Failure / Respiratory Arrest",
    system: "Respiratory",
    timeTarget: "Airway management <5 min",
    color: "bg-cyan-600",
    priority: 1,
  },
  {
    id: "status-asthmaticus",
    name: "Status Asthmaticus (Severe Unresponsive Asthma)",
    system: "Respiratory",
    timeTarget: "Bronchodilator <10 min",
    color: "bg-cyan-600",
    priority: 1,
  },
  {
    id: "severe-copd-exacerbation",
    name: "Severe COPD Exacerbation (CO₂ Retainer)",
    system: "Respiratory",
    timeTarget: "NIV/Intubation <30 min",
    color: "bg-cyan-600",
    priority: 1,
  },
  {
    id: "airway-obstruction",
    name: "Airway Obstruction (Aspiration, Foreign Body)",
    system: "Respiratory",
    timeTarget: "Immediate intervention",
    color: "bg-cyan-600",
    priority: 1,
  },
  {
    id: "tension-pneumothorax",
    name: "Tension Pneumothorax / Massive Hemothorax",
    system: "Respiratory",
    timeTarget: "Needle decompression <5 min",
    color: "bg-cyan-600",
    priority: 1,
  },
  {
    id: "massive-pe",
    name: "Massive Pulmonary Embolism (Hemodynamically Unstable)",
    system: "Respiratory",
    timeTarget: "Thrombolysis <90 min, UFH immediately",
    color: "bg-cyan-600",
    priority: 1,
  },
  
  // Infeksi & Sepsis
  {
    id: "septic-shock-emergency",
    name: "Severe Sepsis / Septic Shock",
    system: "Infectious",
    timeTarget: "Hour-1 bundle: fluids + antibiotics <60 min",
    color: "bg-yellow-600",
    priority: 1,
  },
  {
    id: "meningococcemia",
    name: "Meningococcemia / Severe Bacteremia",
    system: "Infectious",
    timeTarget: "Antibiotics <30 min",
    color: "bg-yellow-600",
    priority: 1,
  },
  {
    id: "severe-malaria",
    name: "Severe Malaria / Cerebral Malaria",
    system: "Infectious",
    timeTarget: "IV Artesunate <60 min",
    color: "bg-yellow-600",
    priority: 1,
  },
  {
    id: "covid-ards",
    name: "COVID-19 with Severe ARDS",
    system: "Infectious",
    timeTarget: "O₂ therapy <30 min, prone <2 hours",
    color: "bg-yellow-600",
    priority: 1,
  },
  {
    id: "dengue-shock",
    name: "Dengue Shock Syndrome (DSS)",
    system: "Infectious",
    timeTarget: "Fluid bolus <30 min",
    color: "bg-yellow-600",
    priority: 1,
  },
  
  // Trauma & Bedah
  {
    id: "hemorrhagic-shock",
    name: "Hypovolemic Shock from Trauma Bleeding",
    system: "Trauma",
    timeTarget: "Massive transfusion protocol <15 min",
    color: "bg-orange-600",
    priority: 1,
  },
  {
    id: "polytrauma",
    name: "Polytrauma / Multiple Trauma",
    system: "Trauma",
    timeTarget: "ATLS protocol, golden hour",
    color: "bg-orange-600",
    priority: 1,
  },
  {
    id: "abdominal-trauma",
    name: "Abdominal Trauma with Organ Rupture",
    system: "Trauma",
    timeTarget: "Surgery <60 min if unstable",
    color: "bg-orange-600",
    priority: 1,
  },
  {
    id: "open-fracture",
    name: "Multiple Open Fractures with Active Bleeding",
    system: "Trauma",
    timeTarget: "Hemorrhage control <10 min",
    color: "bg-orange-600",
    priority: 1,
  },
  {
    id: "major-burn",
    name: "Major Burn >20% TBSA / Inhalation Injury",
    system: "Trauma",
    timeTarget: "Airway + fluid resuscitation <60 min",
    color: "bg-orange-600",
    priority: 1,
  },
  
  // Obstetri
  {
    id: "eclampsia",
    name: "Eclampsia / Severe Preeclampsia",
    system: "Obstetric",
    timeTarget: "MgSO₄ <10 min, Delivery planning",
    color: "bg-pink-600",
    priority: 1,
  },
  {
    id: "postpartum-hemorrhage-emergency",
    name: "Postpartum Hemorrhage",
    system: "Obstetric",
    timeTarget: "Uterotonic <5 min, transfusion if needed",
    color: "bg-pink-600",
    priority: 1,
  },
  {
    id: "placental-abruption",
    name: "Placental Abruption / Placenta Previa with Bleeding",
    system: "Obstetric",
    timeTarget: "Emergency C-section if indicated",
    color: "bg-pink-600",
    priority: 1,
  },
  {
    id: "obstetric-sepsis",
    name: "Obstetric Septic Shock (Septic Abortion)",
    system: "Obstetric",
    timeTarget: "Antibiotics <30 min + source control",
    color: "bg-pink-600",
    priority: 1,
  },
  {
    id: "amniotic-embolism",
    name: "Amniotic Fluid Embolism (AFE)",
    system: "Obstetric",
    timeTarget: "Resuscitation + ICU immediately",
    color: "bg-pink-600",
    priority: 1,
  },
  
  // Metabolik
  {
    id: "dka-emergency",
    name: "Diabetic Ketoacidosis (DKA)",
    system: "Metabolic",
    timeTarget: "Insulin + fluids <60 min",
    color: "bg-indigo-600",
    priority: 1,
  },
  {
    id: "hhs-emergency",
    name: "Hyperosmolar Hyperglycemic State (HHS)",
    system: "Metabolic",
    timeTarget: "Fluid resuscitation <60 min",
    color: "bg-indigo-600",
    priority: 1,
  },
  {
    id: "severe-hypoglycemia",
    name: "Severe Hypoglycemia with Altered Consciousness",
    system: "Metabolic",
    timeTarget: "IV dextrose <10 min",
    color: "bg-indigo-600",
    priority: 1,
  },
  {
    id: "severe-hyperkalemia",
    name: "Severe Hyperkalemia with ECG Changes",
    system: "Metabolic",
    timeTarget: "Calcium gluconate <10 min",
    color: "bg-indigo-600",
    priority: 1,
  },
  {
    id: "severe-hyponatremia",
    name: "Severe Hyponatremia with Seizures",
    system: "Metabolic",
    timeTarget: "Hypertonic saline <30 min",
    color: "bg-indigo-600",
    priority: 1,
  },
  
  // Toksikologi
  {
    id: "organophosphate-poisoning",
    name: "Organophosphate Poisoning (Pesticide)",
    system: "Toxicology",
    timeTarget: "Atropine + pralidoxime <30 min",
    color: "bg-red-700",
    priority: 1,
  },
  {
    id: "drug-overdose",
    name: "Drug Overdose / Severe Poisoning",
    system: "Toxicology",
    timeTarget: "Antidote/decontamination <60 min",
    color: "bg-red-700",
    priority: 1,
  },
  {
    id: "snake-bite-emergency",
    name: "Venomous Snake Bite / Neurotoxic",
    system: "Toxicology",
    timeTarget: "Antivenom <4 hours if indicated",
    color: "bg-red-700",
    priority: 1,
  },
  
  // Pediatrik
  {
    id: "neonatal-sepsis-emergency",
    name: "Severe Neonatal Sepsis",
    system: "Pediatric",
    timeTarget: "Antibiotics <60 min",
    color: "bg-fuchsia-600",
    priority: 1,
  },
  {
    id: "neonatal-asphyxia",
    name: "Neonatal Asphyxia / Respiratory Arrest",
    system: "Pediatric",
    timeTarget: "Resuscitation immediately per NRP",
    color: "bg-fuchsia-600",
    priority: 1,
  },
  {
    id: "severe-pediatric-dehydration",
    name: "Severe Dehydration in Children",
    system: "Pediatric",
    timeTarget: "IV rehydration <30 min",
    color: "bg-fuchsia-600",
    priority: 1,
  },
  {
    id: "pediatric-status-epilepticus",
    name: "Pediatric Status Epilepticus / Complex Febrile Seizure",
    system: "Pediatric",
    timeTarget: "Benzodiazepine <5 min",
    color: "bg-fuchsia-600",
    priority: 1,
  },
];

const groupedEmergencies = emergencyCases.reduce((acc, emergency) => {
  if (!acc[emergency.system]) {
    acc[emergency.system] = [];
  }
  acc[emergency.system].push(emergency);
  return acc;
}, {} as Record<string, typeof emergencyCases>);

export function EmergencySelector({ onSelect }: EmergencySelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="p-8 mb-8 bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-300">
        <div className="flex items-start gap-4 mb-4">
          <div className="bg-red-600 w-16 h-16 rounded-xl flex items-center justify-center">
            <AlertTriangle className="text-white size-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-gray-900 text-3xl mb-2">Emergency Cases - Time-Critical</h2>
            <p className="text-gray-600">
              Life-threatening conditions requiring immediate intervention with specific time targets
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 flex-wrap">
          <Badge className="bg-red-600 text-white">
            <Zap className="size-3 mr-1" />
            Priority 1 - Immediate
          </Badge>
          <Badge className="bg-orange-600 text-white">
            <Clock className="size-3 mr-1" />
            Time-Critical Interventions
          </Badge>
        </div>
      </Card>

      {Object.entries(groupedEmergencies).map(([system, cases]) => (
        <div key={system} className="mb-8">
          <h3 className="text-2xl text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="size-6 text-red-600" />
            {system} Emergencies
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            {cases.map((emergency, index) => (
              <motion.div
                key={emergency.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card
                  className="p-5 hover:shadow-xl transition-all cursor-pointer border-2 border-red-200 hover:border-red-400 group bg-white"
                  onClick={() => onSelect(emergency.id)}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`${emergency.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <AlertTriangle className="text-white size-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-900 group-hover:text-red-600 transition-colors mb-2">
                        {emergency.name}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-red-700 bg-red-50 px-3 py-1.5 rounded-md">
                        <Clock className="size-4" />
                        <span className="font-medium">{emergency.timeTarget}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <Badge variant="destructive" className="text-xs">
                      <Zap className="size-3 mr-1" />
                      Emergency
                    </Badge>
                    <Badge className="bg-red-100 text-red-700 text-xs">
                      {system}
                    </Badge>
                  </div>

                  <div className="mt-3 text-sm text-gray-500 group-hover:text-red-600 transition-colors">
                    Click to view emergency pathway →
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      <Card className="mt-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <div className="flex items-start gap-4">
          <AlertTriangle className="size-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-gray-900 mb-2">Time-Critical Emergency Protocols</h4>
            <p className="text-gray-600 text-sm">
              All emergency pathways include specific time targets based on evidence-based guidelines (AHA, ATLS, WHO).
              These time-sensitive interventions are crucial for patient survival and outcomes. Immediate activation of
              emergency protocols and multidisciplinary teams is essential.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}