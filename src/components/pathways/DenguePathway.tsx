import { PathwayFlowchart } from "../PathwayFlowchart";

export function DenguePathway() {
  return (
    <PathwayFlowchart
      title="Dengue Hemorrhagic Fever (DHF/DBD) Pathway"
      description="Evidence-based management for dengue fever with focus on fluid management and plasma leakage monitoring (WHO 2009 & Indonesian Guidelines)"
      steps={[
        {
          type: "start",
          title: "Suspected Dengue",
          content: "Fever 2-7 days + clinical criteria (headache, retro-orbital pain, myalgia, rash)",
          time: "Day 0",
        },
        {
          type: "assessment",
          title: "Initial Assessment & Laboratory",
          content: "Complete clinical and laboratory evaluation to confirm dengue",
          time: "0-2 hours",
          criteria: [
            "Tourniquet test (positive if ≥20 petechiae per 2.5cm² area)",
            "NS1 antigen test (positive day 1-3) or IgM/IgG serology (day 5+)",
            "Complete blood count with platelet count",
            "Hematocrit baseline (critical for monitoring plasma leakage)",
            "Liver enzymes (AST/ALT - often elevated in dengue)",
            "Albumin level",
          ],
        },
        {
          type: "decision",
          title: "Classify Dengue Severity",
          content: "Determine if Dengue Fever (DF), DHF Grade I-II, or DHF Grade III-IV (DSS)",
          branches: [
            { 
              label: "Dengue Fever (DF)", 
              path: "df",
              description: "Mild case - outpatient management"
            },
            { 
              label: "DHF Grade I-II", 
              path: "dhf",
              description: "Moderate - hospital admission required"
            },
            { 
              label: "DHF Grade III-IV (DSS)", 
              path: "dss",
              description: "Severe shock - ICU management"
            },
          ],
        },

        // ===== DENGUE FEVER (DF) PATHWAY =====
        {
          type: "intervention",
          title: "Dengue Fever (DF) - Outpatient Management",
          content: "Supportive care with close monitoring for warning signs",
          path: "df",
          time: "Days 1-7",
          criteria: [
            "Oral fluids 2-3 L/day (encourage coconut water, ORS, fruit juices)",
            "Paracetamol 10-15 mg/kg every 6 hours for fever (max 4g/day)",
            "STRICT AVOIDANCE: No NSAIDs (aspirin, ibuprofen) - risk of bleeding",
            "STRICT AVOIDANCE: No IM injections",
            "Bed rest during febrile phase",
            "Light, easily digestible diet",
          ],
        },
        {
          type: "monitoring",
          title: "Daily Monitoring - Dengue Fever",
          content: "Close outpatient monitoring during critical phase (Days 3-7)",
          path: "df",
          time: "Daily visits or phone follow-up",
          criteria: [
            "Temperature chart (expect defervescence day 3-7)",
            "Daily CBC with platelet count",
            "Daily hematocrit monitoring",
            "Assess for WARNING SIGNS daily",
            "Urine output monitoring (patient diary)",
            "Educate patient/family on warning signs",
          ],
        },
        {
          type: "assessment",
          title: "Warning Signs Assessment",
          content: "Screen for signs requiring immediate hospitalization",
          path: "df",
          criteria: [
            "Severe abdominal pain or tenderness",
            "Persistent vomiting (unable to tolerate oral fluids)",
            "Clinical fluid accumulation (ascites, pleural effusion)",
            "Mucosal bleeding (gum bleeding, epistaxis, menorrhagia)",
            "Lethargy or restlessness",
            "Liver enlargement >2 cm below costal margin",
            "Hematocrit rising with rapid platelet drop",
          ],
        },
        {
          type: "decision",
          title: "Warning Signs Present?",
          content: "Evaluate if patient needs hospital admission",
          path: "df",
          branches: [
            { 
              label: "Yes - Warning Signs", 
              path: "warning-signs",
              description: "Admit immediately for IV fluids"
            },
            { 
              label: "No Warning Signs", 
              path: "df-continue",
              description: "Continue outpatient monitoring"
            },
          ],
        },
        {
          type: "intervention",
          title: "Immediate Hospital Admission",
          content: "Transition to DHF management protocol",
          path: "warning-signs",
          urgent: true,
          criteria: [
            "Start IV fluid therapy immediately",
            "Hourly vital signs monitoring",
            "Switch to DHF Grade I-II protocol",
          ],
        },
        {
          type: "monitoring",
          title: "Continue Outpatient Care",
          content: "Patient stable, approaching convalescence",
          path: "df-continue",
          time: "Days 6-10",
          criteria: [
            "Fever typically resolves by day 5-7",
            "Platelet count begins to rise",
            "Hematocrit stabilizing",
            "Appetite returning",
          ],
        },
        {
          type: "discharge",
          title: "Dengue Fever Recovery",
          content: "Patient recovered, discharge with follow-up",
          path: "df-continue",
          criteria: [
            "Afebrile >48 hours without antipyretics",
            "Platelet count >50,000/μL and rising",
            "Stable hematocrit",
            "Good appetite and adequate oral intake",
            "No warning signs for 24 hours",
            "Follow-up CBC in 1 week",
            "Patient educated on convalescent fatigue (may last weeks)",
          ],
        },

        // ===== DHF GRADE I-II PATHWAY =====
        {
          type: "intervention",
          title: "DHF Grade I-II - Hospital Admission",
          content: "IV fluid therapy with strict monitoring of plasma leakage",
          path: "dhf",
          urgent: true,
          time: "Immediate admission",
          criteria: [
            "Admit to dengue ward or general ward",
            "IV crystalloid (Ringer's Lactate or Normal Saline preferred)",
            "Start: 5-7 mL/kg/hour as maintenance",
            "Monitor vital signs every 1-4 hours",
            "Hematocrit every 6-12 hours",
            "Strict input-output charting",
            "Platelet transfusion NOT routinely indicated",
          ],
        },
        {
          type: "intervention",
          title: "Fluid Management Protocol",
          content: "Adjust fluids based on hematocrit trend - CRITICAL",
          path: "dhf",
          time: "First 24-48 hours",
          urgent: true,
          criteria: [
            "If Hct RISING or HIGH: Increase to 10 mL/kg/hour x 2-4 hours",
            "If Hct FALLING with clinical improvement: Reduce to 5→3→2 mL/kg/hour",
            "If Hct FALLING with shock signs: Treat as DSS (bolus therapy)",
            "Reassess every 2-4 hours based on clinical response",
            "Goal: Maintain stable hematocrit, adequate perfusion",
          ],
        },
        {
          type: "monitoring",
          title: "Critical Phase Monitoring (24-72h)",
          content: "Intensive monitoring for plasma leakage and progression",
          path: "dhf",
          time: "24-72 hours",
          urgent: true,
          criteria: [
            "Vital signs Q1-4h (watch for NARROWING pulse pressure <20 mmHg)",
            "Urine output >0.5 mL/kg/hour (sign of adequate perfusion)",
            "Hematocrit Q6-12h",
            "Platelet count daily",
            "Abdominal girth measurement if ascites suspected",
            "CXR if pleural effusion suspected",
            "Serial physical exam for fluid accumulation",
          ],
        },
        {
          type: "decision",
          title: "Signs of Shock or Severe Plasma Leakage?",
          content: "Assess for progression to Dengue Shock Syndrome",
          path: "dhf",
          branches: [
            { 
              label: "Yes - Progressing to DSS", 
              path: "dss-transition",
              description: "Emergency escalation required"
            },
            { 
              label: "No - Stable DHF", 
              path: "dhf-stable",
              description: "Continue current management"
            },
          ],
        },
        {
          type: "intervention",
          title: "Emergency DSS Protocol",
          content: "Immediate escalation to shock management",
          path: "dss-transition",
          urgent: true,
          criteria: [
            "Call for senior physician/intensivist",
            "Transfer to ICU if available",
            "Start fluid bolus: 10-20 mL/kg over 15-30 minutes",
            "Follow DSS protocol below",
          ],
        },
        {
          type: "monitoring",
          title: "Recovery Phase - DHF",
          content: "Plasma re-absorption begins, gradual fluid tapering",
          path: "dhf-stable",
          time: "Days 6-10",
          criteria: [
            "Hematocrit begins to DECREASE (good sign - plasma re-entering vessels)",
            "Urine output increases significantly",
            "Platelet count starts rising",
            "Appetite returns",
            "Diuresis phase (watch for fluid overload)",
            "Gradually reduce IV fluids as tolerated",
          ],
        },
        {
          type: "intervention",
          title: "Fluid Tapering Protocol",
          content: "Careful reduction of IV fluids to prevent overload",
          path: "dhf-stable",
          time: "24-48 hours",
          criteria: [
            "Reduce IV to 5 mL/kg/hr → 3 mL/kg/hr → 2 mL/kg/hr",
            "Switch to oral fluids when tolerating well",
            "Monitor for signs of fluid overload (dyspnea, tachycardia)",
            "Diuretics rarely needed unless pulmonary edema",
            "Monitor weight daily",
          ],
        },
        {
          type: "discharge",
          title: "DHF Discharge Criteria",
          content: "Patient recovered, safe for discharge",
          criteria: [
            "Afebrile >48 hours without antipyretics",
            "Platelet count >50,000/μL and rising trend",
            "Stable hematocrit (typically lower than admission)",
            "Good appetite and adequate oral intake",
            "No respiratory distress",
            "Adequate urine output",
            "No new warning signs",
            "Follow-up CBC in 1 week",
            "Return precautions given to patient/family",
          ],
        },

        // ===== DENGUE SHOCK SYNDROME (DSS) - GRADE III-IV PATHWAY =====
        {
          type: "intervention",
          title: "DSS - Immediate Resuscitation",
          content: "Emergency fluid resuscitation for shock - LIFE SAVING",
          path: "dss",
          urgent: true,
          time: "First 15-30 minutes",
          criteria: [
            "Recognition: Cold extremities, weak pulse, narrow pulse pressure <20 mmHg, or hypotension",
            "Crystalloid BOLUS: 10-20 mL/kg over 15-30 minutes",
            "Oxygen supplementation: Maintain SpO₂ >92%",
            "Elevate legs",
            "Keep patient warm",
            "Urgent ICU transfer if available",
            "Senior physician at bedside",
          ],
        },
        {
          type: "assessment",
          title: "Reassess After Initial Bolus",
          content: "Evaluate response to initial fluid resuscitation",
          path: "dss",
          time: "After 15-30 minutes",
          urgent: true,
          criteria: [
            "Check pulse: stronger?",
            "Check pulse pressure: widening?",
            "Check capillary refill: improving?",
            "Check urine output: present?",
            "Check consciousness: improving?",
            "Check extremities: warming up?",
          ],
        },
        {
          type: "decision",
          title: "Response to Initial Bolus?",
          content: "Did patient improve with first crystalloid bolus?",
          path: "dss",
          branches: [
            { 
              label: "Yes - Improving", 
              path: "dss-improving",
              description: "Reduce fluids, continue monitoring"
            },
            { 
              label: "No - Persistent Shock", 
              path: "refractory-shock",
              description: "Escalate to colloid therapy"
            },
          ],
        },
        {
          type: "intervention",
          title: "Continued Stabilization",
          content: "Reduce fluids gradually, continue monitoring",
          path: "dss-improving",
          time: "Next 2-4 hours",
          criteria: [
            "Reduce to 10 mL/kg/hour for 1-2 hours",
            "Then reduce to 5-7 mL/kg/hour if stable",
            "Continue strict monitoring",
            "Hematocrit Q4-6 hours",
            "May need SECOND bolus if deteriorates",
          ],
        },
        {
          type: "intervention",
          title: "Refractory Shock - Colloid Therapy",
          content: "Second-line therapy for persistent shock",
          path: "refractory-shock",
          urgent: true,
          time: "Immediately",
          criteria: [
            "Repeat crystalloid bolus: 10-20 mL/kg over 30-60 min FIRST",
            "If STILL no response: Start COLLOID (Dextran 40 or Gelatin)",
            "Colloid dose: 10-20 mL/kg over 30-60 minutes",
            "MAXIMUM colloid: 30 mL/kg per 24 hours",
            "ICU admission MANDATORY",
            "Consider invasive monitoring (arterial line, CVP)",
          ],
        },
        {
          type: "decision",
          title: "Response to Colloid?",
          content: "Reassess after colloid administration",
          path: "refractory-shock",
          urgent: true,
          branches: [
            { 
              label: "Yes - Stabilizing", 
              path: "dss-stabilizing",
              description: "Begin de-escalation"
            },
            { 
              label: "No - Profound Shock", 
              path: "profound-shock",
              description: "Blood products + ICU"
            },
          ],
        },
        {
          type: "intervention",
          title: "Profound Shock - Blood Products",
          content: "Third-line therapy for life-threatening shock",
          path: "profound-shock",
          urgent: true,
          criteria: [
            "Check hematocrit: If Hct >50% despite fluids → Probable bleeding",
            "Fresh Whole Blood 10 mL/kg OR Packed Red Cells 10 mL/kg",
            "If platelets <10,000/μL with active bleeding: Platelet transfusion",
            "If coagulopathy (PT/PTT prolonged): Fresh Frozen Plasma",
            "Inotropic support: Dopamine or epinephrine if fluid-refractory",
            "Consider occult bleeding (GI, retroperitoneal)",
          ],
        },
        {
          type: "monitoring",
          title: "ICU Intensive Monitoring",
          content: "Critical care for severe DSS",
          path: "profound-shock",
          time: "48-96 hours",
          urgent: true,
          criteria: [
            "Invasive blood pressure monitoring (arterial line)",
            "Central venous pressure (CVP) monitoring",
            "Hourly urine output via Foley catheter",
            "Arterial blood gas monitoring",
            "Continuous cardiac monitoring",
            "Serial hematocrit Q4 hours",
            "Watch for complications: ARDS, encephalopathy, hepatic failure",
            "Correct acidosis (pH <7.2 may need bicarbonate)",
          ],
        },
        {
          type: "intervention",
          title: "Stabilization and De-escalation",
          content: "Gradual reduction of support as patient improves",
          path: "dss-stabilizing",
          time: "24-72 hours",
          criteria: [
            "Reduce IV fluids step-wise: 10→7→5→3 mL/kg/hr",
            "Monitor for fluid overload (pulmonary edema, pleural effusion)",
            "Serial CXR if respiratory symptoms",
            "Furosemide 1 mg/kg if fluid overload",
            "Watch for rebound shock (rare)",
            "Continue monitoring hematocrit trend",
          ],
        },
        {
          type: "monitoring",
          title: "Recovery Phase - Post DSS",
          content: "Plasma re-absorption and recovery",
          time: "Days 7-14",
          criteria: [
            "Marked diuresis expected (good sign)",
            "Hematocrit normalizes or falls below baseline",
            "Platelet count rises rapidly",
            "Appetite returns",
            "Switch to oral fluids when tolerating",
            "Monitor for late complications",
          ],
        },
        {
          type: "discharge",
          title: "DSS Recovery - Discharge",
          content: "Patient survived critical phase, ready for discharge",
          criteria: [
            "Afebrile >48 hours",
            "Off IV fluids >24 hours",
            "Platelet count >50,000/μL and rising",
            "Hematocrit stable",
            "No respiratory distress or fluid overload",
            "Adequate oral intake",
            "No organ dysfunction",
            "Follow-up in 1 week for CBC",
            "Cardiology follow-up if had myocarditis",
            "Patient/family education on convalescent care",
          ],
        },
      ]}
    />
  );
}