import { PathwayFlowchart } from "../PathwayFlowchart";

export function PneumoniaPathway() {
  return (
    <PathwayFlowchart
      title="Community-Acquired Pneumonia (CAP) Pathway"
      description="Evidence-based pneumonia management using CURB-65 and PSI scoring (Indonesian Respiratory Society Guidelines 2020, ATS/IDSA)"
      steps={[
        {
          type: "start",
          title: "Suspected Pneumonia",
          content: "Acute respiratory symptoms + fever + focal chest signs or radiographic infiltrate",
          time: "Day 0 - Presentation",
        },
        {
          type: "assessment",
          title: "Initial Assessment & Diagnostics",
          content: "Confirm pneumonia diagnosis and assess severity",
          time: "0-4 hours",
          urgent: true,
          criteria: [
            "Symptoms: Cough (productive/non-productive), fever, dyspnea, pleuritic chest pain",
            "Physical exam: Tachypnea, crackles, bronchial breathing, dullness to percussion",
            "Vital signs: HR, RR, BP, O2 saturation, temperature",
            "Chest X-ray (PA + lateral): Confirm infiltrate/consolidation",
            "Pulse oximetry: SpO2 on room air",
            "If hospitalized: Blood cultures x2 (before antibiotics), sputum culture/Gram stain",
            "Labs: CBC (WBC count), CRP, metabolic panel, creatinine, glucose",
            "Consider: Urine antigen for Legionella/Pneumococcus if severe",
          ],
        },
        {
          type: "assessment",
          title: "Calculate CURB-65 Severity Score",
          content: "Validated tool to assess pneumonia severity and guide disposition",
          criteria: [
            "C - Confusion: New onset altered mental status (1 point)",
            "U - Urea: BUN >20 mg/dL or >7 mmol/L (1 point)",
            "R - Respiratory rate: ≥30 breaths/min (1 point)",
            "B - Blood pressure: SBP <90 OR DBP ≤60 mmHg (1 point)",
            "65 - Age ≥65 years (1 point)",
            "Total score: 0-5 points",
            "Score 0-1: Low risk (outpatient), Score 2: Moderate (consider admission), Score 3-5: Severe (ICU consider)",
          ],
        },
        {
          type: "decision",
          title: "CURB-65 Score & Severity Assessment",
          content: "Determine treatment location based on severity",
          branches: [
            {
              label: "CURB-65 0-1 (Mild)",
              path: "outpatient",
              description: "Outpatient oral antibiotics",
            },
            {
              label: "CURB-65 2 (Moderate)",
              path: "inpatient-ward",
              description: "Hospital admission - general ward",
            },
            {
              label: "CURB-65 3-5 OR Severe Features",
              path: "icu",
              description: "ICU admission",
            },
          ],
        },

        // ===== OUTPATIENT PATHWAY (MILD) =====
        {
          type: "intervention",
          title: "Outpatient Antibiotic Therapy",
          content: "Oral antibiotics for uncomplicated CAP",
          path: "outpatient",
          time: "5-7 days",
          criteria: [
            "FIRST LINE (no comorbidities): Amoxicillin 1g PO TID x 5-7 days",
            "ALTERNATIVE: Amoxicillin-clavulanate 875/125mg PO BID x 5-7 days",
            "If ATYPICAL pathogen suspected (Mycoplasma, Chlamydia): ADD Azithromycin 500mg PO day 1, then 250mg x 4 days",
            "If PENICILLIN ALLERGIC: Levofloxacin 750mg PO OD x 5 days OR Moxifloxacin 400mg PO OD x 5 days",
            "Supportive care: Paracetamol for fever, adequate hydration, rest",
            "No routine CXR follow-up needed if improving",
          ],
        },
        {
          type: "monitoring",
          title: "Outpatient Monitoring",
          content: "Follow-up to ensure clinical improvement",
          path: "outpatient",
          time: "Days 1-7",
          criteria: [
            "Phone follow-up or visit at day 3: Check for clinical improvement",
            "Expected improvement: Fever subsides by day 3-4, cough improves by 5-7 days",
            "Patient education: Complete full antibiotic course",
            "Red flags: Return immediately if worsening dyspnea, high fever persists, confusion",
            "Follow-up visit at 7 days or PRN",
          ],
        },
        {
          type: "decision",
          title: "Clinical Improvement by Day 3?",
          content: "Assess treatment response",
          path: "outpatient",
          branches: [
            {
              label: "Yes - Improving",
              path: "outpatient-recovery",
              description: "Continue treatment, expect recovery",
            },
            {
              label: "No - Worsening or No Improvement",
              path: "treatment-failure-outpatient",
              description: "Hospital admission required",
            },
          ],
        },
        {
          type: "intervention",
          title: "Treatment Failure - Hospital Admission",
          content: "Failed outpatient therapy, escalate care",
          path: "treatment-failure-outpatient",
          urgent: true,
          criteria: [
            "Admit to hospital",
            "Repeat chest X-ray: Worsening infiltrate? Complications?",
            "Blood cultures, sputum culture",
            "Switch to IV antibiotics (see inpatient regimen below)",
            "Consider: Resistant organism, complicated pneumonia (empyema, abscess), alternative diagnosis",
          ],
        },
        {
          type: "discharge",
          title: "Outpatient CAP - Recovered",
          content: "Successful outpatient treatment",
          path: "outpatient-recovery",
          criteria: [
            "Completed 5-7 days antibiotics",
            "Afebrile, cough improving",
            "No dyspnea at rest",
            "Follow-up CXR in 6 weeks if: >50yo, smoker, or persistent symptoms (rule out lung cancer)",
            "Return to work when feeling well",
            "Pneumococcal vaccine if ≥65yo or chronic disease",
            "Annual influenza vaccine recommended",
          ],
        },

        // ===== INPATIENT WARD PATHWAY (MODERATE) =====
        {
          type: "intervention",
          title: "Hospital Admission - IV Antibiotics",
          content: "Inpatient management for moderate CAP",
          path: "inpatient-ward",
          time: "5-7 days hospitalization",
          urgent: true,
          criteria: [
            "Admit to general ward",
            "FIRST LINE: Ceftriaxone 2g IV OD OR Cefotaxime 1-2g IV Q8h",
            "PLUS Azithromycin 500mg IV OD x 3 days (for atypical coverage), then consider oral",
            "ALTERNATIVE: Ampicillin-sulbactam 1.5-3g IV Q6h + Azithromycin",
            "If PENICILLIN ALLERGIC: Levofloxacin 750mg IV OD OR Moxifloxacin 400mg IV OD (monotherapy)",
            "Oxygen therapy: Target SpO2 >90-92% (nasal cannula or mask)",
            "IV fluids if dehydrated",
            "Antipyretics, analgesia PRN",
          ],
        },
        {
          type: "monitoring",
          title: "Inpatient Ward Monitoring",
          content: "Daily assessment for improvement and complications",
          path: "inpatient-ward",
          time: "Daily",
          criteria: [
            "Vital signs Q4-6h: Temperature, HR, RR, BP, SpO2",
            "Daily physical exam: Lung auscultation, work of breathing",
            "Daily labs: Not routine, but CBC if concern for worsening",
            "Clinical stability criteria: Temp <37.8°C, HR <100, RR <24, SBP >90, SpO2 >90%, tolerating orals",
            "Expect improvement by 48-72 hours",
            "Wean oxygen as SpO2 improves",
          ],
        },
        {
          type: "decision",
          title: "Clinical Stability Achieved?",
          content: "Can patient be switched to oral and discharged?",
          path: "inpatient-ward",
          branches: [
            {
              label: "Yes - Stable for Discharge",
              path: "step-down-oral",
              description: "Switch to oral, discharge planning",
            },
            {
              label: "No - Deteriorating",
              path: "escalate-to-icu",
              description: "ICU transfer",
            },
          ],
        },
        {
          type: "intervention",
          title: "Switch to Oral Antibiotics",
          content: "Step down therapy when clinically stable",
          path: "step-down-oral",
          time: "Complete 5-7 days total",
          criteria: [
            "Switch criteria met (see above)",
            "Oral options: Amoxicillin-clavulanate 875/125mg PO BID OR Levofloxacin 750mg PO OD",
            "Complete TOTAL 5-7 days of therapy (IV + oral combined)",
            "Discharge planning: Arrange follow-up, prescriptions, patient education",
          ],
        },
        {
          type: "discharge",
          title: "Inpatient CAP - Discharged",
          content: "Recovered, safe for home",
          path: "step-down-oral",
          criteria: [
            "Clinically stable >24 hours",
            "Tolerating oral meds and diet",
            "Off oxygen or on minimal O2 (if chronic lung disease)",
            "Complete oral antibiotics at home to total 5-7 days",
            "Follow-up in 1-2 weeks",
            "CXR in 6 weeks if >50yo or smoker",
            "Pneumococcal and influenza vaccines",
          ],
        },

        // ===== ICU PATHWAY (SEVERE) =====
        {
          type: "intervention",
          title: "ICU Admission - Severe CAP",
          content: "Immediate ICU management for severe pneumonia",
          path: "icu",
          urgent: true,
          time: "Within 1 hour",
          criteria: [
            "ICU admission immediately",
            "BROAD-SPECTRUM IV antibiotics (within 1 hour): Ceftriaxone 2g IV OD + Azithromycin 500mg IV OD",
            "If SHOCK or ICU admission: ADD Vancomycin 15-20mg/kg IV Q8-12h OR Linezolid 600mg IV Q12h (MRSA coverage)",
            "If Pseudomonas risk (bronchiectasis, prior isolation): Piperacillin-tazobactam 4.5g IV Q6h OR Cefepime 2g IV Q8h",
            "Aggressive fluid resuscitation if septic shock: Crystalloid 30mL/kg bolus",
            "High-flow oxygen or mechanical ventilation as needed",
            "Consider non-invasive ventilation (BiPAP) if hypoxemic",
          ],
        },
        {
          type: "assessment",
          title: "Assess for Septic Shock",
          content: "Identify and manage sepsis-induced hypotension",
          path: "icu",
          urgent: true,
          criteria: [
            "Septic shock definition: Hypotension requiring vasopressors (MAP ≥65) + Lactate >2 despite adequate fluids",
            "Lactate measurement: Initial and recheck Q2-4h",
            "Blood cultures x2 BEFORE antibiotics (but don't delay antibiotics)",
            "Start vasopressors if hypotensive after 30mL/kg crystalloid: Norepinephrine first line",
            "Central line placement for CVP monitoring and vasopressor infusion",
            "Arterial line for continuous BP monitoring",
          ],
        },
        {
          type: "decision",
          title: "Respiratory Failure Present?",
          content: "Determine need for mechanical ventilation",
          path: "icu",
          urgent: true,
          branches: [
            {
              label: "Yes - Intubate",
              path: "mechanical-ventilation",
              description: "Severe hypoxemia or work of breathing",
            },
            {
              label: "No - High-Flow O2 / NIV",
              path: "non-invasive",
              description: "HFNC or BiPAP trial",
            },
          ],
        },

        // MECHANICAL VENTILATION PATHWAY
        {
          type: "intervention",
          title: "Mechanical Ventilation - ARDS Protocol",
          content: "Intubation and lung-protective ventilation",
          path: "mechanical-ventilation",
          urgent: true,
          criteria: [
            "Intubation indications: SpO2 <90% despite high-flow O2, severe tachypnea (RR >35), exhaustion, altered mental status",
            "Lung-protective ventilation: Tidal volume 6-8 mL/kg ideal body weight",
            "PEEP titration: Start 5-10 cmH2O, titrate based on oxygenation",
            "Target plateau pressure <30 cmH2O",
            "Permissive hypercapnia acceptable (pH >7.25)",
            "Proning if severe ARDS (PaO2/FiO2 <150)",
            "Sedation: Minimize, daily sedation vacations",
            "DVT prophylaxis, stress ulcer prophylaxis",
          ],
        },
        {
          type: "monitoring",
          title: "Ventilator Monitoring & Weaning",
          content: "Daily assessment for extubation readiness",
          path: "mechanical-ventilation",
          urgent: true,
          time: "Days 3-14",
          criteria: [
            "Daily spontaneous breathing trial (SBT) if: Improving CXR, FiO2 ≤40%, PEEP ≤8, hemodynamically stable",
            "ABG monitoring: Ensure adequate oxygenation and ventilation",
            "Chest physiotherapy, suctioning",
            "Monitor for VAP (ventilator-associated pneumonia): New infiltrate + fever + purulent secretions after 48h",
            "If VAP suspected: Bronchoscopy with BAL, broaden antibiotics",
            "Tracheostomy if prolonged ventilation expected (>14 days)",
          ],
        },

        // NON-INVASIVE PATHWAY
        {
          type: "intervention",
          title: "High-Flow Nasal Cannula / NIV Trial",
          content: "Non-invasive respiratory support",
          path: "non-invasive",
          urgent: true,
          criteria: [
            "High-flow nasal cannula (HFNC): 40-60 L/min, FiO2 titrated to SpO2 >90%",
            "OR BiPAP: IPAP 12-20, EPAP 5-10 cmH2O",
            "Close monitoring: If worsening after 1-2 hours → intubate (don't delay)",
            "Success criteria: RR decreasing, SpO2 >90%, patient comfortable",
            "Failure criteria: Persistent tachypnea, worsening hypoxemia, exhaustion → intubate",
          ],
        },

        // ICU MONITORING
        {
          type: "monitoring",
          title: "ICU Daily Monitoring - Severe CAP",
          content: "Comprehensive critical care monitoring",
          path: "non-invasive",
          urgent: true,
          time: "Daily assessment",
          criteria: [
            "Vital signs continuous monitoring",
            "Daily CXR (assess infiltrate progression, complications)",
            "Daily labs: CBC, metabolic panel, LFTs, coagulation if septic",
            "Procalcitonin to guide antibiotic duration (optional)",
            "Blood cultures if persistent fever after 72h",
            "Urine output monitoring (Foley catheter)",
            "Nutrition: Enteral feeding preferred, start within 24-48h",
            "Early mobilization as tolerated",
          ],
        },
        {
          type: "decision",
          title: "Improvement After 72 Hours?",
          content: "Assess response to ICU treatment",
          path: "non-invasive",
          branches: [
            {
              label: "Yes - Improving",
              path: "icu-step-down",
              description: "Transfer to ward",
            },
            {
              label: "No - Complications/Failure",
              path: "complicated-pneumonia",
              description: "Further workup needed",
            },
          ],
        },

        // COMPLICATED PNEUMONIA
        {
          type: "assessment",
          title: "Identify Complications",
          content: "Rule out empyema, abscess, or treatment failure",
          path: "complicated-pneumonia",
          urgent: true,
          criteria: [
            "Chest CT with contrast: Better delineation of complications",
            "Empyema: Pleural effusion with pus - needs drainage (chest tube)",
            "Lung abscess: Cavitation with air-fluid level - prolonged antibiotics ± drainage",
            "Necrotizing pneumonia: Extensive necrosis - may need surgery",
            "MRSA pneumonia: Cavitary lesions, hemoptysis - ensure vancomycin/linezolid",
            "Fungal pneumonia: Immunocompromised, HIV - consider Aspergillus, PCP",
            "Wrong organism coverage: Review cultures, adjust antibiotics",
          ],
        },
        {
          type: "intervention",
          title: "Manage Complications",
          content: "Specific interventions for complicated pneumonia",
          path: "complicated-pneumonia",
          urgent: true,
          criteria: [
            "EMPYEMA: Chest tube drainage (pigtail or large-bore), consider VATS if loculated, prolonged IV antibiotics (2-3 weeks)",
            "LUNG ABSCESS: Prolonged antibiotics (4-6 weeks), add Metronidazole or Clindamycin for anaerobes, percutaneous drainage if large",
            "NECROTIZING PNEUMONIA: Surgery consultation, video-assisted thoracoscopic surgery (VATS) or thoracotomy",
            "Adjust antibiotics based on culture results and response",
          ],
        },

        // ICU STEP DOWN
        {
          type: "intervention",
          title: "ICU Step-Down to Ward",
          content: "Patient stable for transfer",
          path: "icu-step-down",
          criteria: [
            "Off vasopressors >24 hours",
            "Stable on room air or minimal O2",
            "Extubated or on minimal NIV",
            "Hemodynamically stable",
            "Transfer to general ward",
            "Continue IV or switch to oral antibiotics",
            "Complete 7-10 days total antibiotics (may extend to 14 days if severe)",
          ],
        },
        {
          type: "discharge",
          title: "Severe CAP - ICU Survivor",
          content: "Recovered from severe pneumonia",
          path: "icu-step-down",
          criteria: [
            "Completed antibiotic course (7-14 days)",
            "Off oxygen or back to baseline O2 (if chronic lung disease)",
            "Tolerating orals",
            "Follow-up in 1 week",
            "CXR in 6 weeks mandatory (ensure resolution, rule out underlying malignancy)",
            "Rehabilitation may be needed (post-ICU weakness)",
            "Pneumococcal and influenza vaccines",
            "Pulmonology follow-up if prolonged course or complications",
          ],
        },

        // ESCALATE FROM WARD TO ICU
        {
          type: "intervention",
          title: "Escalate Ward Patient to ICU",
          content: "Deterioration on general ward",
          path: "escalate-to-icu",
          urgent: true,
          criteria: [
            "ICU transfer immediately",
            "Worsening hypoxemia despite oxygen",
            "New septic shock or hemodynamic instability",
            "Altered mental status",
            "Follow severe CAP pathway above",
          ],
        },
      ]}
    />
  );
}
