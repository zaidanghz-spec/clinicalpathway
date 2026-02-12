import { motion } from "motion/react";
import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Heart,
  Brain,
  Wind,
  Pill,
  Bone,
  Thermometer,
  Baby,
  Syringe,
  Droplets,
  Users,
  AlertCircle,
  TrendingUp,
  AlertTriangle,
  Clock,
} from "lucide-react";

interface OrganSystemSelectorProps {
  onSelect: (pathwayId: string) => void;
}

const organSystems = [
  {
    id: "cardiovascular",
    icon: Heart,
    name: "Cardiovascular",
    color: "bg-red-500",
    urgentDiseases: [
      { id: "unstable-angina", name: "Unstable Angina Pectoris", severity: "urgent", common: true },
      { id: "hypertensive-urgency", name: "Hypertensive Urgency (No Acute Organ Damage)", severity: "urgent", common: true },
      { id: "acute-heart-failure-mild", name: "Mild Acute Heart Failure (No Shock)", severity: "urgent", common: true },
      { id: "acute-pericarditis", name: "Acute Pericarditis / Mild Effusion", severity: "urgent", common: false },
    ],
    diseases: [
      { id: "chest-pain", name: "Acute Myocardial Infarction (STEMI/NSTEMI)", severity: "critical", common: true },
      { id: "heart-failure", name: "Congestive Heart Failure", severity: "high", common: true },
      { id: "hypertensive-crisis", name: "Hypertensive Emergency/Urgency", severity: "high", common: true },
      { id: "arrhythmia", name: "Cardiac Arrhythmias (AF, VT, SVT, Bradycardia)", severity: "high", common: true },
    ],
  },
  {
    id: "neurological",
    icon: Brain,
    name: "Neurological",
    color: "bg-purple-500",
    urgentDiseases: [
      { id: "tia", name: "Transient Ischemic Attack (TIA)", severity: "urgent", common: true },
      { id: "acute-vertigo", name: "Severe Acute Vertigo (Vestibular Neuritis, Minor Stroke)", severity: "urgent", common: true },
      { id: "trigeminal-neuralgia", name: "Severe Trigeminal Neuralgia", severity: "urgent", common: false },
      { id: "viral-meningitis", name: "Viral Meningitis / Mild Encephalopathy", severity: "urgent", common: false },
    ],
    diseases: [
      { id: "stroke", name: "Acute Ischemic Stroke", severity: "critical", common: true },
      { id: "hemorrhagic-stroke", name: "Hemorrhagic Stroke", severity: "critical", common: true },
      { id: "meningitis", name: "Meningitis / Encephalitis", severity: "critical", common: true },
      { id: "seizure", name: "Status Epilepticus", severity: "high", common: false },
      { id: "head-trauma", name: "Traumatic Brain Injury", severity: "critical", common: false },
    ],
  },
  {
    id: "respiratory",
    icon: Wind,
    name: "Respiratory",
    color: "bg-cyan-500",
    urgentDiseases: [
      { id: "moderate-asthma", name: "Moderate Asthma Exacerbation", severity: "urgent", common: true },
      { id: "cap-mild", name: "Mild-Moderate Community-Acquired Pneumonia", severity: "urgent", common: true },
      { id: "pleural-effusion", name: "Non-Massive Pleural Effusion", severity: "urgent", common: false },
      { id: "tb-initiation", name: "Active Pulmonary TB (Treatment Initiation)", severity: "urgent", common: true },
    ],
    diseases: [
      { id: "ispa", name: "ISPA (Common Cold & Influenza Ringan)", severity: "low", common: true },
      { id: "pneumonia", name: "Community-Acquired Pneumonia (CAP)", severity: "high", common: true },
      { id: "tuberculosis", name: "Pulmonary Tuberculosis (TB Paru)", severity: "high", common: true },
      { id: "copd-exacerbation", name: "COPD Exacerbation", severity: "high", common: true },
      { id: "asthma-exacerbation", name: "Acute Asthma Exacerbation", severity: "high", common: true },
      { id: "covid-19", name: "COVID-19 Pneumonia", severity: "high", common: true },
      { id: "pulmonary-embolism", name: "Pulmonary Embolism", severity: "critical", common: false },
    ],
  },
  {
    id: "gastrointestinal",
    icon: Pill,
    name: "Gastrointestinal",
    color: "bg-orange-500",
    urgentDiseases: [
      { id: "appendicitis-uncomplicated", name: "Acute Appendicitis (No Perforation)", severity: "urgent", common: true },
      { id: "symptomatic-cholecystitis", name: "Symptomatic Cholecystitis / Cholelithiasis", severity: "urgent", common: true },
      { id: "peptic-ulcer-mild", name: "Peptic Ulcer with Mild Anemia", severity: "urgent", common: true },
      { id: "moderate-gastroenteritis", name: "Gastroenteritis with Moderate Dehydration", severity: "urgent", common: true },
      { id: "mild-pancreatitis", name: "Mild Acute Pancreatitis", severity: "urgent", common: false },
    ],
    diseases: [
      { id: "appendicitis", name: "Acute Appendicitis", severity: "critical", common: true },
      { id: "cholecystitis", name: "Cholecystitis / Gallstones", severity: "high", common: true },
      { id: "gastroenteritis", name: "Acute Gastroenteritis (Dehydration)", severity: "high", common: true },
      { id: "peptic-ulcer", name: "Peptic Ulcer / Acute Gastritis", severity: "moderate", common: true },
      { id: "gi-bleeding", name: "Gastrointestinal Bleeding", severity: "critical", common: true },
      { id: "acute-pancreatitis", name: "Acute Pancreatitis", severity: "high", common: false },
      { id: "bowel-obstruction", name: "Intestinal Obstruction", severity: "high", common: false },
      { id: "digestive-disorders", name: "GERD / Achalasia / NSAID Gastropathy", severity: "moderate", common: true },
    ],
  },
  {
    id: "infectious",
    icon: Thermometer,
    name: "Infectious Diseases",
    color: "bg-yellow-500",
    urgentDiseases: [
      { id: "uncomplicated-typhoid", name: "Uncomplicated Typhoid Fever", severity: "urgent", common: true },
      { id: "moderate-uti", name: "Moderate-Severe Urinary Tract Infection", severity: "urgent", common: true },
      { id: "leptospirosis-moderate", name: "Moderate Leptospirosis / Zoonotic Infection", severity: "urgent", common: false },
      { id: "cellulitis", name: "Cellulitis / Skin Abscess (No Sepsis)", severity: "urgent", common: true },
    ],
    diseases: [
      { id: "dengue", name: "Dengue Hemorrhagic Fever (DBD)", severity: "critical", common: true },
      { id: "typhoid", name: "Typhoid Fever (Demam Tifoid)", severity: "high", common: true },
      { id: "malaria", name: "Malaria", severity: "critical", common: true },
      { id: "sepsis", name: "Sepsis / Septic Shock", severity: "critical", common: true },
      { id: "covid-19", name: "COVID-19", severity: "high", common: true },
      { id: "leptospirosis", name: "Leptospirosis", severity: "high", common: false },
      { id: "acute-hepatitis", name: "Acute Hepatitis", severity: "high", common: true },
    ],
  },
  {
    id: "musculoskeletal",
    icon: Bone,
    name: "Musculoskeletal",
    color: "bg-blue-500",
    urgentDiseases: [
      { id: "closed-fracture", name: "Closed Fracture (No Active Bleeding)", severity: "urgent", common: true },
      { id: "deep-laceration", name: "Deep Laceration / Extensive Contusion", severity: "urgent", common: true },
      { id: "soft-tissue-trauma", name: "Soft Tissue Trauma with Hematoma", severity: "urgent", common: true },
      { id: "urinary-retention", name: "Acute Urinary Retention", severity: "urgent", common: true },
    ],
    diseases: [
      { id: "hip-fracture", name: "Hip Fracture", severity: "high", common: true },
      { id: "spinal-injury", name: "Spinal Cord Injury", severity: "critical", common: false },
      { id: "compartment-syndrome", name: "Compartment Syndrome", severity: "critical", common: false },
    ],
  },
  {
    id: "endocrine",
    icon: Droplets,
    name: "Endocrine / Metabolic",
    color: "bg-indigo-500",
    urgentDiseases: [
      { id: "hyperglycemia-no-dka", name: "Hyperglycemia (No Ketoacidosis)", severity: "urgent", common: true },
      { id: "moderate-hyponatremia", name: "Moderate Hyponatremia (No Severe Symptoms)", severity: "urgent", common: false },
      { id: "chronic-anemia", name: "Moderate Anemia from Chronic Bleeding", severity: "urgent", common: true },
    ],
    diseases: [
      { id: "diabetes-complications", name: "Diabetes Mellitus Type 2 (Acute & Chronic Complications)", severity: "high", common: true },
      { id: "dka", name: "Diabetic Ketoacidosis (DKA)", severity: "critical", common: true },
      { id: "hhs", name: "Hyperosmolar Hyperglycemic State", severity: "critical", common: false },
      { id: "hypoglycemia", name: "Severe Hypoglycemia", severity: "high", common: true },
      { id: "thyroid-storm", name: "Thyroid Storm", severity: "critical", common: false },
    ],
  },
  {
    id: "renal",
    icon: Droplets,
    name: "Renal / Urological",
    color: "bg-sky-500",
    urgentDiseases: [],
    diseases: [
      { id: "pyelonephritis", name: "Acute Pyelonephritis", severity: "high", common: true },
      { id: "ckd", name: "Chronic Kidney Disease / Chronic Renal Failure", severity: "high", common: true },
      { id: "uti", name: "Urinary Tract Infection (ISK)", severity: "moderate", common: true },
    ],
  },
  {
    id: "hematology",
    icon: Droplets,
    name: "Hematology",
    color: "bg-rose-500",
    urgentDiseases: [],
    diseases: [
      { id: "anemia", name: "Iron Deficiency Anemia / Chronic Anemia", severity: "moderate", common: true },
    ],
  },
  {
    id: "oncology",
    icon: AlertCircle,
    name: "Oncology",
    color: "bg-violet-500",
    urgentDiseases: [],
    diseases: [
      { id: "cervical-cancer", name: "Cervical Cancer", severity: "high", common: true },
      { id: "breast-cancer", name: "Breast Cancer", severity: "high", common: true },
      { id: "colorectal-cancer", name: "Colorectal Cancer", severity: "high", common: false },
    ],
  },
  {
    id: "obstetric",
    icon: Baby,
    name: "Obstetric",
    color: "bg-pink-500",
    urgentDiseases: [
      { id: "mild-preeclampsia", name: "Mild Preeclampsia", severity: "urgent", common: true },
      { id: "prom", name: "Premature Rupture of Membranes (No Infection)", severity: "urgent", common: true },
      { id: "incomplete-abortion", name: "Incomplete Abortion (No Heavy Bleeding)", severity: "urgent", common: true },
      { id: "ovarian-torsion-mild", name: "Mild Ovarian Cyst Torsion (Early Observation)", severity: "urgent", common: false },
    ],
    diseases: [
      { id: "preeclampsia", name: "Preeclampsia-Eclampsia", severity: "critical", common: true },
      { id: "normal-delivery", name: "Normal Delivery & Elective C-Section", severity: "moderate", common: true },
      { id: "postpartum-hemorrhage", name: "Postpartum Hemorrhage", severity: "critical", common: true },
      { id: "ectopic-pregnancy", name: "Ectopic Pregnancy", severity: "critical", common: false },
    ],
  },
  {
    id: "pediatric",
    icon: Baby,
    name: "Pediatric",
    color: "bg-fuchsia-500",
    urgentDiseases: [
      { id: "pediatric-diarrhea-moderate", name: "Mild-Moderate Acute Diarrhea in Children", severity: "urgent", common: true },
      { id: "pediatric-fever", name: "Fever in Children with Mild Infection (Tonsillitis, Otitis)", severity: "urgent", common: true },
      { id: "mild-bronchiolitis", name: "Mild-Moderate Bronchiolitis", severity: "urgent", common: true },
    ],
    diseases: [
      { id: "neonatal-pneumonia", name: "Neonatal Pneumonia", severity: "critical", common: true },
      { id: "pediatric-diarrhea", name: "Acute Diarrhea in Children", severity: "high", common: true },
      { id: "pediatric-gastroenteritis", name: "Pediatric Gastroenteritis", severity: "high", common: true },
    ],
  },
  {
    id: "toxicology",
    icon: Syringe,
    name: "Toxicology",
    color: "bg-red-600",
    urgentDiseases: [],
    diseases: [
      { id: "overdose", name: "Drug Overdose / Poisoning", severity: "critical", common: true },
      { id: "organophosphate", name: "Organophosphate Poisoning", severity: "critical", common: true },
      { id: "snake-bite", name: "Venomous Snake Bite", severity: "critical", common: false },
    ],
  },
];

