import { useState } from "react";
import { motion } from "motion/react";
import { Heart, Droplet, Brain, Bone, Stethoscope, Thermometer, Clock, AlertCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { DenguePathway } from "./pathways/DenguePathway";
import { TyphoidPathway } from "./pathways/TyphoidPathway";
import { MalariaPathway } from "./pathways/MalariaPathway";
import { TuberculosisPathway } from "./pathways/TuberculosisPathway";
import { PneumoniaPathway } from "./pathways/PneumoniaPathway";
import { ACSPathway } from "./pathways/ACSPathway";
import { TIAPathway } from "./pathways/TIAPathway";
import { VertigoPathway } from "./pathways/VertigoPathway";
import { PulmonaryEmbolismPathway } from "./pathways/PulmonaryEmbolismPathway";
import { HeartFailurePathway } from "./pathways/HeartFailurePathway";
import { ArrhythmiasPathway } from "./pathways/ArrhythmiasPathway";
import { DigestivePathway } from "./pathways/DigestivePathway";
import { ISPAPathway } from "./pathways/ISPAPathway";

const pathways = [
  {
    id: "chest-pain",
    icon: Heart,
    title: "Chest Pain / Acute Coronary Syndrome",
    color: "bg-red-500",
    duration: "4-48 hours",
    complexity: "High",
    description: "Evidence-based pathway for patients presenting with chest pain",
  },
  {
    id: "sepsis",
    icon: Droplet,
    title: "Sepsis Management",
    color: "bg-orange-500",
    duration: "6-72 hours",
    complexity: "Critical",
    description: "Time-critical sepsis identification and treatment protocol",
  },
  {
    id: "stroke",
    icon: Brain,
    title: "TIA & Stroke Protocol",
    color: "bg-purple-500",
    duration: "24-48 hours",
    complexity: "Critical",
    description: "Rapid assessment and management for TIA with stroke prevention",
  },
  {
    id: "hip-fracture",
    icon: Bone,
    title: "Hip Fracture Management",
    color: "bg-blue-500",
    duration: "24-48 hours",
    complexity: "Moderate",
    description: "Surgical pathway for elderly patients with hip fractures",
  },
  {
    id: "pneumonia",
    icon: Stethoscope,
    title: "Community-Acquired Pneumonia",
    color: "bg-teal-500",
    duration: "3-7 days",
    complexity: "Moderate",
    description: "Antibiotic therapy and monitoring for pneumonia patients",
  },
  {
    id: "dengue",
    icon: Droplet,
    title: "Dengue Hemorrhagic Fever",
    color: "bg-yellow-500",
    duration: "5-7 days",
    complexity: "Critical",
    description: "Fluid management and plasma leakage monitoring",
  },
  {
    id: "typhoid",
    icon: Thermometer,
    title: "Typhoid Fever",
    color: "bg-orange-500",
    duration: "7-14 days",
    complexity: "Moderate",
    description: "Antibiotic therapy and complication monitoring",
  },
  {
    id: "malaria",
    icon: Droplet,
    title: "Malaria",
    color: "bg-red-500",
    duration: "3-7 days",
    complexity: "Critical",
    description: "ACT therapy and severe malaria management",
  },
  {
    id: "tuberculosis",
    icon: Droplet,
    title: "Tuberculosis",
    color: "bg-red-500",
    duration: "6-12 months",
    complexity: "Critical",
    description: "Antibiotic therapy and monitoring for tuberculosis patients",
  },
  {
    id: "pulmonary-embolism",
    icon: Droplet,
    title: "Pulmonary Embolism",
    color: "bg-red-500",
    duration: "24-48 hours",
    complexity: "Critical",
    description: "Rapid assessment and management for pulmonary embolism",
  },
  {
    id: "heart-failure",
    icon: Heart,
    title: "Heart Failure Management",
    color: "bg-red-500",
    duration: "6-12 months",
    complexity: "Critical",
    description: "Comprehensive management for heart failure patients",
  },
  {
    id: "arrhythmias",
    icon: Heart,
    title: "Arrhythmias Management",
    color: "bg-red-500",
    duration: "24-48 hours",
    complexity: "Critical",
    description: "Management for patients with arrhythmias",
  },
  {
    id: "digestive",
    icon: Droplet,
    title: "Digestive Pathway",
    color: "bg-green-500",
    duration: "3-7 days",
    complexity: "Moderate",
    description: "Management for digestive system conditions",
  },
  {
    id: "ispa",
    icon: Droplet,
    title: "ISPA Pathway",
    color: "bg-green-500",
    duration: "3-7 days",
    complexity: "Moderate",
    description: "Management for ISPA conditions",
  },
];

interface ClinicalPathwaysProps {
  initialPathway?: string;
}

export function ClinicalPathways({ initialPathway }: ClinicalPathwaysProps) {
  const [selectedPathway, setSelectedPathway] = useState(initialPathway || pathways[0].id);

  // Check if specific pathway tabs are implemented
  const hasPathway = (id: string) => {
    const implemented = [
      "chest-pain", "sepsis", "stroke", "tia", "tia-emergency", "acute-vertigo", "hip-fracture", "pneumonia",
      "dengue", "typhoid", "malaria", "tuberculosis", "pulmonary-embolism", "heart-failure", "arrhythmias",
      "arrhythmia", "lethal-arrhythmia", "digestive", "digestive-disorders", "ispa"
    ];
    return implemented.includes(id);
  };

  // Map emergency/alternate IDs to actual pathway IDs
  const mapPathwayId = (id: string): string => {
    const pathwayMap: Record<string, string> = {
      "lethal-arrhythmia": "arrhythmia",
      "arrhythmias": "arrhythmia",
      "digestive-disorders": "digestive",
    };
    return pathwayMap[id] || id;
  };

  const actualPathway = mapPathwayId(selectedPathway);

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
            Evidence-Based Clinical Pathways
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Interactive algorithms for common conditions from admission to discharge
          </p>
        </motion.div>

        {!hasPathway(selectedPathway) ? (
          <Card className="p-8 bg-yellow-50 border-2 border-yellow-300">
            <div className="flex items-start gap-4">
              <AlertCircle className="size-8 text-yellow-600 flex-shrink-0" />
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Pathway Under Development</h3>
                <p className="text-gray-600 mb-4">
                  The clinical pathway for <strong>{selectedPathway}</strong> is currently being developed.
                  Please select one of the available pathways below.
                </p>
                <div className="flex flex-wrap gap-2">
                  {pathways.map(p => (
                    <Button
                      key={p.id}
                      variant="outline"
                      onClick={() => setSelectedPathway(p.id)}
                      className="border-teal-500 text-teal-700 hover:bg-teal-50"
                    >
                      {p.title}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ) : (
          <Tabs value={selectedPathway} onValueChange={setSelectedPathway} className="w-full">
            {/* Pathway Selector */}
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 h-auto bg-transparent mb-8">
              {pathways.map((pathway, index) => (
                <TabsTrigger
                  key={pathway.id}
                  value={pathway.id}
                  asChild
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card
                      className={`p-4 cursor-pointer transition-all duration-300 ${
                        selectedPathway === pathway.id
                          ? "border-2 border-teal-500 shadow-lg"
                          : "border hover:border-teal-200"
                      }`}
                    >
                      <div className={`${pathway.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                        <pathway.icon className="text-white size-6" />
                      </div>
                      <h3 className="text-gray-900 text-sm mb-2">{pathway.title}</h3>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary" className="text-xs">
                          <Clock className="size-3 mr-1" />
                          {pathway.duration}
                        </Badge>
                        <Badge
                          variant={pathway.complexity === "Critical" ? "destructive" : "outline"}
                          className="text-xs"
                        >
                          {pathway.complexity}
                        </Badge>
                      </div>
                    </Card>
                  </motion.div>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Use existing pathway components for the main 3 Indonesian diseases */}
            <TabsContent value="dengue">
              <DenguePathway />
            </TabsContent>

            <TabsContent value="typhoid">
              <TyphoidPathway />
            </TabsContent>

            <TabsContent value="malaria">
              <MalariaPathway />
            </TabsContent>

            <TabsContent value="tuberculosis">
              <TuberculosisPathway />
            </TabsContent>

            <TabsContent value="pneumonia">
              <PneumoniaPathway />
            </TabsContent>

            {/* Chest Pain / ACS - Now Implemented */}
            <TabsContent value="chest-pain">
              <ACSPathway />
            </TabsContent>

            {/* Other pathways will show "Under Development" message */}
            <TabsContent value="sepsis">
              <Card className="p-8 bg-blue-50">
                <h3 className="text-2xl mb-4">Sepsis Pathway Coming Soon</h3>
                <p>This pathway is under development.</p>
              </Card>
            </TabsContent>

            <TabsContent value="stroke">
              <TIAPathway />
            </TabsContent>

            {/* TIA can be accessed via different IDs from different entry points */}
            <TabsContent value="tia">
              <TIAPathway />
            </TabsContent>

            <TabsContent value="tia-emergency">
              <TIAPathway />
            </TabsContent>

            <TabsContent value="acute-vertigo">
              <VertigoPathway />
            </TabsContent>

            <TabsContent value="hip-fracture">
              <Card className="p-8 bg-blue-50">
                <h3 className="text-2xl mb-4">Hip Fracture Pathway Coming Soon</h3>
                <p>This pathway is under development.</p>
              </Card>
            </TabsContent>

            <TabsContent value="pulmonary-embolism">
              <PulmonaryEmbolismPathway />
            </TabsContent>

            <TabsContent value="heart-failure">
              <HeartFailurePathway />
            </TabsContent>

            <TabsContent value="arrhythmias">
              <ArrhythmiasPathway />
            </TabsContent>

            {/* Arrhythmia - can be accessed via different IDs */}
            <TabsContent value="arrhythmia">
              <ArrhythmiasPathway />
            </TabsContent>

            <TabsContent value="lethal-arrhythmia">
              <ArrhythmiasPathway />
            </TabsContent>

            <TabsContent value="digestive">
              <DigestivePathway />
            </TabsContent>

            <TabsContent value="ispa">
              <ISPAPathway />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </section>
  );
}