import { PathwayFlowchart } from "../PathwayFlowchart";

export function ACSPathway() {
  return (
    <PathwayFlowchart
      title="Acute Coronary Syndrome (ACS) Comprehensive Pathway"
      description="Evidence-based management for ACS including STEMI, NSTEMI, and Unstable Angina - ESC 2023 Guidelines adapted for Indonesian practice with telecardiology integration"
      steps={[
        {
          type: "start",
          title: "Suspected ACS - Chest Pain/Discomfort",
          content: "Patient presents with chest pain/discomfort or anginal equivalent symptoms",
          time: "Time Zero (T0)",
          urgent: true,
        },
        {
          type: "assessment",
          title: "IMMEDIATE Initial Assessment",
          content: "Rapid evaluation and stabilization within first 10 minutes",
          time: "0-10 minutes",
          urgent: true,
          criteria: [
            "12-lead ECG performed and interpreted within 10 minutes of first medical contact (FMC)",
            "Vital signs: BP both arms, HR, RR, SpO2, temperature",
            "IV access established (preferably 2 large bore)",
            "Continuous cardiac monitoring initiated",
            "Oxygen if SpO2 <90% (target 90-95%, avoid hyperoxia)",
            "Brief focused history: OPQRST (Onset, Provocation, Quality, Radiation, Severity, Time)",
            "Risk factors assessment: DM, HTN, smoking, family history, dyslipidemia",
            "Contraindications to fibrinolysis checked if STEMI suspected",
          ],
        },
        {
          type: "intervention",
          title: "Initial Medical Therapy",
          content: "Start evidence-based pharmacotherapy immediately while awaiting diagnosis",
          time: "Within 10 minutes",
          urgent: true,
          criteria: [
            "Aspirin 160-325 mg chewed (unless true allergy) - MANDATORY",
            "Sublingual nitroglycerin 0.4-0.6 mg (if BP >90 mmHg, avoid if RV infarct suspected)",
            "Morphine 2-4 mg IV (only if severe pain, use cautiously - may mask symptoms)",
            "P2Y12 inhibitor loading: Ticagrelor 180mg OR Clopidogrel 300-600mg (Ticagrelor preferred)",
            "Anticoagulation: Enoxaparin 1 mg/kg SC OR UFH 60 U/kg bolus (max 4000U) then 12 U/kg/hr",
            "Atorvastatin 80 mg loading dose (high-intensity statin)",
            "Beta-blocker (if no contraindication): Metoprolol 25-50 mg oral within 24 hours",
          ],
        },
        {
          type: "assessment",
          title: "Laboratory Investigations",
          content: "Comprehensive blood work for diagnosis and risk stratification",
          time: "STAT (as soon as possible)",
          criteria: [
            "High-sensitivity Troponin T/I (hs-cTn) - CRITICAL FOR DIAGNOSIS",
            "Serial troponins: 0hr, 1hr (if hs-cTn), or 0hr, 3hr, 6hr (conventional troponin)",
            "Complete Blood Count (CBC): baseline Hb, platelet (for antiplatelet therapy)",
            "Renal function: Creatinine, eGFR (for contrast procedures, drug dosing)",
            "Electrolytes: K, Na, Mg (correct if abnormal)",
            "Coagulation profile: PT, aPTT (if on anticoagulation or planning fibrinolysis)",
            "Fasting lipid profile (within 24 hours if not done)",
            "HbA1c (assess diabetic status)",
            "BNP/NT-proBNP (if heart failure suspected)",
          ],
        },
        {
          type: "decision",
          title: "ECG Classification - Critical Decision Point",
          content: "Classify based on 12-lead ECG findings - determines immediate treatment strategy",
          urgent: true,
          branches: [
            {
              label: "ST-Elevation MI (STEMI)",
              path: "stemi",
              description: "≥1mm ST elevation in 2 contiguous leads, OR new LBBB, OR posterior MI"
            },
            {
              label: "NSTEMI/Unstable Angina",
              path: "nsteacs",
              description: "ST depression, T wave inversion, or non-diagnostic ECG with positive troponin"
            },
            {
              label: "Non-Cardiac/Low Risk",
              path: "lowrisk",
              description: "Normal ECG, negative troponins, alternative diagnosis suspected"
            },
          ],
        },

        // ============ STEMI PATHWAY ============
        {
          type: "assessment",
          title: "STEMI CONFIRMED - Activate STEMI Protocol",
          content: "Time-critical pathway activated - every minute matters (Golden Hour)",
          path: "stemi",
          time: "Immediate activation",
          urgent: true,
          criteria: [
            "Call cardiology/cath lab team immediately (or activate iSTEMI telecardiology if available)",
            "Notify receiving hospital if transfer needed",
            "Document symptom onset time and FMC time precisely",
            "Assess for cardiogenic shock: SBP <90, cold extremities, altered mental status",
            "Check killip classification (I-IV for heart failure severity)",
            "Confirm no absolute contraindications to reperfusion",
            "Inform patient/family about PCI vs fibrinolysis",
          ],
        },
        {
          type: "decision",
          title: "STEMI Reperfusion Strategy - TIME CRITICAL",
          content: "Choose reperfusion based on PCI availability and time from symptom onset",
          path: "stemi",
          urgent: true,
          branches: [
            {
              label: "Primary PCI Available",
              path: "stemi-pci",
              description: "PCI-capable center, target door-to-balloon <90 minutes"
            },
            {
              label: "Transfer for PCI",
              path: "stemi-transfer",
              description: "Transfer to PCI center if FMC-to-device time <120 minutes achievable"
            },
            {
              label: "Fibrinolysis",
              path: "stemi-fibrinolysis",
              description: "If PCI not available within 120 min, door-to-needle <30 minutes"
            },
          ],
        },

        // --- STEMI - Primary PCI Pathway ---
        {
          type: "intervention",
          title: "Primary PCI Preparation",
          content: "Prepare for immediate cardiac catheterization and intervention",
          path: "stemi-pci",
          time: "Target: Door-to-Balloon <90 minutes from FMC",
          urgent: true,
          criteria: [
            "Enhanced P2Y12 inhibitor: Ticagrelor 180mg or Prasugrel 60mg (if age <75, weight >60kg, no stroke history)",
            "Anticoagulation: Bivalirudin preferred OR Enoxaparin 0.5 mg/kg IV OR UFH 70-100 U/kg bolus",
            "DO NOT delay PCI for additional medications",
            "Radial access preferred over femoral (lower bleeding risk)",
            "Obtain informed consent (if time permits, but don't delay)",
            "Prepare for possible mechanical circulatory support if shock present",
            "Consider aspiration thrombectomy only if large thrombus burden",
          ],
        },
        {
          type: "intervention",
          title: "Primary PCI Procedure & Immediate Post-PCI",
          content: "Percutaneous coronary intervention with stent placement",
          path: "stemi-pci",
          time: "During and immediately after PCI",
          criteria: [
            "Culprit lesion identification and treatment (drug-eluting stent preferred)",
            "TIMI flow grade assessment post-procedure (target TIMI 3)",
            "Complete revascularization decision: immediate vs staged for multivessel disease",
            "Vascular access site management: hemostasis achieved",
            "Transfer to CCU/ICU for monitoring",
            "Continue DAPT: Aspirin 100mg daily + Ticagrelor 90mg BID (or Prasugrel 10mg daily)",
            "Monitor for reperfusion arrhythmias",
            "Serial ECGs to assess ST resolution (>50% is good)",
          ],
        },
        {
          type: "monitoring",
          title: "Post-PCI Monitoring & Stabilization",
          content: "Intensive monitoring in CCU for complications",
          path: "stemi-pci",
          time: "First 24-48 hours",
          criteria: [
            "Continuous telemetry monitoring for arrhythmias",
            "Serial troponins (peak usually 12-24 hrs, trend down indicates no ongoing ischemia)",
            "Echocardiography within 24 hours (assess LV function, complications)",
            "Monitor for: reinfarction, heart failure, mechanical complications, bleeding",
            "Strict BP control: target <140/90 mmHg (avoid hypotension)",
            "Glycemic control: target glucose 140-180 mg/dL in acute phase",
            "Early mobilization: sit in chair day 1 if stable, ambulate day 2",
            "Patient education: disease, medications, lifestyle modifications",
          ],
        },

        // --- STEMI - Transfer for PCI Pathway ---
        {
          type: "intervention",
          title: "Organize Transfer for Primary PCI",
          content: "Rapid transfer to PCI-capable center via telecardiology network",
          path: "stemi-transfer",
          time: "Target: FMC-to-Device <120 minutes",
          urgent: true,
          criteria: [
            "Activate iSTEMI or local STEMI network immediately",
            "Direct communication between sending and receiving physicians",
            "Pre-register patient at receiving cath lab",
            "Arrange ambulance with paramedic/nurse escort",
            "Ensure portable monitor, defibrillator, oxygen available during transfer",
            "Give full loading doses of DAPT and anticoagulation before transfer",
            "Send copies of ECG, labs, and medical records with patient",
            "Continuous monitoring during transport with direct communication capability",
          ],
        },
        {
          type: "monitoring",
          title: "During Transfer - High-Risk Period",
          content: "Maintain stability and manage complications during transport",
          path: "stemi-transfer",
          urgent: true,
          criteria: [
            "Continuous ECG monitoring during entire transport",
            "IV access secured and patent",
            "Medications readily available: atropine, adrenaline, amiodarone, nitroglycerin",
            "Defibrillator checked and ready",
            "Oxygen available (use if SpO2 <90%)",
            "Notify receiving hospital if patient condition deteriorates",
            "Document vital signs every 15 minutes",
            "Brief receiving hospital on ETA and patient status",
          ],
        },

        // --- STEMI - Fibrinolysis Pathway ---
        {
          type: "assessment",
          title: "Fibrinolysis Eligibility - Contraindication Check",
          content: "Careful assessment for contraindications before fibrinolytic therapy",
          path: "stemi-fibrinolysis",
          time: "Complete within 10 minutes",
          urgent: true,
          criteria: [
            "ABSOLUTE CONTRAINDICATIONS: Prior ICH, known structural vascular lesion, malignant intracranial neoplasm, ischemic stroke <3 months, suspected aortic dissection, active bleeding, significant head trauma <3 months",
            "RELATIVE CONTRAINDICATIONS: History of chronic HTN, current BP >180/110, ischemic stroke >3 months, CPR >10 min, major surgery <3 weeks, recent internal bleeding, non-compressible vascular puncture, pregnancy, active peptic ulcer, current use of anticoagulant",
            "Symptom onset <12 hours (most benefit if <3 hours)",
            "No contraindication to anticoagulation",
            "Informed consent obtained (document if unable due to urgency)",
          ],
        },
        {
          type: "intervention",
          title: "Fibrinolytic Administration - DOOR-TO-NEEDLE <30 MIN",
          content: "Immediate fibrinolytic therapy if no contraindications",
          path: "stemi-fibrinolysis",
          time: "Target: <30 minutes from hospital arrival",
          urgent: true,
          criteria: [
            "FIBRINOLYTIC CHOICE (Indonesia): Streptokinase 1.5 million units IV over 60 min (most available, cheapest) OR Tenecteplase (TNK) weight-based single bolus (preferred if available, easier administration)",
            "Streptokinase dose: 1.5 million units in 100ml NS over 30-60 minutes",
            "TNK dose: <60kg=30mg, 60-70kg=35mg, 70-80kg=40mg, 80-90kg=45mg, ≥90kg=50mg",
            "AVOID IM injections during and 24 hours after fibrinolysis",
            "Maintain two IV lines (one for thrombolytic, one for other meds)",
            "Continue DAPT and anticoagulation during infusion",
            "Monitor closely for bleeding (especially intracranial hemorrhage signs)",
          ],
        },
        {
          type: "monitoring",
          title: "Post-Fibrinolysis Monitoring - Critical Period",
          content: "Intensive monitoring for reperfusion success and complications",
          path: "stemi-fibrinolysis",
          time: "First 24 hours critical",
          urgent: true,
          criteria: [
            "ECG at 60-90 minutes: assess ST segment resolution (>50% = successful reperfusion)",
            "Clinical signs of reperfusion: chest pain relief, reperfusion arrhythmias (VT/accelerated idioventricular rhythm)",
            "Neurological checks every 15 min for first 2 hrs, then hourly for 24 hrs (ICH surveillance)",
            "Monitor all puncture sites, IV sites for bleeding",
            "Check for signs of major bleeding: hypotension, tachycardia, drop in Hb, hematemesis, melena",
            "Continuous telemetry for arrhythmias",
            "Serial troponins (peak may be earlier due to reperfusion, typically 6-12 hrs)",
            "Prepare for rescue PCI if reperfusion fails (persistent chest pain, <50% ST resolution)",
          ],
        },
        {
          type: "decision",
          title: "Assess Fibrinolysis Success",
          content: "Determine if reperfusion achieved or rescue PCI needed",
          path: "stemi-fibrinolysis",
          time: "60-90 minutes post-fibrinolysis",
          urgent: true,
          branches: [
            {
              label: "Successful Reperfusion",
              path: "fibrinolysis-success",
              description: ">50% ST resolution, pain relief, reperfusion arrhythmias"
            },
            {
              label: "Failed Reperfusion - Rescue PCI",
              path: "rescue-pci",
              description: "<50% ST resolution or persistent symptoms - urgent transfer for PCI"
            },
          ],
        },

        // --- Successful Fibrinolysis Pathway ---
        {
          type: "intervention",
          title: "Post-Successful Fibrinolysis Management",
          content: "Continue medical management and plan routine angiography",
          path: "fibrinolysis-success",
          time: "First 24-48 hours",
          criteria: [
            "Continue DAPT: Aspirin 100mg + Clopidogrel 75mg daily",
            "Anticoagulation: Enoxaparin 1mg/kg SC BID for 48 hrs minimum (up to 8 days or until revascularization)",
            "Routine angiography recommended: 2-24 hours after successful fibrinolysis (ESC 2023)",
            "If PCI not available: continue medical therapy, arrange elective angiography within 2-4 weeks",
            "Echocardiography to assess LV function",
            "Continue intensive monitoring for 24-48 hours",
            "Start secondary prevention medications",
          ],
        },
        {
          type: "monitoring",
          title: "Post-Fibrinolysis Stabilization",
          content: "Ongoing monitoring and optimization of medical therapy",
          path: "fibrinolysis-success",
          time: "24-72 hours",
          criteria: [
            "Daily ECG to monitor for reinfarction or ischemia",
            "Monitor for late complications: reinfarction, heart failure, arrhythmias",
            "Bleeding surveillance continues (especially if on anticoagulation)",
            "Gradual mobilization: sit in chair day 1-2, ambulate day 2-3",
            "Patient education on medications and lifestyle",
            "Plan discharge with follow-up angiography if not done during admission",
          ],
        },

        // --- Failed Fibrinolysis - Rescue PCI ---
        {
          type: "intervention",
          title: "RESCUE PCI - Urgent Transfer",
          content: "Failed fibrinolysis requires emergency PCI salvage therapy",
          path: "rescue-pci",
          time: "IMMEDIATE - within 2 hours of failed fibrinolysis",
          urgent: true,
          criteria: [
            "Activate cath lab immediately or arrange urgent transfer",
            "Continue anticoagulation (switch to bivalirudin preferred for PCI)",
            "DO NOT re-bolus fibrinolytic agent",
            "Higher bleeding risk - use radial access if possible",
            "Inform patient/family of higher procedural risk",
            "Expedite transfer if not at PCI-capable center",
            "Consider GP IIb/IIIa inhibitor (tirofiban/eptifibatide) if available during PCI",
          ],
        },

        // ============ NSTEMI/UNSTABLE ANGINA PATHWAY ============
        {
          type: "assessment",
          title: "NSTE-ACS Confirmed - Risk Stratification",
          content: "Non-ST elevation ACS requires systematic risk assessment",
          path: "nsteacs",
          time: "Within 1-2 hours",
          criteria: [
            "Calculate GRACE Score: age, HR, SBP, creatinine, Killip class, cardiac arrest, ST deviation, troponin - MANDATORY for risk stratification",
            "GRACE >140 = Very High Risk (>5% mortality), GRACE 109-140 = High Risk, GRACE <109 = Low-Intermediate Risk",
            "Alternative: TIMI Score for NSTEMI (7 variables, 0-7 points)",
            "Clinical high-risk features: recurrent/ongoing chest pain, hemodynamic instability, life-threatening arrhythmia, mechanical complications, acute heart failure",
            "ECG high-risk: dynamic ST changes (≥1mm), deep T wave inversion >2mm, transient ST elevation",
            "Repeat ECG if symptoms recur or every 6-12 hours",
            "Serial troponins: 0 and 3 hours (or 0 and 1 hour if hs-cTn)",
          ],
        },
        {
          type: "decision",
          title: "NSTE-ACS Risk-Based Treatment Strategy",
          content: "Choose invasive vs conservative strategy based on risk assessment",
          path: "nsteacs",
          time: "Risk stratification complete",
          branches: [
            {
              label: "Very High Risk - Immediate Invasive",
              path: "nsteacs-immediate",
              description: "Cardiogenic shock, mechanical complications, refractory angina - cath <2 hours"
            },
            {
              label: "High Risk - Early Invasive",
              path: "nsteacs-early",
              description: "GRACE >140, dynamic ECG changes, elevated troponin - cath <24 hours"
            },
            {
              label: "Low-Intermediate Risk - Selective Invasive",
              path: "nsteacs-selective",
              description: "GRACE <109, stable, consider ischemia-guided strategy"
            },
          ],
        },

        // --- NSTE-ACS Very High Risk - Immediate Invasive ---
        {
          type: "intervention",
          title: "IMMEDIATE Angiography - Very High Risk NSTE-ACS",
          content: "Urgent invasive strategy for unstable patients",
          path: "nsteacs-immediate",
          time: "Cardiac catheterization <2 hours",
          urgent: true,
          criteria: [
            "Activate cath lab immediately (similar to STEMI protocol)",
            "Enhanced antiplatelet: Ticagrelor 180mg or Prasugrel 60mg loading",
            "Anticoagulation: Fondaparinux 2.5mg SC daily OR Enoxaparin 1mg/kg SC BID OR Bivalirudin",
            "Consider GP IIb/IIIa inhibitor (tirofiban/eptifibatide) if high thrombus burden or troponin elevation",
            "Treat cardiogenic shock: inotropes (dobutamine 2-20 mcg/kg/min), consider mechanical support (IABP, Impella if available)",
            "Treat acute heart failure: diuretics (furosemide 20-40mg IV), vasodilators if BP permits",
            "Transfer to PCI center if not available locally",
          ],
        },
        {
          type: "intervention",
          title: "Angiography & Revascularization",
          content: "Coronary angiography with intent to revascularize culprit and significant lesions",
          path: "nsteacs-immediate",
          time: "During procedure",
          criteria: [
            "Identify culprit lesion (may be less obvious than STEMI)",
            "PCI of culprit lesion with drug-eluting stent",
            "Assess non-culprit lesions: consider complete revascularization if multivessel disease",
            "SYNTAX score if complex disease (guide PCI vs CABG decision)",
            "Hemostasis and transfer to CCU",
            "Continue dual antiplatelet therapy",
            "Post-procedure monitoring similar to STEMI post-PCI",
          ],
        },

        // --- NSTE-ACS High Risk - Early Invasive (<24 hours) ---
        {
          type: "intervention",
          title: "Stabilization & Optimization Before Early Angiography",
          content: "Medical therapy optimization while awaiting angiography within 24 hours",
          path: "nsteacs-early",
          time: "First 24 hours",
          criteria: [
            "Admit to monitored bed (CCU or telemetry)",
            "Continue DAPT: Aspirin + Ticagrelor 90mg BID (preferred) or Clopidogrel 75mg daily",
            "Anticoagulation: Fondaparinux 2.5mg SC daily (preferred for conservative/non-invasive) OR Enoxaparin 1mg/kg BID",
            "High-intensity statin: Atorvastatin 80mg daily",
            "Beta-blocker: Metoprolol 25-50mg BID (if no contraindication)",
            "ACE inhibitor: start within 24 hrs if EF <40% or heart failure (Ramipril 2.5-5mg or Lisinopril 5-10mg)",
            "Nitroglycerin infusion if recurrent ischemia (start 10 mcg/min, titrate by 10 mcg every 5 min)",
            "Strict bed rest initially, gradual mobilization if stable",
          ],
        },
        {
          type: "intervention",
          title: "Early Invasive Angiography (within 24 hours)",
          content: "Scheduled coronary angiography with revascularization if indicated",
          path: "nsteacs-early",
          time: "6-24 hours from admission",
          criteria: [
            "NPO 6 hours before procedure",
            "Pre-procedure checklist: consent, allergies, renal function, last P2Y12 dose",
            "Coronary angiography via radial or femoral approach",
            "Revascularization decision: PCI, CABG, or medical therapy based on anatomy",
            "If multivessel disease: complete vs culprit-only revascularization (individualized)",
            "If PCI performed: continue DAPT for minimum 12 months",
            "If CABG planned: stop P2Y12 inhibitor 5-7 days pre-op (except if urgent)",
            "Post-procedure care in monitored setting",
          ],
        },

        // --- NSTE-ACS Low-Intermediate Risk - Selective/Ischemia-Guided ---
        {
          type: "intervention",
          title: "Medical Therapy & Observation",
          content: "Initial conservative strategy with ischemia-guided approach",
          path: "nsteacs-selective",
          time: "First 48-72 hours",
          criteria: [
            "Continue optimal medical therapy: DAPT, statin, beta-blocker, ACE-I",
            "Anticoagulation for 48 hours minimum (Fondaparinux or Enoxaparin)",
            "Telemetry monitoring for arrhythmias and recurrent ischemia",
            "Serial troponins to ensure trending down (peak then decline)",
            "Daily ECG to monitor for dynamic changes",
            "Pain-free status: no recurrent chest pain or angina",
            "Hemodynamically stable: no heart failure, arrhythmias",
            "Patient education on warning signs of ischemia",
          ],
        },
        {
          type: "assessment",
          title: "Functional Testing Before Discharge",
          content: "Non-invasive stress testing to assess for inducible ischemia",
          path: "nsteacs-selective",
          time: "48-72 hours (if clinically stable)",
          criteria: [
            "Exercise ECG stress test (if able to exercise, baseline ECG interpretable)",
            "Stress echocardiography (if unable to exercise or baseline ECG abnormal)",
            "Myocardial perfusion imaging (SPECT) if available",
            "Coronary CT angiography alternative (if low-intermediate pre-test probability)",
            "Dobutamine stress echo if contraindication to exercise",
            "Hold beta-blocker 24 hrs before test (if doing exercise test)",
            "Interpret test: positive (inducible ischemia) → angiography, negative (no ischemia) → continue medical therapy",
          ],
        },
        {
          type: "decision",
          title: "Stress Test Result - Further Management",
          content: "Determine need for angiography based on functional testing",
          path: "nsteacs-selective",
          branches: [
            {
              label: "Positive Stress Test",
              path: "nsteacs-positive-stress",
              description: "Inducible ischemia detected - proceed to angiography"
            },
            {
              label: "Negative Stress Test",
              path: "nsteacs-negative-stress",
              description: "No inducible ischemia - continue medical therapy and discharge planning"
            },
          ],
        },

        // --- Positive Stress Test - Angiography ---
        {
          type: "intervention",
          title: "Angiography for Positive Stress Test",
          content: "Invasive coronary angiography for risk stratification and revascularization",
          path: "nsteacs-positive-stress",
          time: "Elective, within 7-14 days",
          criteria: [
            "Schedule elective coronary angiography",
            "Continue medical therapy: DAPT, statin, beta-blocker, ACE-I",
            "Pre-procedure preparation: NPO, IV hydration (if renal impairment)",
            "Revascularization based on anatomy: PCI vs CABG vs medical therapy",
            "If significant CAD requiring PCI: drug-eluting stent placement",
            "If complex multivessel disease: heart team discussion for CABG",
            "Post-revascularization care and secondary prevention",
          ],
        },

        // ============ COMMON PATHWAY - ALL ACS TYPES CONVERGE ============
        {
          type: "monitoring",
          title: "CCU/ICU Stabilization Phase",
          content: "Intensive monitoring and stabilization for 24-72 hours post-intervention",
          path: "stemi-pci",
          time: "24-72 hours post-procedure",
          criteria: [
            "Continuous telemetry: monitor for arrhythmias (VT/VF, bradycardia, heart block)",
            "Hemodynamic monitoring: maintain BP <140/90, HR 50-70, adequate perfusion",
            "Fluid balance: monitor inputs/outputs, daily weights if heart failure",
            "Post-MI complications surveillance: mechanical complications (VSR, free wall rupture, acute MR), pericarditis, Dressler syndrome",
            "Optimization of medical therapy: titrate beta-blocker, ACE-I, add aldosterone antagonist if EF <40%",
            "Early echocardiography: assess LV function, wall motion, complications",
            "Gradual mobilization: chair day 1, ambulate day 2-3 if stable",
            "Monitor for bleeding: especially if on triple therapy (DAPT + anticoagulation)",
          ],
        },
        {
          type: "intervention",
          title: "Secondary Prevention - Comprehensive Medical Therapy",
          content: "Guideline-directed medical therapy (GDMT) for long-term cardiovascular risk reduction",
          path: "stemi-pci",
          time: "Before discharge and lifelong",
          criteria: [
            "DAPT: Aspirin 75-100mg + Ticagrelor 90mg BID (or Prasugrel 10mg or Clopidogrel 75mg) for 12 months minimum",
            "High-intensity statin: Atorvastatin 40-80mg daily (target LDL <70 mg/dL, ideally <55)",
            "Beta-blocker: Metoprolol, Bisoprolol, or Carvedilol (especially if EF <40%)",
            "ACE inhibitor or ARB: all patients with EF <40%, DM, HTN, CKD (Ramipril 5-10mg or Valsartan 80-160mg)",
            "Aldosterone antagonist: Spironolactone 25mg or Eplerenone 25-50mg if EF <40% and no contraindication",
            "SGLT2 inhibitor: Dapagliflozin 10mg or Empagliflozin 10mg if EF <40% or DM (new evidence 2023)",
            "Anticoagulation if indicated: Afib, LV thrombus (balance with DAPT, use NOAC + single antiplatelet after 1 week if possible)",
          ],
        },
        {
          type: "assessment",
          title: "Pre-Discharge Assessment & Education",
          content: "Comprehensive evaluation and patient education before discharge",
          time: "Day 3-7 (depending on course)",
          criteria: [
            "Echocardiography for LV function (if not already done): determine EF, wall motion abnormalities",
            "Assess for heart failure: clinical exam, BNP if indicated",
            "Ensure hemodynamic stability: no recurrent chest pain, stable vitals",
            "Verify no bleeding complications from dual antiplatelet therapy",
            "Medication reconciliation: ensure all GDMT prescribed with correct doses",
            "Patient education: disease process, medications (purpose, importance, side effects), lifestyle modifications",
            "Smoking cessation counseling (MANDATORY if smoker)",
            "Dietary counseling: low salt, heart-healthy diet, limit saturated fat",
            "Exercise prescription: cardiac rehabilitation referral",
            "Driving restrictions: avoid driving 1 week post-MI, longer if ICD placed",
            "Sexual activity counseling: resume when able to climb 2 flights of stairs without symptoms",
            "Return precautions: chest pain, shortness of breath, medication side effects",
          ],
        },
        {
          type: "intervention",
          title: "Cardiac Rehabilitation Enrollment",
          content: "Essential component of recovery and secondary prevention",
          time: "Initiate during hospitalization, continue outpatient",
          criteria: [
            "Enroll ALL ACS patients in cardiac rehabilitation program",
            "Phase I (inpatient): gradual mobilization, education, risk factor counseling",
            "Phase II (outpatient): supervised exercise program 3x/week for 12 weeks minimum",
            "Components: exercise training, dietary counseling, psychosocial support, medication adherence",
            "Target: 150 minutes/week moderate-intensity aerobic exercise",
            "Resistance training: 2-3 days/week (after 2-3 weeks of aerobic training)",
            "Monitor during exercise: HR, BP, symptoms, rate of perceived exertion",
            "Benefits: 25% reduction in cardiac mortality, improved functional capacity, better QOL",
          ],
        },
        {
          type: "assessment",
          title: "Risk Factor Modification & Lifestyle Changes",
          content: "Intensive management of modifiable cardiovascular risk factors",
          time: "Lifelong commitment",
          criteria: [
            "SMOKING CESSATION: absolute requirement, refer to cessation program, pharmacotherapy (varenicline, bupropion, NRT)",
            "Blood pressure control: target <130/80 mmHg (ESC 2023), <140/90 acceptable if elderly/frail",
            "Lipid management: LDL <70 mg/dL mandatory, <55 mg/dL preferred (very high risk), add ezetimibe or PCSK9i if not at goal",
            "Diabetes control: HbA1c <7% (individualize), prefer SGLT2i or GLP1-RA for CV benefit",
            "Weight management: BMI <25 kg/m², waist <90cm (Asian men), <80cm (Asian women)",
            "Physical activity: minimum 150 min/week moderate or 75 min/week vigorous exercise",
            "Diet: Mediterranean diet preferred, low saturated fat, high fiber, omega-3 fatty acids",
            "Alcohol: limit to <100g/week (ideally abstain)",
            "Stress management: address depression/anxiety, consider psychological support",
          ],
        },
        {
          type: "monitoring",
          title: "Follow-Up Schedule & Long-Term Monitoring",
          content: "Structured follow-up to ensure adherence and detect complications",
          time: "Lifelong surveillance",
          criteria: [
            "Cardiology follow-up: 1-2 weeks post-discharge, then 1, 3, 6, 12 months, then annually",
            "Primary care follow-up: monthly for first 3 months for medication titration, BP/HR monitoring",
            "Lab monitoring: Lipid panel at 6-8 weeks (assess statin effect), then 3-6 monthly",
            "Renal function and electrolytes: 1-2 weeks after starting ACE-I/ARB, then 3-6 monthly",
            "Repeat echocardiography: 3-6 months post-MI to reassess LV function",
            "ICD consideration: if EF remains <35% at 3-6 months post-MI despite optimal medical therapy",
            "Influenza vaccine annually, pneumococcal vaccine, COVID-19 vaccine (reduce infection-related events)",
            "Screen for depression: PHQ-9 at follow-up visits",
            "Medication adherence assessment: pill counts, refill records, side effect monitoring",
          ],
        },
        {
          type: "discharge",
          title: "Discharge & Long-Term Care Plan",
          content: "Patient ready for discharge with comprehensive care plan",
          criteria: [
            "All discharge medications prescribed with clear instructions",
            "Discharge summary completed: diagnosis, procedures, medications, follow-up plan",
            "Patient verbalizes understanding of: disease, medications, lifestyle changes, warning signs",
            "Cardiac rehabilitation enrollment confirmed",
            "Follow-up appointments scheduled: cardiology and primary care",
            "Emergency contact numbers provided",
            "Prescription for sublingual nitroglycerin (0.4-0.6mg, use if chest pain, call if not relieved after 3 doses 5 min apart)",
            "Medical alert bracelet/card with diagnosis and antiplatelet therapy (for emergency situations)",
            "Discharge checklist completed: GDMT, smoking cessation, cardiac rehab, education, follow-up",
          ],
        },

        // ============ LOW RISK / NON-CARDIAC PATHWAY ============
        {
          type: "assessment",
          title: "Low Risk Chest Pain - Further Evaluation",
          content: "Systematic evaluation to exclude ACS and identify alternative diagnoses",
          path: "lowrisk",
          time: "First 6-12 hours",
          criteria: [
            "Serial troponins: 0 and 3 hours (or 0 and 1 hour if hs-cTn) - must be negative",
            "Repeat ECG if symptoms recur or at 6 hours",
            "Low risk score: HEART score <3 or TIMI score 0 or GRACE <75",
            "No high-risk features: no hemodynamic instability, no arrhythmias, no heart failure",
            "Consider alternative diagnoses: GERD, costochondritis, pulmonary (PE, pneumonia, pneumothorax), aortic dissection, anxiety",
            "Additional testing based on clinical suspicion: CXR, D-dimer, chest CT",
          ],
        },
        {
          type: "decision",
          title: "Disposition Decision - Low Risk Chest Pain",
          content: "Determine if safe for discharge or further testing needed",
          path: "lowrisk",
          branches: [
            {
              label: "Safe for Discharge",
              path: "lowrisk-discharge",
              description: "Negative troponins, no ischemic changes, low risk score, alternative diagnosis likely"
            },
            {
              label: "Observation & Stress Test",
              path: "lowrisk-observation",
              description: "Uncertain diagnosis, borderline risk, consider outpatient stress test"
            },
          ],
        },
        {
          type: "discharge",
          title: "Discharge with Outpatient Follow-Up",
          content: "Safe discharge with plan for outpatient evaluation if needed",
          path: "lowrisk-discharge",
          criteria: [
            "Serial troponins negative (including final troponin at 3-6 hours)",
            "No ECG changes concerning for ischemia",
            "Stable vital signs, pain controlled or resolved",
            "Alternative diagnosis established or suspected (with appropriate treatment)",
            "Outpatient cardiology or primary care follow-up in 1-2 weeks",
            "Consider outpatient stress test in 48-72 hours if cardiac etiology not fully excluded",
            "Patient education: return precautions (recurrent chest pain, SOB, syncope)",
            "Modify risk factors if present: smoking, hypertension, dyslipidemia, diabetes",
            "No driving restrictions unless syncope or arrhythmia",
          ],
        },
        {
          type: "assessment",
          title: "Observation Unit or Outpatient Stress Test",
          content: "Extended monitoring or functional testing for uncertain cases",
          path: "lowrisk-observation",
          time: "12-24 hours observation",
          criteria: [
            "Observation unit monitoring: telemetry, serial troponins, repeat ECGs",
            "Stress test if troponins remain negative and symptoms stable",
            "Exercise ECG or stress imaging based on baseline ECG and functional status",
            "If stress test negative: discharge with primary care follow-up",
            "If stress test positive: cardiology referral for angiography",
            "If observation reveals troponin rise or ECG changes: reclassify as NSTE-ACS and follow appropriate pathway",
          ],
        },
      ]}
    />
  );
}