export function OrganSystemSelector({ onSelect }: OrganSystemSelectorProps) {
  const [selectedSystem, setSelectedSystem] = useState(organSystems[0].id);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-300";
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-300";
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card className="p-8 mb-8 bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200">
        <h2 className="text-gray-900 text-3xl mb-2">Select by Organ System</h2>
        <p className="text-gray-600">
          Browse clinical pathways organized by anatomical system and common diseases in Indonesia
        </p>
      </Card>

      <Tabs value={selectedSystem} onValueChange={setSelectedSystem}>
        <TabsList className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2 h-auto bg-transparent mb-8">
          {organSystems.map((system) => (
            <TabsTrigger key={system.id} value={system.id} asChild>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Card
                  className={`p-3 cursor-pointer transition-all ${
                    selectedSystem === system.id
                      ? "border-2 border-cyan-500 shadow-lg"
                      : "border hover:border-cyan-200"
                  }`}
                >
                  <div className={`${system.color} w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto`}>
                    <system.icon className="text-white size-5" />
                  </div>
                  <p className="text-xs text-gray-900 text-center">{system.name}</p>
                </Card>
              </motion.div>
            </TabsTrigger>
          ))}
        </TabsList>

        {organSystems.map((system) => (
          <TabsContent key={system.id} value={system.id}>
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`${system.color} w-14 h-14 rounded-xl flex items-center justify-center`}>
                  <system.icon className="text-white size-7" />
                </div>
                <div>
                  <h3 className="text-2xl text-gray-900">{system.name} Pathways</h3>
                  <p className="text-gray-600">Common conditions and emergency protocols</p>
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                <Badge className="bg-teal-100 text-teal-700">
                  <TrendingUp className="size-3 mr-1" />
                  Common in Indonesia
                </Badge>
                <Badge className="bg-red-100 text-red-700">
                  <AlertCircle className="size-3 mr-1" />
                  Time-Critical
                </Badge>
                <Badge className="bg-orange-100 text-orange-700">
                  <AlertTriangle className="size-3 mr-1" />
                  Urgent
                </Badge>
              </div>
            </div>

            {/* Urgent Cases Section */}
            {system.urgentDiseases && system.urgentDiseases.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4 pb-2 border-b-2 border-orange-200">
                  <AlertTriangle className="size-5 text-orange-600" />
                  <h4 className="text-xl text-gray-900">Urgent Cases - Requires Prompt Attention</h4>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {system.urgentDiseases.map((disease, index) => (
                    <motion.div
                      key={disease.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card
                        className="p-5 hover:shadow-xl transition-all cursor-pointer border-2 border-orange-200 hover:border-orange-400 group bg-orange-50"
                        onClick={() => onSelect(disease.id)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="text-gray-900 text-lg group-hover:text-orange-600 transition-colors flex-1">
                            {disease.name}
                          </h4>
                          <Badge className="bg-orange-100 text-orange-700 border border-orange-300">
                            {disease.severity}
                          </Badge>
                        </div>

                        <div className="flex gap-2">
                          {disease.common && (
                            <Badge variant="secondary" className="text-xs">
                              <TrendingUp className="size-3 mr-1" />
                              Common
                            </Badge>
                          )}
                          <Badge className="bg-orange-600 text-white text-xs">
                            <Clock className="size-3 mr-1" />
                            Urgent
                          </Badge>
                        </div>

                        <div className="mt-4 text-sm text-gray-500 group-hover:text-orange-600 transition-colors">
                          Click to view pathway →
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Regular Diseases Section */}
            <div>
              <h4 className="text-xl text-gray-900 mb-4">Standard Clinical Pathways</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {system.diseases.map((disease, index) => (
                  <motion.div
                    key={disease.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card
                      className="p-5 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-cyan-300 group"
                      onClick={() => onSelect(disease.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-gray-900 text-lg group-hover:text-cyan-600 transition-colors flex-1">
                          {disease.name}
                        </h4>
                        <Badge
                          className={`${getSeverityColor(disease.severity)} border`}
                        >
                          {disease.severity}
                        </Badge>
                      </div>

                      <div className="flex gap-2">
                        {disease.common && (
                          <Badge variant="secondary" className="text-xs">
                            <TrendingUp className="size-3 mr-1" />
                            Common
                          </Badge>
                        )}
                        {disease.severity === "critical" && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertCircle className="size-3 mr-1" />
                            Time-Critical
                          </Badge>
                        )}
                      </div>

                      <div className="mt-4 text-sm text-gray-500 group-hover:text-cyan-600 transition-colors">
                        Click to view pathway →
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Card className="mt-8 p-6 bg-gradient-to-r from-cyan-50 to-teal-50 border-cyan-200">
        <div className="flex items-start gap-4">
          <AlertCircle className="size-6 text-cyan-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="text-gray-900 mb-2">Clinical Pathways Based on Indonesian Context</h4>
            <p className="text-gray-600 text-sm">
              These pathways are curated to address the most common and critical conditions seen in Indonesian healthcare settings,
              including tropical diseases (dengue, malaria, typhoid), tuberculosis, and common medical emergencies.
              All pathways follow evidence-based international guidelines adapted for local practice.
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}