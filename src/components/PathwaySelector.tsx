import { motion } from "motion/react";
import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ClipboardList,
  Stethoscope,
  ArrowRight,
  Heart,
  Brain,
  Droplets,
  Wind,
  Pill,
  Bone,
  Activity,
  Baby,
  Syringe,
  Thermometer,
  AlertTriangle,
} from "lucide-react";
import { OrganSystemSelector } from "./OrganSystemSelector";
import { EmergencySelector } from "./EmergencySelector";
import { ClinicalPathways } from "./ClinicalPathways";
import { ClinicalDecisionSupport } from "./ClinicalDecisionSupport";

type SelectionMode = "initial" | "organ-system" | "emergency" | "pathway" | "clinical-decision";

export function PathwaySelector() {
  const [mode, setMode] = useState<SelectionMode>("initial");
  const [selectedPathway, setSelectedPathway] = useState<string | null>(null);

  const handleOrganSystemSelect = (pathwayId: string) => {
    setSelectedPathway(pathwayId);
    setMode("pathway");
  };

  const handleEmergencySelect = (pathwayId: string) => {
    setSelectedPathway(pathwayId);
    setMode("pathway");
  };

  const handleClinicalDecisionComplete = (pathwayId: string) => {
    setSelectedPathway(pathwayId);
    setMode("pathway");
  };

  if (mode === "pathway" && selectedPathway) {
    return (
      <div>
        <div className="container mx-auto px-4 mb-8">
          <Button
            variant="outline"
            onClick={() => {
              setMode("initial");
              setSelectedPathway(null);
            }}
            className="mb-4"
          >
            ← Back to Selection
          </Button>
        </div>
        <ClinicalPathways initialPathway={selectedPathway} />
      </div>
    );
  }

  if (mode === "organ-system") {
    return (
      <div className="container mx-auto px-4 py-12">
        <Button
          variant="outline"
          onClick={() => setMode("initial")}
          className="mb-6"
        >
          ← Back to Selection
        </Button>
        <OrganSystemSelector onSelect={handleOrganSystemSelect} />
      </div>
    );
  }

  if (mode === "emergency") {
    return (
      <div className="container mx-auto px-4 py-12">
        <Button
          variant="outline"
          onClick={() => setMode("initial")}
          className="mb-6"
        >
          ← Back to Selection
        </Button>
        <EmergencySelector onSelect={handleEmergencySelect} />
      </div>
    );
  }

  if (mode === "clinical-decision") {
    return (
      <div className="container mx-auto px-4 py-12">
        <Button
          variant="outline"
          onClick={() => setMode("initial")}
          className="mb-6"
        >
          ← Back to Selection
        </Button>
        <ClinicalDecisionSupport onComplete={handleClinicalDecisionComplete} />
      </div>
    );
  }

  return (
    <section id="pathways" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm mb-4">
            Clinical Protocols
          </span>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Select Your Pathway Entry Method
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Choose how you would like to access the clinical pathways
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Emergency Cases - Priority */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <Card className="p-8 h-full hover:shadow-2xl transition-all duration-300 border-4 border-red-400 cursor-pointer group bg-gradient-to-br from-red-50 to-orange-50">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-red-600 w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                  <AlertTriangle className="text-white size-10" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-gray-900 text-3xl">
                      Emergency Cases - Time-Critical
                    </h3>
                    <Badge className="bg-red-600 text-white animate-pulse">
                      PRIORITY 1
                    </Badge>
                  </div>
                  
                  <p className="text-gray-600 text-lg mb-4">
                    Life-threatening conditions requiring immediate intervention with specific time targets.
                    Includes cardiac arrest, STEMI, stroke, severe trauma, and other critical emergencies.
                  </p>

                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-3">Includes:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        "Cardiac Arrest / ACLS",
                        "STEMI (Door-to-balloon <90 min)",
                        "Acute Stroke (Door-to-needle <60 min)",
                        "Septic Shock (Hour-1 Bundle)",
                        "Status Epilepticus",
                        "Severe Trauma / Polytrauma",
                        "Respiratory Failure",
                        "DKA / Severe Metabolic Crisis",
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-700 bg-white px-3 py-2 rounded-md">
                          <AlertTriangle className="size-4 text-red-600 flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => setMode("emergency")}
                    size="lg"
                    className="w-full bg-red-600 hover:bg-red-700 group-hover:shadow-xl text-lg py-6"
                  >
                    <AlertTriangle className="mr-2 size-6" />
                    Access Emergency Pathways
                    <ArrowRight className="ml-2 size-6" />
                  </Button>

                  <Badge className="mt-4 bg-red-100 text-red-700 text-sm">
                    <AlertTriangle className="size-3 mr-1" />
                    60+ Time-Critical Emergency Protocols
                  </Badge>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Organ System-Based Selection */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-cyan-500 cursor-pointer group">
              <div className="bg-cyan-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Stethoscope className="text-white size-8" />
              </div>
              
              <h3 className="text-gray-900 text-2xl mb-4">
                Direct Pathway by Organ System
              </h3>
              
              <p className="text-gray-600 mb-6">
                Select pathways directly based on organ systems when diagnosis is clear. 
                Browse common diseases by anatomical system.
              </p>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-3">Available Systems:</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Heart, name: "Cardiovascular" },
                    { icon: Brain, name: "Neurological" },
                    { icon: Wind, name: "Respiratory" },
                    { icon: Pill, name: "Gastrointestinal" },
                    { icon: Bone, name: "Musculoskeletal" },
                    { icon: Thermometer, name: "Infectious" },
                  ].map((system, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <system.icon className="size-4 text-cyan-600" />
                      {system.name}
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => setMode("organ-system")}
                className="w-full bg-cyan-600 hover:bg-cyan-700 group-hover:shadow-lg"
              >
                Browse by System
                <ArrowRight className="ml-2 size-5" />
              </Button>

              <Badge className="mt-4 bg-cyan-100 text-cyan-700">
                Quick Access for Known Diagnosis
              </Badge>
            </Card>
          </motion.div>

          {/* Clinical Decision Support */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-purple-500 cursor-pointer group">
              <div className="bg-purple-500 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="text-white size-8" />
              </div>
              
              <h3 className="text-gray-900 text-2xl mb-4">
                Clinical Decision Support
              </h3>
              
              <p className="text-gray-600 mb-6">
                Utilize advanced algorithms to receive real-time clinical recommendations. 
                This tool helps in making informed decisions based on patient data.
              </p>

              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-3">Features:</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Symptom Analysis",
                    "Differential Diagnosis",
                    "Treatment Recommendations",
                    "Prognosis Estimation",
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <Brain className="size-4 text-purple-600" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              <Button
                onClick={() => setMode("clinical-decision")}
                className="w-full bg-purple-600 hover:bg-purple-700 group-hover:shadow-lg"
              >
                Access Decision Support
                <ArrowRight className="ml-2 size-5" />
              </Button>

              <Badge className="mt-4 bg-purple-100 text-purple-700">
                Advanced Clinical Recommendations
              </Badge>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}