import { PathwayFlowchart } from "../PathwayFlowchart";

export function ArrhythmiasPathway() {
  return (
    <PathwayFlowchart
      title="Cardiac Arrhythmias Comprehensive Pathway"
      description="Evidence-based management for common cardiac arrhythmias including atrial fibrillation, ventricular tachycardia, bradycardia, and supraventricular tachycardia - ESC 2022 & AHA/ACC Guidelines adapted for Indonesian practice"
      steps={[
        {
          type: "start",
          title: "Suspected Cardiac Arrhythmia",
          content: "Patient presents with palpitations, dizziness, syncope, chest discomfort, or irregular rhythm detected",
          time: "Time Zero (T0)",
          urgent: true,
        },
        {
          type: "assessment",
          title: "IMMEDIATE Initial Assessment & Stabilization",
          content: "Rapid evaluation of hemodynamic stability and arrhythmia identification",
          time: "0-5 minutes",
          urgent: true,
          criteria: [
            "ABC assessment: Airway, Breathing, Circulation",
            "12-lead ECG performed immediately (within 5 minutes)",
            "Continuous cardiac monitoring with telemetry or defibrillator pads",
            "Vital signs: BP, HR, RR, SpO2, temperature, level of consciousness",
            "IV access established (2 large bore if unstable)",
            "Oxygen if SpO2 <90% (target 94-98%)",
            "Brief history: onset, duration, associated symptoms (chest pain, dyspnea, syncope)",
            "Cardiac arrest cart/defibrillator at bedside if unstable",
          ],
        },
        {
          type: "decision",
          title: "CRITICAL: Hemodynamic Stability Assessment",
          content: "Determine if patient is hemodynamically stable or unstable - guides immediate intervention",
          urgent: true,
          branches: [
            {
              label: "UNSTABLE - Immediate Action Required",
              path: "unstable",
              description: "Hypotension (SBP <90), altered consciousness, chest pain, acute heart failure, shock"
            },
            {
              label: "STABLE - Proceed with Diagnosis",
              path: "stable",
              description: "Hemodynamically stable, no immediate life-threatening features"
            },
          ],
        },

        // ============ UNSTABLE PATHWAY ============
        {
          type: "intervention",
          title: "UNSTABLE ARRHYTHMIA - IMMEDIATE INTERVENTION",
          content: "Emergency electrical or pharmacological cardioversion required",
          path: "unstable",
          time: "Within 1-2 minutes",
          urgent: true,
          criteria: [
            "CALL FOR HELP: Activate emergency team, anesthesia if available",
            "Defibrillator ready with pads applied",
            "Prepare for synchronized cardioversion or defibrillation",
            "Brief sedation if conscious and time permits (midazolam 2-5mg IV OR propofol 0.5-1mg/kg)",
            "Have atropine, epinephrine, amiodarone ready",
            "Ensure adequate oxygenation and ventilation support",
          ],
        },
        {
          type: "decision",
          title: "Identify Rhythm - Unstable Patient",
          content: "Quick rhythm identification for appropriate emergency intervention",
          path: "unstable",
          urgent: true,
          branches: [
            {
              label: "Wide Complex Tachycardia (QRS ≥120ms)",
              path: "unstable_wide",
              description: "Assume VT until proven otherwise, HR usually >100 bpm"
            },
            {
              label: "Narrow Complex Tachycardia (QRS <120ms)",
              path: "unstable_narrow",
              description: "SVT, atrial flutter, atrial fibrillation with RVR"
            },
            {
              label: "Bradycardia (HR <50 bpm)",
              path: "unstable_brady",
              description: "With hemodynamic compromise"
            },
          ],
        },

        // Unstable Wide Complex
        {
          type: "intervention",
          title: "UNSTABLE Wide Complex Tachycardia - VT Protocol",
          content: "Assume Ventricular Tachycardia (VT) - immediate cardioversion required",
          path: "unstable_wide",
          time: "Immediate action",
          urgent: true,
          criteria: [
            "**SYNCHRONIZED CARDIOVERSION**: 100-200J biphasic (or 200J monophasic)",
            "If unsuccessful, increase energy: 200J → 300J → 360J (biphasic)",
            "Ensure synchronization mode ON (look for sync markers on R waves)",
            "If VT becomes pulseless VF, switch to DEFIBRILLATION (unsynchronized)",
            "Amiodarone 150mg IV over 10 min if cardioversion unsuccessful (can repeat once)",
            "Alternative: Lidocaine 1-1.5mg/kg IV bolus if amiodarone unavailable",
            "Consider magnesium 2g IV over 10-20 min for Torsades de Pointes",
            "Correct electrolytes: K+ >4.0 mEq/L, Mg2+ >2.0 mEq/L",
          ],
        },
        {
          type: "assessment",
          title: "Post-Cardioversion Management - Wide Complex",
          content: "After successful cardioversion, prevent recurrence and identify cause",
          path: "unstable_wide",
          criteria: [
            "Continuous cardiac monitoring in ICU/CCU",
            "12-lead ECG post-cardioversion (check for ischemia, QT prolongation)",
            "Amiodarone infusion: 360mg over 6 hours, then 540mg over 18 hours",
            "Troponin, electrolytes (K, Mg, Ca), CBC, renal function",
            "Echocardiography urgent (assess LV function, structural heart disease)",
            "Correct underlying causes: ischemia, electrolyte disturbance, drug toxicity",
            "Cardiology consultation URGENT for further management and ICD consideration",
            "Hold QT-prolonging drugs, review medication list",
          ],
        },

        // Unstable Narrow Complex
        {
          type: "intervention",
          title: "UNSTABLE Narrow Complex Tachycardia - Immediate Cardioversion",
          content: "SVT/AF with rapid ventricular response causing hemodynamic instability",
          path: "unstable_narrow",
          time: "Immediate action",
          urgent: true,
          criteria: [
            "**SYNCHRONIZED CARDIOVERSION**: Start with 50-100J biphasic",
            "AF/Flutter: 100-200J biphasic initially (higher energy needed)",
            "If unsuccessful, increase stepwise: 100J → 200J → 300J → 360J",
            "Ensure synchronization mode ON",
            "After cardioversion, start rate control if AF persists:",
            "  - Metoprolol 2.5-5mg IV over 2 min (can repeat every 5 min, max 15mg)",
            "  - OR Diltiazem 0.25mg/kg IV over 2 min (20mg for 70kg patient)",
            "Anticoagulation as per AF protocol if rhythm is AF",
            "Consider amiodarone 150mg IV if other measures fail",
          ],
        },
        {
          type: "assessment",
          title: "Post-Cardioversion - Narrow Complex",
          content: "Stabilization and rhythm management after cardioversion",
          path: "unstable_narrow",
          criteria: [
            "Continuous monitoring in monitored bed (CCU/ICU)",
            "12-lead ECG to confirm rhythm and rate",
            "Assess for underlying triggers: thyroid, electrolytes, ischemia",
            "If AF: CHA₂DS₂-VASc score for stroke risk, consider anticoagulation",
            "If paroxysmal SVT: consider EP study and ablation referral",
            "Echocardiography within 24 hours",
            "Beta-blocker or calcium channel blocker for rate control",
            "Cardiology follow-up arranged before discharge",
          ],
        },

        // Unstable Bradycardia
        {
          type: "intervention",
          title: "UNSTABLE Bradycardia - Emergency Management",
          content: "Symptomatic bradycardia with hemodynamic compromise",
          path: "unstable_brady",
          time: "Immediate action",
          urgent: true,
          criteria: [
            "**ATROPINE 0.5mg IV bolus** (first-line treatment)",
            "Repeat atropine 0.5mg every 3-5 minutes (max total 3mg)",
            "If atropine ineffective or high-grade AV block:",
            "**TRANSCUTANEOUS PACING**: Start immediately if available",
            "  - Set rate 60-80 bpm, increase mA until capture achieved",
            "  - Sedation/analgesia (morphine + midazolam) for patient comfort",
            "If pacing unavailable: **EPINEPHRINE INFUSION**",
            "  - Mix 1mg in 500ml NS = 2mcg/ml, start 2-10mcg/min",
            "Alternative: **DOPAMINE 5-20mcg/kg/min** OR **DOBUTAMINE 2-20mcg/kg/min**",
            "Prepare for **TRANSVENOUS PACING** if transcutaneous fails",
            "STOP negative chronotropic drugs (beta-blockers, CCBs, digoxin)",
          ],
        },
        {
          type: "assessment",
          title: "Bradycardia Stabilization & Workup",
          content: "After stabilization, identify and treat underlying cause",
          path: "unstable_brady",
          criteria: [
            "12-lead ECG: identify rhythm (sinus brady, AV block, junctional, etc.)",
            "Continuous monitoring with external pacer readily available",
            "Lab: Electrolytes (K, Mg, Ca), troponin, digoxin level if applicable",
            "Review medications: beta-blockers, CCBs, digoxin, amiodarone",
            "Identify reversible causes: hypothyroidism, increased ICP, hypothermia",
            "Echocardiography to assess structural heart disease",
            "Consider urgent cardiology consultation for permanent pacemaker",
            "Transfer to CCU/ICU for close monitoring and transvenous pacing if needed",
          ],
        },

        // ============ STABLE PATHWAY ============
        {
          type: "assessment",
          title: "Stable Arrhythmia - Comprehensive Evaluation",
          content: "Detailed assessment and rhythm identification for stable patient",
          path: "stable",
          time: "Within 10-15 minutes",
          criteria: [
            "12-lead ECG with rhythm strip (long lead II or V1)",
            "Compare with old ECGs if available",
            "Detailed history: duration, frequency, triggers, associated symptoms",
            "Past medical history: heart disease, thyroid, pulmonary disease",
            "Medications: especially QT-prolonging drugs, digoxin, antiarrhythmics",
            "Social history: caffeine, alcohol, smoking, drugs (cocaine, amphetamines)",
            "Physical examination: thyroid, heart murmurs, signs of heart failure",
            "Vagal maneuvers if SVT suspected (carotid massage, Valsalva)",
          ],
        },
        {
          type: "intervention",
          title: "Laboratory & Diagnostic Workup - Stable",
          content: "Comprehensive investigations to identify arrhythmia and underlying causes",
          path: "stable",
          criteria: [
            "Complete Blood Count (CBC): anemia, infection",
            "Electrolytes: K, Mg, Ca (critical for arrhythmia management)",
            "Renal function: Creatinine, eGFR (drug dosing)",
            "Thyroid function: TSH, Free T4 (especially for AF)",
            "Troponin if chest pain or concern for ischemia",
            "Toxicology screen if suspected drug-induced arrhythmia",
            "Digoxin level if patient on digoxin",
            "BNP/NT-proBNP if heart failure suspected",
            "Chest X-ray: cardiac silhouette, pulmonary congestion",
          ],
        },
        {
          type: "decision",
          title: "ECG Classification - Stable Patient",
          content: "Identify specific arrhythmia type for targeted management",
          path: "stable",
          branches: [
            {
              label: "Atrial Fibrillation (AF)",
              path: "stable_af",
              description: "Irregularly irregular rhythm, no P waves, fibrillatory waves"
            },
            {
              label: "Atrial Flutter",
              path: "stable_aflutter",
              description: "Regular sawtooth pattern, atrial rate 250-350 bpm"
            },
            {
              label: "Supraventricular Tachycardia (SVT)",
              path: "stable_svt",
              description: "Narrow complex, regular, rate 150-250 bpm"
            },
            {
              label: "Ventricular Tachycardia (Stable)",
              path: "stable_vt",
              description: "Wide complex (QRS ≥120ms), rate >100 bpm, hemodynamically stable"
            },
            {
              label: "Premature Contractions (PVCs/PACs)",
              path: "stable_premature",
              description: "Isolated premature beats, otherwise normal rhythm"
            },
            {
              label: "Bradycardia (Stable)",
              path: "stable_brady",
              description: "HR <50 bpm without symptoms"
            },
          ],
        },

        // ============ ATRIAL FIBRILLATION PATHWAY ============
        {
          type: "assessment",
          title: "Atrial Fibrillation - Risk Stratification",
          content: "Assess stroke risk and bleeding risk to guide anticoagulation",
          path: "stable_af",
          criteria: [
            "**CHA₂DS₂-VASc Score** (Stroke Risk):",
            "  - C: Congestive Heart Failure (1 point)",
            "  - H: Hypertension (1 point)",
            "  - A₂: Age ≥75 years (2 points)",
            "  - D: Diabetes Mellitus (1 point)",
            "  - S₂: Prior Stroke/TIA/Thromboembolism (2 points)",
            "  - V: Vascular disease (MI, PAD, aortic plaque) (1 point)",
            "  - A: Age 65-74 years (1 point)",
            "  - Sc: Female sex (1 point)",
            "**HAS-BLED Score** (Bleeding Risk): HTN, Abnormal renal/liver, Stroke, Bleeding, Labile INR, Elderly, Drugs/Alcohol",
            "Score ≥2: Consider anticoagulation if CHA₂DS₂-VASc ≥2 (male) or ≥3 (female)",
          ],
        },
        {
          type: "decision",
          title: "AF Duration & Cardioversion Decision",
          content: "Determine if cardioversion is appropriate based on duration and anticoagulation status",
          path: "stable_af",
          branches: [
            {
              label: "New-onset AF (<48 hours)",
              path: "af_acute",
              description: "Cardioversion can be attempted without prolonged anticoagulation"
            },
            {
              label: "AF >48 hours or unknown duration",
              path: "af_chronic",
              description: "Need anticoagulation or TEE before cardioversion"
            },
            {
              label: "Permanent AF (rate control only)",
              path: "af_permanent",
              description: "No cardioversion planned, focus on rate control and anticoagulation"
            },
          ],
        },

        // AF Acute (<48h)
        {
          type: "intervention",
          title: "Acute AF (<48h) - Cardioversion Strategy",
          content: "Rhythm control approach for new-onset atrial fibrillation",
          path: "af_acute",
          time: "Within 24-48 hours",
          criteria: [
            "**ANTICOAGULATION**: Start heparin or LMWH immediately",
            "**RATE CONTROL** (if HR >110 bpm):",
            "  - Metoprolol 25-50mg oral OR 2.5-5mg IV",
            "  - Alternative: Diltiazem 30-60mg oral OR 0.25mg/kg IV",
            "**CARDIOVERSION OPTIONS**:",
            "  1. **Pharmacological Cardioversion**:",
            "     - Flecainide 200-300mg PO (if no structural heart disease) - 'pill in pocket'",
            "     - Propafenone 450-600mg PO (if no structural heart disease)",
            "     - Amiodarone 150mg IV over 10min, then 1mg/min for 6h (if structural heart disease)",
            "  2. **Electrical Cardioversion**: 100-200J synchronized biphasic",
            "**POST-CARDIOVERSION**: Anticoagulation for minimum 4 weeks",
            "Continue rhythm control: Flecainide 100mg BID OR Propafenone 150mg TID",
          ],
        },
        {
          type: "assessment",
          title: "AF Acute - Post-Cardioversion Management",
          content: "After successful cardioversion, prevent recurrence and manage anticoagulation",
          path: "af_acute",
          criteria: [
            "Continue anticoagulation for 4 weeks minimum (DOAC preferred or warfarin INR 2-3)",
            "DOACs: Apixaban 5mg BID, Rivaroxaban 20mg OD, Dabigatran 150mg BID, Edoxaban 60mg OD",
            "Long-term anticoagulation if CHA₂DS₂-VASc ≥2 (male) or ≥3 (female)",
            "Rate control medication: Beta-blocker or CCB",
            "Rhythm control if symptomatic or young patient: consider ablation referral",
            "Echocardiography to assess LA size, LV function, valvular disease",
            "Treat underlying causes: thyroid, sleep apnea, alcohol, HTN",
            "Cardiology follow-up in 2-4 weeks",
          ],
        },

        // AF Chronic (>48h)
        {
          type: "intervention",
          title: "AF >48h - Anticoagulation First Strategy",
          content: "Anticoagulate before cardioversion or proceed with TEE-guided approach",
          path: "af_chronic",
          criteria: [
            "**RATE CONTROL** (Target HR <110 bpm at rest, <80 if symptomatic):",
            "  - Beta-blockers: Metoprolol 25-100mg BID, Bisoprolol 2.5-10mg OD",
            "  - OR Calcium Channel Blockers: Diltiazem SR 120-360mg OD, Verapamil SR 120-480mg OD",
            "  - Digoxin 0.0625-0.25mg OD (if HF or as adjunct)",
            "**ANTICOAGULATION** (start immediately):",
            "  - DOACs preferred: Apixaban 5mg BID, Rivaroxaban 20mg OD, Dabigatran 150mg BID",
            "  - OR Warfarin (INR target 2-3)",
            "  - Reduce DOAC dose if: Age >80, CrCl 15-50, weight <60kg, drug interactions",
            "**CARDIOVERSION OPTIONS**:",
            "  1. Anticoagulate for 3 weeks, then cardioversion, continue 4+ weeks",
            "  2. TEE-guided: If no thrombus, cardioversion same day with anticoagulation",
          ],
        },
        {
          type: "decision",
          title: "Long-term AF Management Strategy",
          content: "Choose between rate control vs rhythm control based on patient factors",
          path: "af_chronic",
          branches: [
            {
              label: "Rate Control (Lenient)",
              path: "af_rate",
              description: "Age >65, minimal symptoms, significant comorbidities"
            },
            {
              label: "Rhythm Control (Aggressive)",
              path: "af_rhythm",
              description: "Young, symptomatic, first episode, no structural heart disease"
            },
          ],
        },

        // AF Rate Control
        {
          type: "assessment",
          title: "AF - Rate Control Strategy",
          content: "Permanent AF or rate control preferred - focus on rate and anticoagulation",
          path: "af_rate",
          criteria: [
            "**TARGET HEART RATE**: <110 bpm at rest (lenient), <80 bpm if symptomatic (strict)",
            "**RATE CONTROL MEDICATIONS**:",
            "  - First-line: Beta-blockers (Metoprolol, Bisoprolol, Carvedilol)",
            "  - Alternative: Non-DHP CCBs (Diltiazem, Verapamil) - if beta-blockers contraindicated",
            "  - Combination: Beta-blocker + Digoxin (if monotherapy inadequate)",
            "  - Digoxin alone: Only if sedentary or heart failure",
            "**ANTICOAGULATION**: Lifelong if CHA₂DS₂-VASc ≥2 (male) or ≥3 (female)",
            "Regular monitoring: HR, symptoms, anticoagulation compliance",
            "Echocardiography annually to assess LV function",
            "Cardiology follow-up every 3-6 months",
          ],
        },

        // AF Rhythm Control
        {
          type: "assessment",
          title: "AF - Rhythm Control Strategy",
          content: "Maintain sinus rhythm with antiarrhythmic drugs or ablation",
          path: "af_rhythm",
          criteria: [
            "**ANTIARRHYTHMIC DRUGS** (choose based on heart disease):",
            "  - **No structural heart disease**: Flecainide 100mg BID OR Propafenone 150mg TID",
            "  - **Hypertension with LVH**: Amiodarone 200mg OD (after loading)",
            "  - **Heart failure or CAD**: Amiodarone 200mg OD OR Dofetilide",
            "  - **Hypertrophic cardiomyopathy**: Disopyramide OR Amiodarone",
            "**AMIODARONE LOADING**: 400mg TID x 7 days, then 400mg BID x 7 days, then 200mg OD",
            "**CATHETER ABLATION**: Consider if symptomatic despite drugs, young patient, prefer no drugs",
            "**ANTICOAGULATION**: Continue lifelong even if sinus rhythm maintained",
            "Regular ECG monitoring for recurrence",
            "Electrophysiology referral for ablation evaluation",
          ],
        },

        // AF Permanent
        {
          type: "assessment",
          title: "Permanent AF - Long-term Management",
          content: "Rate control and anticoagulation for permanent atrial fibrillation",
          path: "af_permanent",
          criteria: [
            "Patient and physician decision: No further attempts at cardioversion",
            "**RATE CONTROL**: Beta-blocker or CCB to keep HR <110 bpm at rest",
            "**ANTICOAGULATION**: MANDATORY if CHA₂DS₂-VASc ≥2 (male) or ≥3 (female)",
            "Regular monitoring: HR control, symptoms, side effects",
            "Annual echocardiography",
            "Screen for heart failure (if develops, may need AV node ablation + pacemaker)",
            "Lifestyle: Avoid alcohol, manage weight, control BP",
            "Cardiology follow-up every 6-12 months",
          ],
        },

        // ============ ATRIAL FLUTTER PATHWAY ============
        {
          type: "intervention",
          title: "Atrial Flutter - Acute Management",
          content: "Management similar to AF but with higher success for cardioversion and ablation",
          path: "stable_aflutter",
          criteria: [
            "**RATE CONTROL** (same as AF): Beta-blocker or CCB",
            "**CARDIOVERSION**: Lower energy often successful (50-100J), high success rate >90%",
            "**ANTICOAGULATION**: Same CHA₂DS₂-VASc criteria as AF",
            "**CATHETER ABLATION**: First-line for typical atrial flutter (>90% cure rate)",
            "Typical flutter: Counterclockwise, negative sawtooth in inferior leads",
            "Atypical flutter: Variable patterns, may need EP study",
            "**PHARMACOLOGICAL**: Less effective than AF, amiodarone or ibutilide",
            "Refer to electrophysiology for ablation (definitive treatment)",
          ],
        },

        // ============ SVT PATHWAY ============
        {
          type: "intervention",
          title: "Supraventricular Tachycardia (SVT) - Acute Termination",
          content: "Step-wise approach to terminate SVT episode",
          path: "stable_svt",
          time: "Immediate",
          criteria: [
            "**STEP 1: VAGAL MANEUVERS** (terminate 25% of SVTs):",
            "  - Valsalva maneuver: Bear down for 15 seconds",
            "  - Carotid sinus massage: 5-10 seconds (check for carotid bruits first)",
            "  - Ice water face immersion OR cold water on face",
            "**STEP 2: ADENOSINE** (first-line drug):",
            "  - **6mg rapid IV push** followed immediately by 20ml saline flush",
            "  - If no response in 1-2 min: **12mg rapid IV push**",
            "  - If no response: **12mg one more time**",
            "  - WARN patient: 'brief uncomfortable feeling, chest tightness, flushing'",
            "  - Have continuous ECG recording during administration",
            "  - Contraindications: Asthma (may cause bronchospasm), 2nd/3rd degree AV block",
          ],
        },
        {
          type: "decision",
          title: "SVT Response to Adenosine",
          content: "Assess response and plan next steps",
          path: "stable_svt",
          branches: [
            {
              label: "SVT Terminated Successfully",
              path: "svt_success",
              description: "Converted to sinus rhythm"
            },
            {
              label: "SVT Persists After Adenosine",
              path: "svt_refractory",
              description: "Failed adenosine, need alternative approach"
            },
          ],
        },

        // SVT Success
        {
          type: "assessment",
          title: "SVT Terminated - Post-Episode Management",
          content: "After successful termination, prevent recurrence and plan long-term management",
          path: "svt_success",
          criteria: [
            "12-lead ECG in sinus rhythm (check for WPW: short PR, delta wave)",
            "Continuous monitoring for 4-6 hours (may recur)",
            "Patient education: Vagal maneuvers for future episodes",
            "**PHARMACOLOGICAL PROPHYLAXIS** (if frequent episodes):",
            "  - Beta-blockers: Metoprolol 25-100mg BID",
            "  - Calcium channel blockers: Diltiazem 120-360mg daily",
            "  - Avoid if WPW pattern present (can precipitate VF)",
            "**CATHETER ABLATION**: Definitive cure, >95% success rate for AVNRT and AVRT",
            "Refer to electrophysiology if: Frequent episodes, hemodynamic compromise, patient preference",
            "Discharge if stable after observation period",
            "Cardiology follow-up in 2-4 weeks",
          ],
        },

        // SVT Refractory
        {
          type: "intervention",
          title: "Refractory SVT - Alternative Medications",
          content: "Second-line agents if adenosine fails",
          path: "svt_refractory",
          criteria: [
            "**OPTION 1: DILTIAZEM** (preferred if adenosine failed):",
            "  - 0.25mg/kg IV over 2 minutes (typically 20mg for 70kg patient)",
            "  - Can repeat with 0.35mg/kg if needed after 15 minutes",
            "**OPTION 2: METOPROLOL**:",
            "  - 2.5-5mg IV over 2 minutes, repeat every 5 min (max 15mg)",
            "**OPTION 3: AMIODARONE** (if structural heart disease):",
            "  - 150mg IV over 10 minutes, then 1mg/min infusion",
            "**If all medications fail**: Synchronized cardioversion 50-100J",
            "Consider WPW if young patient with refractory SVT (do NOT use AV nodal blockers)",
            "Urgent cardiology consultation",
            "Transfer to monitored unit",
          ],
        },

        // ============ STABLE VT PATHWAY ============
        {
          type: "assessment",
          title: "Stable Monomorphic VT - Careful Evaluation",
          content: "Rare to have stable VT, but if hemodynamically stable, can try pharmacological approach",
          path: "stable_vt",
          urgent: true,
          criteria: [
            "Confirm VT: Wide complex (QRS ≥120ms), AV dissociation, capture beats, fusion beats",
            "Continuous monitoring with defibrillator pads applied",
            "Assess for underlying ischemia: Chest pain, ST changes, troponin",
            "Electrolytes: K >4.0, Mg >2.0 (correct immediately)",
            "Have crash cart ready - can deteriorate to unstable VT or VF any time",
            "**WARNING**: Low threshold for cardioversion if any deterioration",
          ],
        },
        {
          type: "intervention",
          title: "Stable VT - Pharmacological Termination",
          content: "Antiarrhythmic therapy attempt (only if truly stable)",
          path: "stable_vt",
          time: "Immediate",
          urgent: true,
          criteria: [
            "**AMIODARONE** (first-line for stable VT):",
            "  - 150mg IV over 10 minutes (can repeat once if needed)",
            "  - Then 1mg/min for 6 hours, then 0.5mg/min for 18 hours",
            "**LIDOCAINE** (alternative, especially if ischemic VT):",
            "  - 1-1.5mg/kg IV bolus (typically 75-100mg)",
            "  - If effective: infusion 1-4mg/min",
            "**PROCAINAMIDE** (if available, effective for VT):",
            "  - 20-50mg/min IV until VT terminates, hypotension, or 17mg/kg given",
            "**If VT persists or patient deteriorates**: Immediate synchronized cardioversion",
            "Correct underlying cause: ischemia, electrolytes, medications",
            "Urgent cardiology consultation for ICD evaluation",
          ],
        },
        {
          type: "assessment",
          title: "VT Post-Termination - Prevent Sudden Cardiac Death",
          content: "Critical evaluation for underlying cause and ICD consideration",
          path: "stable_vt",
          urgent: true,
          criteria: [
            "**IMMEDIATE WORKUP**:",
            "  - Troponin: Rule out acute MI (most common cause)",
            "  - Electrolytes: K, Mg, Ca - correct to high normal",
            "  - Echocardiography urgent: LV function (EF), structural disease",
            "  - Coronary angiography if ischemia suspected",
            "**ICD EVALUATION**: Mandatory cardiology referral",
            "  - Secondary prevention: VT with EF <35% or sustained VT",
            "  - Primary prevention: EF <35% despite optimal medical therapy",
            "**MEDICATIONS TO PREVENT RECURRENCE**:",
            "  - Amiodarone infusion, then oral loading (as per AF protocol)",
            "  - Beta-blocker: Metoprolol, Carvedilol (reduce VT risk)",
            "**ADMIT TO ICU/CCU**: Continuous monitoring, defibrillator available",
            "Address underlying cause: Revascularization if CAD, correct HF, etc.",
          ],
        },

        // ============ PREMATURE CONTRACTIONS PATHWAY ============
        {
          type: "assessment",
          title: "Premature Ventricular/Atrial Contractions (PVCs/PACs)",
          content: "Benign in most cases, but assess for underlying heart disease",
          path: "stable_premature",
          criteria: [
            "**PVCs**: Wide complex premature beats, compensatory pause",
            "**PACs**: Narrow complex premature beats, non-compensatory pause",
            "Assess PVC burden: Frequent if >10% of total beats (Holter monitor)",
            "**BENIGN FEATURES**: Isolated, unifocal, asymptomatic, normal heart",
            "**CONCERNING FEATURES**: Frequent (>10,000/day), multifocal, couplets/triplets, R-on-T",
            "Physical exam: Signs of structural heart disease or heart failure",
            "History: Palpitations, dizziness, syncope (concerning), or asymptomatic (benign)",
          ],
        },
        {
          type: "intervention",
          title: "PVC/PAC Workup & Management",
          content: "Rule out structural heart disease and modifiable risk factors",
          path: "stable_premature",
          criteria: [
            "**LABORATORY**: Electrolytes (K, Mg), thyroid function, CBC",
            "**12-LEAD ECG**: Baseline rhythm, assess PVC morphology",
            "**ECHOCARDIOGRAPHY**: Mandatory if frequent PVCs (>10%) or symptoms",
            "  - Assess LV function (PVC-induced cardiomyopathy if very frequent)",
            "  - Structural heart disease",
            "**HOLTER MONITOR**: 24-48 hour monitoring to quantify burden",
            "**EXERCISE STRESS TEST**: If symptoms with exertion or age >40 with risk factors",
            "**LIFESTYLE MODIFICATIONS**:",
            "  - Reduce caffeine, alcohol, smoking cessation",
            "  - Stress reduction, adequate sleep",
            "  - Treat underlying conditions: GERD, sleep apnea, anxiety",
          ],
        },
        {
          type: "decision",
          title: "PVC/PAC Treatment Decision",
          content: "Determine if treatment needed based on burden and symptoms",
          path: "stable_premature",
          branches: [
            {
              label: "Benign - No Treatment",
              path: "pvc_benign",
              description: "Infrequent, asymptomatic, normal heart structure and function"
            },
            {
              label: "Symptomatic or High Burden",
              path: "pvc_treat",
              description: "Frequent PVCs (>10%), symptoms, or reduced EF"
            },
          ],
        },

        // PVC Benign
        {
          type: "assessment",
          title: "Benign PVCs/PACs - Reassurance & Follow-up",
          content: "Most PVCs are benign and require only reassurance",
          path: "pvc_benign",
          criteria: [
            "**REASSURANCE**: Explain benign nature, very common in general population",
            "PVCs in normal hearts: Generally harmless, no increased mortality risk",
            "**LIFESTYLE**: Reduce triggers (caffeine, alcohol, stress, sleep deprivation)",
            "**NO MEDICATION NEEDED**: Antiarrhythmics have more risks than benefits for benign PVCs",
            "**FOLLOW-UP**: Repeat echo in 1-2 years if PVC burden high (>10%)",
            "Return if: Syncope, sustained palpitations, chest pain, worsening symptoms",
            "Patient education materials provided",
            "Can discharge with primary care follow-up",
          ],
        },

        // PVC Treatment
        {
          type: "intervention",
          title: "Symptomatic or Frequent PVCs - Treatment",
          content: "Medical or ablation therapy for symptomatic or high-burden PVCs",
          path: "pvc_treat",
          criteria: [
            "**INDICATIONS FOR TREATMENT**:",
            "  - PVC burden >10% with reduced EF (risk of PVC-induced cardiomyopathy)",
            "  - Highly symptomatic despite reassurance",
            "  - Frequent, multifocal, or complex PVCs",
            "**PHARMACOLOGICAL OPTIONS**:",
            "  - **Beta-blockers**: Metoprolol 25-100mg BID (first-line, safest)",
            "  - **Calcium channel blockers**: Diltiazem 120-360mg daily (if beta-blocker intolerant)",
            "  - **Flecainide or Propafenone**: Only if no structural heart disease",
            "  - **Amiodarone**: Reserved for refractory cases (toxicity concerns)",
            "**CATHETER ABLATION**: Consider if:",
            "  - PVC burden >10% with cardiomyopathy",
            "  - Refractory to medications or intolerant",
            "  - Patient preference (cure rate 70-90% for focal PVCs)",
            "Cardiology referral for consideration of ablation",
          ],
        },

        // ============ STABLE BRADYCARDIA PATHWAY ============
        {
          type: "assessment",
          title: "Stable Bradycardia - Identify Type & Cause",
          content: "Asymptomatic bradycardia - determine if physiologic or pathologic",
          path: "stable_brady",
          criteria: [
            "**12-LEAD ECG**: Identify specific rhythm",
            "  - Sinus bradycardia: P before every QRS, HR <60 bpm",
            "  - First-degree AV block: PR >200ms, all P waves conducted",
            "  - Second-degree AV block Type I (Wenckebach): Progressive PR prolongation then dropped beat",
            "  - Second-degree AV block Type II: Fixed PR with intermittent dropped beats",
            "  - Third-degree (complete) AV block: Complete AV dissociation",
            "  - Junctional rhythm: Absent P or retrograde P, HR 40-60 bpm",
            "**SYMPTOMS**: Dizziness, syncope, fatigue, dyspnea, confusion (if present, consider unstable)",
            "**CAUSES**: Medications (beta-blockers, CCBs, digoxin), athletic heart, hypothyroidism, increased ICP",
          ],
        },
        {
          type: "decision",
          title: "Bradycardia Type & Pacemaker Need",
          content: "Determine if pacemaker indication exists",
          path: "stable_brady",
          branches: [
            {
              label: "Physiologic Bradycardia",
              path: "brady_physiologic",
              description: "Athletes, sleep, young healthy individuals, asymptomatic"
            },
            {
              label: "Drug-Induced Bradycardia",
              path: "brady_drug",
              description: "Beta-blockers, CCBs, digoxin, amiodarone"
            },
            {
              label: "Symptomatic or High-Grade AV Block",
              path: "brady_pacer",
              description: "Mobitz II, complete heart block, symptomatic sinus node dysfunction"
            },
          ],
        },

        // Physiologic Bradycardia
        {
          type: "assessment",
          title: "Physiologic Bradycardia - Reassurance",
          content: "Normal variant, no treatment needed",
          path: "brady_physiologic",
          criteria: [
            "Common in: Athletes, young healthy adults, during sleep",
            "Sinus bradycardia with appropriate rate increase with activity",
            "No symptoms attributable to bradycardia",
            "Normal cardiac structure and function on echo",
            "**MANAGEMENT**: Reassurance, no treatment needed",
            "**FOLLOW-UP**: Only if develops symptoms",
            "Patient education: Explain normal variant",
            "Can discharge with primary care follow-up if needed",
          ],
        },

        // Drug-Induced Bradycardia
        {
          type: "intervention",
          title: "Drug-Induced Bradycardia - Medication Management",
          content: "Review and adjust medications causing bradycardia",
          path: "brady_drug",
          criteria: [
            "**REVIEW MEDICATIONS**: Beta-blockers, CCBs, digoxin, amiodarone, ivabradine",
            "**ASSESS NECESSITY**: Is medication still needed? Can dose be reduced?",
            "**CHECK DRUG LEVELS**: Digoxin level (therapeutic 0.5-2.0 ng/ml)",
            "**OPTIONS**:",
            "  - Reduce dose if clinically appropriate",
            "  - Switch to alternative medication (e.g., ARB instead of beta-blocker)",
            "  - Discontinue if risk > benefit",
            "**HOLD MEDICATIONS** temporarily if symptomatic",
            "Repeat ECG after medication adjustment (2-4 weeks)",
            "If symptomatic despite medication adjustment: Consider pacemaker",
            "Cardiology follow-up to reassess",
          ],
        },

        // Pacemaker Indication
        {
          type: "assessment",
          title: "Bradycardia with Pacemaker Indication",
          content: "Permanent pacemaker evaluation and implantation",
          path: "brady_pacer",
          urgent: true,
          criteria: [
            "**CLASS I INDICATIONS** (Definite need for pacemaker):",
            "  - Third-degree (complete) AV block with symptoms OR ventricular rate <40 bpm",
            "  - Mobitz Type II second-degree AV block (high risk of progression)",
            "  - Alternating bundle branch block",
            "  - Symptomatic sinus node dysfunction (syncope, severe fatigue)",
            "  - Chronotropic incompetence with symptoms",
            "**CLASS IIa INDICATIONS** (Reasonable to implant):",
            "  - Asymptomatic complete heart block with reduced EF or wide QRS",
            "  - Mobitz I with symptoms",
            "  - Sinus node dysfunction with HR <40 bpm and symptoms",
            "**WORKUP**: Echocardiography, electrolytes, thyroid, review medications",
            "**URGENT CARDIOLOGY REFERRAL**: For pacemaker evaluation and implantation",
          ],
        },
        {
          type: "intervention",
          title: "Pacemaker Implantation & Follow-up",
          content: "Permanent pacemaker implantation and post-procedure care",
          path: "brady_pacer",
          criteria: [
            "**PACEMAKER TYPES**:",
            "  - Single chamber (VVI): RV lead only, for AF with slow rate",
            "  - Dual chamber (DDD): RA + RV leads, maintains AV synchrony",
            "  - Biventricular (CRT): If heart failure with wide QRS and EF <35%",
            "**PRE-IMPLANT**: Consent, antibiotic prophylaxis (cefazolin 1-2g IV)",
            "**POST-IMPLANT CARE**:",
            "  - Chest X-ray: Confirm lead position, check for pneumothorax",
            "  - ECG: Verify pacing and sensing",
            "  - Wound care: Keep dry for 1 week, no arm raising above shoulder",
            "  - Device check before discharge",
            "**DISCHARGE PLANNING**:",
            "  - Pacemaker card provided",
            "  - Avoid MRI unless MRI-conditional pacemaker",
            "  - Device clinic follow-up in 2-4 weeks, then every 3-6 months",
            "  - Patient education on pacemaker function and precautions",
          ],
        },

        // ============ FINAL STEPS - GENERAL ============
        {
          type: "assessment",
          title: "Arrhythmia Discharge Planning & Prevention",
          content: "Before discharge, ensure proper follow-up and education",
          criteria: [
            "**DOCUMENTATION**: Final diagnosis, ECG interpretation, treatment provided",
            "**MEDICATION RECONCILIATION**: Review all medications, provide clear instructions",
            "**ANTICOAGULATION**: INR monitoring plan if on warfarin, DOAC adherence counseling",
            "**FOLLOW-UP ARRANGEMENTS**:",
            "  - Cardiology appointment scheduled",
            "  - Primary care follow-up",
            "  - Device clinic if pacemaker/ICD implanted",
            "**PATIENT EDUCATION**:",
            "  - Diagnosis explanation in lay terms",
            "  - Warning signs: When to return to ED (syncope, chest pain, severe palpitations)",
            "  - Lifestyle modifications: Reduce alcohol, caffeine, smoking cessation",
            "  - Medication importance and side effects",
            "**DRIVING RESTRICTIONS**: If syncope, VT, or ICD shock - no driving until cleared by cardiologist",
            "**DISCHARGE SUMMARY**: Provided to patient and sent to follow-up physicians",
          ],
        },
        {
          type: "intervention",
          title: "Long-term Arrhythmia Management & Monitoring",
          content: "Ongoing care and surveillance for arrhythmia patients",
          criteria: [
            "**REGULAR MONITORING**:",
            "  - ECG at each cardiology visit",
            "  - Holter or event monitor if symptoms persist",
            "  - Device interrogation every 3-6 months if pacemaker/ICD",
            "**ANTICOAGULATION MONITORING**: INR monthly if warfarin, annual renal function if DOAC",
            "**ECHOCARDIOGRAPHY**: Annually or if change in symptoms",
            "**MEDICATION ADJUSTMENTS**: Titrate to symptoms and side effects",
            "**LIFESTYLE OPTIMIZATION**:",
            "  - Weight management, exercise (cardiac rehab if appropriate)",
            "  - Treat sleep apnea (major AF trigger)",
            "  - Alcohol moderation or abstinence (especially for AF)",
            "  - Stress management",
            "**ADVANCED THERAPIES**: Consider ablation if frequent recurrence despite medications",
            "**SHARED DECISION-MAKING**: Involve patient in treatment goals and preferences",
          ],
        },
      ]}
    />
  );
}
