import { motion } from "motion/react";
import { useState } from "react";
import {
  UserPlus,
  Stethoscope,
  Activity,
  Pill,
  HeartPulse,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Card } from "./ui/card";

const pathwaySteps = [
  {
    icon: UserPlus,
    title: "Admission",
    description: "Patient intake and initial assessment",
    color: "bg-teal-500",
  },
  {
    icon: Stethoscope,
    title: "Diagnosis",
    description: "Clinical evaluation and testing",
    color: "bg-cyan-500",
  },
  {
    icon: Activity,
    title: "Treatment Plan",
    description: "Evidence-based care protocol",
    color: "bg-blue-500",
  },
  {
    icon: Pill,
    title: "Intervention",
    description: "Medical procedures and medication",
    color: "bg-teal-600",
  },
  {
    icon: HeartPulse,
    title: "Monitoring",
    description: "Continuous patient observation",
    color: "bg-cyan-600",
  },
  {
    icon: CheckCircle2,
    title: "Discharge",
    description: "Recovery confirmation and release",
    color: "bg-green-600",
  },
];

export function PathwaySection() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-cyan-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal-600 text-white px-4 py-2 rounded-full text-sm mb-4">
            Patient Journey
          </span>
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Clinical Pathway Algorithm
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            A systematic approach from admission to discharge
          </p>
        </motion.div>

        {/* Desktop Timeline View */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2" />
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-teal-500 to-green-500 -translate-y-1/2"
            />

            {/* Steps */}
            <div className="relative grid grid-cols-6 gap-4">
              {pathwaySteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                  className="relative"
                >
                  <div className="flex flex-col items-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 cursor-pointer shadow-lg z-10 relative`}
                    >
                      <step.icon className="text-white size-8" />
                    </motion.div>
                    <Card
                      className={`p-4 text-center transition-all duration-300 ${
                        activeStep === index
                          ? "shadow-xl scale-105 border-teal-300 border-2"
                          : "shadow-md"
                      }`}
                    >
                      <h3 className="text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </Card>
                  </div>
                  {index < pathwaySteps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.5 }}
                      className="absolute top-8 -right-2 z-20"
                    >
                      <ArrowRight className="text-teal-500 size-6" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical View */}
        <div className="lg:hidden space-y-4">
          {pathwaySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className={`${step.color} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}>
                    <step.icon className="text-white size-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                  {index < pathwaySteps.length - 1 && (
                    <ArrowRight className="text-teal-500 size-5 rotate-90 flex-shrink-0" />
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
