import { PathwayFlowchart } from "../PathwayFlowchart";

export function TuberculosisPathway() {
  return (
    <PathwayFlowchart
      title="Tuberculosis (TB) Pathway"
      description="Evidence-based TB management following Indonesian National TB Program (2020) and WHO End TB Strategy"
      steps={[
        {
          type: "start",
          title: "Suspected Pulmonary TB",
          content: "Cough ≥2 weeks + constitutional symptoms (fever, night sweats, weight loss)",
          time: "Day 0",
        },
        {
          type: "assessment",
          title: "Initial TB Screening & Diagnostics",
          content: "Rapid diagnosis crucial for treatment and infection control",
          time: "Same day service",
          criteria: [
            "Detailed history: Duration of cough, hemoptysis, contact with TB patient, HIV status, prior TB treatment",
            "Constitutional symptoms: Fever (usually low-grade), night sweats, weight loss, fatigue",
            "Physical exam: Cachexia, lymphadenopathy, lung findings (may be normal)",
            "Chest X-ray: Cavitation, infiltrates, pleural effusion (typical upper lobe)",
            "Sputum collection: 2-3 samples (spot-morning-spot)",
            "GeneXpert MTB/RIF (if available) - GOLD STANDARD: Rapid diagnosis + rifampicin resistance detection in 2 hours",
            "Sputum smear AFB (if no GeneXpert): 3 samples, Ziehl-Neelsen staining",
            "HIV test: MANDATORY for all TB patients",
          ],
        },
        {
          type: "decision",
          title: "GeneXpert or Smear Result?",
          content: "Bacteriological confirmation of TB",
          branches: [
            {
              label: "Positive for MTB",
              path: "confirmed-tb",
              description: "Bacteriologically confirmed TB",
            },
            {
              label: "Negative - Clinical TB Suspected",
              path: "clinical-diagnosis",
              description: "High clinical suspicion despite negative tests",
            },
          ],
        },

        // CLINICAL DIAGNOSIS PATHWAY (Negative tests but high suspicion)
        {
          type: "assessment",
          title: "Clinical TB Diagnosis Criteria",
          content: "Evaluate for empiric TB treatment despite negative bacteriology",
          path: "clinical-diagnosis",
          criteria: [
            "Chest X-ray highly suggestive of TB (cavitation, infiltrates)",
            "No response to broad-spectrum antibiotics (exclude bacterial pneumonia)",
            "HIV-positive with compatible symptoms (smear may be negative)",
            "Extrapulmonary TB suspected (lymph node, pleural, etc.)",
            "Strong epidemiological link (household TB contact)",
            "Repeat sputum samples if possible",
            "Consider bronchoscopy with BAL if available",
          ],
        },
        {
          type: "decision",
          title: "Sufficient Evidence for Clinical TB?",
          content: "Expert committee or physician decision",
          path: "clinical-diagnosis",
          branches: [
            {
              label: "Yes - Empiric TB Treatment",
              path: "confirmed-tb",
              description: "Start treatment, monitor response",
            },
            {
              label: "No - Alternative Diagnosis",
              path: "not-tb",
              description: "Investigate other causes",
            },
          ],
        },
        {
          type: "intervention",
          title: "Alternative Diagnosis Workup",
          content: "Not TB - consider other lung diseases",
          path: "not-tb",
          criteria: [
            "Bacterial pneumonia: Sputum culture, appropriate antibiotics",
            "Fungal infection: Aspergilloma, histoplasmosis (serology, culture)",
            "Lung cancer: CT chest, bronchoscopy, biopsy",
            "Bronchiectasis: HRCT chest",
            "Sarcoidosis: Biopsy, ACE levels",
            "COPD exacerbation",
            "Follow appropriate disease pathway",
          ],
        },

        // CONFIRMED TB PATHWAY
        {
          type: "assessment",
          title: "Check GeneXpert Rifampicin Resistance",
          content: "Critical to detect drug-resistant TB early",
          path: "confirmed-tb",
          urgent: true,
          criteria: [
            "GeneXpert result: MTB detected, Rifampicin resistance detected/not detected",
            "If RIF RESISTANCE: MDR-TB suspected → refer to DR-TB center",
            "If GeneXpert unavailable: Assume drug-sensitive, send culture + DST",
            "Risk factors for DR-TB: Previous TB treatment, contact with DR-TB patient, treatment failure",
          ],
        },
        {
          type: "decision",
          title: "Rifampicin Resistance Detected?",
          content: "GeneXpert RIF resistance = presumed MDR-TB",
          path: "confirmed-tb",
          branches: [
            {
              label: "RIF Resistant (MDR-TB)",
              path: "mdr-tb",
              description: "Refer to DR-TB program urgently",
            },
            {
              label: "RIF Sensitive (Drug-Sensitive TB)",
              path: "ds-tb",
              description: "Standard TB treatment",
            },
          ],
        },

        // MDR-TB PATHWAY
        {
          type: "intervention",
          title: "MDR-TB Referral - URGENT",
          content: "Multi-drug resistant TB requires specialized treatment",
          path: "mdr-tb",
          urgent: true,
          criteria: [
            "IMMEDIATE referral to designated DR-TB treatment center",
            "Isolate patient (N95 masks, negative pressure room if available)",
            "Send sputum for culture + full drug susceptibility testing (DST)",
            "HIV test if not done",
            "DO NOT start standard TB treatment",
            "May start empiric MDR-TB regimen while awaiting transfer",
            "Contact tracing and screening household members",
          ],
        },
        {
          type: "intervention",
          title: "MDR-TB Treatment Regimen",
          content: "Longer, more complex treatment requiring expert management",
          path: "mdr-tb",
          urgent: true,
          time: "9-20 months",
          criteria: [
            "All-oral shorter regimen (9-11 months) if eligible: Bedaquiline-based regimen",
            "Conventional regimen (18-20 months) if not eligible for shorter",
            "Medications: Bedaquiline, Linezolid, Levofloxacin/Moxifloxacin, Clofazimine, Cycloserine",
            "Daily DOT (Directly Observed Therapy) MANDATORY",
            "Monthly sputum culture + DST",
            "Monitor for adverse effects: Neuropathy, QT prolongation, hepatitis",
            "Treatment success rate ~75% (vs 85% for DS-TB)",
          ],
        },

        // DRUG-SENSITIVE TB PATHWAY
        {
          type: "assessment",
          title: "Classify TB Patient Category",
          content: "Determine if new TB patient or retreatment case",
          path: "ds-tb",
          criteria: [
            "NEW TB CASE: Never treated for TB OR treated <1 month",
            "RETREATMENT: Relapse, treatment failure, or lost to follow-up",
            "HIV status: Critical for dosing and monitoring",
            "Pregnancy status: Streptomycin contraindicated",
            "Baseline labs: LFTs (hepatotoxicity risk), creatinine, CBC",
            "Baseline weight (dosing based on weight bands)",
          ],
        },
        {
          type: "decision",
          title: "New TB Case or Retreatment?",
          content: "Treatment regimen differs slightly",
          path: "ds-tb",
          branches: [
            {
              label: "New TB Case",
              path: "new-tb",
              description: "First-line 6-month regimen",
            },
            {
              label: "Retreatment (Relapse/Failure)",
              path: "retreatment-tb",
              description: "Extended regimen with close monitoring",
            },
          ],
        },

        // NEW TB CASE PATHWAY
        {
          type: "intervention",
          title: "New TB Case - Standard 6-Month Regimen",
          content: "Intensive phase 2 months + Continuation phase 4 months",
          path: "new-tb",
          time: "6 months total",
          criteria: [
            "INTENSIVE PHASE (2 months): HRZE (Isoniazid + Rifampicin + Pyrazinamide + Ethambutol) DAILY",
            "Fixed-Dose Combination (FDC) preferred: Single tablet with all 4 drugs",
            "Dosing by weight band: 30-39kg, 40-54kg, 55-70kg, >70kg",
            "Example 55-70kg: 3 tablets of 4FDC (150mg INH + 150mg RIF + 400mg PZA + 275mg EMB)",
            "DOT recommended, especially intensive phase",
            "Pyridoxine (Vitamin B6) 10mg daily to prevent INH neuropathy",
          ],
        },
        {
          type: "monitoring",
          title: "Intensive Phase Monitoring",
          content: "Close monitoring during first 2 months",
          path: "new-tb",
          time: "Months 1-2",
          urgent: true,
          criteria: [
            "SPUTUM SMEAR at end of month 2 (CRITICAL - assess conversion)",
            "Monthly weight (adjust dosing if weight changes >10%)",
            "Monthly symptom assessment: Cough, fever, weight gain",
            "Monitor for adverse effects: Hepatotoxicity (jaundice, nausea), visual changes (EMB), hyperuricemia (PZA), peripheral neuropathy",
            "LFTs if symptoms of hepatitis (ALT >3x normal OR >5x if asymptomatic = stop drugs)",
            "Adherence counseling at each visit",
            "Contact tracing: Screen household members",
          ],
        },
        {
          type: "decision",
          title: "Sputum Conversion at Month 2?",
          content: "End of intensive phase assessment",
          path: "new-tb",
          branches: [
            {
              label: "Smear Negative - Good Response",
              path: "continuation-phase",
              description: "Switch to continuation phase",
            },
            {
              label: "Smear Positive - Poor Response",
              path: "extended-intensive",
              description: "Extend intensive phase",
            },
          ],
        },
        {
          type: "intervention",
          title: "Extended Intensive Phase",
          content: "Continue HRZE for 1 more month if not converted",
          path: "extended-intensive",
          urgent: true,
          criteria: [
            "Continue HRZE daily for additional month (month 3)",
            "Repeat sputum at end of month 3",
            "If STILL positive at month 3: Suspect treatment failure or resistance",
            "Send sputum for culture + DST",
            "Consider MDR-TB if no improvement",
            "Check adherence - most common cause of non-conversion",
          ],
        },
        {
          type: "intervention",
          title: "Continuation Phase - 4 Months HR",
          content: "Isoniazid + Rifampicin only for 4 months",
          path: "continuation-phase",
          time: "Months 3-6",
          criteria: [
            "HR (Isoniazid 300mg + Rifampicin 450-600mg) daily x 4 months",
            "FDC preferred: 2-3 tablets depending on weight",
            "Can consider 3x weekly DOT in continuation phase (but daily preferred for HIV+)",
            "Continue Pyridoxine 10mg daily",
            "Monthly visits for drug pickup and monitoring",
          ],
        },
        {
          type: "monitoring",
          title: "Continuation Phase Monitoring",
          content: "Monthly follow-up to ensure completion",
          path: "continuation-phase",
          time: "Months 3-6",
          criteria: [
            "Monthly clinic visits",
            "Sputum smear at month 5 (optional, to confirm continued negativity)",
            "End of treatment sputum (month 6): Should be negative",
            "Monitor adherence: Pill counts, DOT cards",
            "Monitor for relapse: Return of symptoms",
            "Weight gain expected (good prognostic sign)",
            "Chest X-ray at end of treatment (optional, for baseline)",
          ],
        },
        {
          type: "discharge",
          title: "TB Treatment Completed Successfully",
          content: "Cured - no active TB disease",
          path: "continuation-phase",
          criteria: [
            "Completed 6 months of treatment (2 HRZE + 4 HR)",
            "End-of-treatment sputum negative (or not done if unavailable)",
            "Symptom-free: No cough, fever, weight gain achieved",
            "Classification: CURED (if smear-positive at start + negative at end) or TREATMENT COMPLETED",
            "Post-treatment follow-up at 3, 6, 12, 24 months (screen for relapse)",
            "Patient education: Return if cough >2 weeks recurs",
            "Household screening completed",
            "Isoniazid preventive therapy for household contacts if indicated",
          ],
        },

        // RETREATMENT TB PATHWAY
        {
          type: "assessment",
          title: "Retreatment TB Assessment",
          content: "Higher risk of drug resistance - need culture + DST",
          path: "retreatment-tb",
          urgent: true,
          criteria: [
            "MANDATORY: Sputum culture + full drug susceptibility testing (DST)",
            "GeneXpert if not already done (check RIF resistance)",
            "Detailed history: When was prior treatment? Completed or interrupted? Response?",
            "Check prior treatment card for regimen and adherence",
            "Higher suspicion for MDR-TB",
            "While awaiting DST results: Start empiric retreatment regimen",
          ],
        },
        {
          type: "intervention",
          title: "Retreatment Regimen - 8 Months",
          content: "Extended treatment with Streptomycin in intensive phase",
          path: "retreatment-tb",
          time: "8 months (2HRZES/1HRZE/5HRE)",
          criteria: [
            "Month 1-2: HRZES (H+R+Z+E + Streptomycin IM daily)",
            "Month 3: HRZE (stop Streptomycin)",
            "Month 4-8: HRE (5 months continuation)",
            "Streptomycin 15mg/kg IM daily (max 1g) - or 750mg if >60yo",
            "If Streptomycin contraindicated (pregnancy, renal failure): Use HRZE throughout",
            "DOT MANDATORY for retreatment cases",
          ],
        },
        {
          type: "monitoring",
          title: "Retreatment Monitoring - Intensive",
          content: "Very close monitoring for treatment failure",
          path: "retreatment-tb",
          time: "Months 1-3",
          urgent: true,
          criteria: [
            "Sputum smear MONTHLY during intensive phase",
            "Culture + DST results pending (may take 6-8 weeks)",
            "If smear POSITIVE at month 3: TREATMENT FAILURE → Switch to MDR-TB regimen",
            "Monitor for Streptomycin toxicity: Hearing loss (audiometry), vertigo, renal function",
            "Monthly LFTs (high hepatotoxicity risk)",
            "Strict adherence monitoring",
          ],
        },
        {
          type: "decision",
          title: "DST Results Received?",
          content: "Check for drug resistance",
          path: "retreatment-tb",
          branches: [
            {
              label: "Sensitive to All Drugs",
              path: "retreatment-continue",
              description: "Continue current regimen",
            },
            {
              label: "Resistance Detected",
              path: "mdr-tb",
              description: "Switch to DR-TB regimen",
            },
          ],
        },
        {
          type: "monitoring",
          title: "Complete Retreatment Course",
          content: "Finish 8-month regimen if drug-sensitive",
          path: "retreatment-continue",
          time: "Months 4-8",
          criteria: [
            "Continue HRE x 5 months",
            "Monthly clinic visits",
            "Sputum at month 5 and month 8 (end of treatment)",
            "Watch for treatment failure (rare if DST shows sensitivity)",
            "Monitor adherence carefully (prior default puts at high risk)",
          ],
        },
        {
          type: "discharge",
          title: "Retreatment TB - Cured",
          content: "Successfully completed retreatment",
          path: "retreatment-continue",
          criteria: [
            "Completed 8 months treatment",
            "End-of-treatment sputum negative",
            "Symptom-free, weight gain",
            "Higher relapse risk than new cases - close follow-up",
            "Monthly follow-up for 6 months, then 3-monthly for 2 years",
            "Patient education on adherence importance",
            "Any future recurrence = high suspicion for MDR-TB",
          ],
        },

        // HIV-TB CO-INFECTION (can branch from any pathway)
        {
          type: "assessment",
          title: "HIV-TB Co-infection Management",
          content: "Special considerations for HIV-positive TB patients",
          criteria: [
            "Start TB treatment FIRST (within 2 weeks of diagnosis)",
            "Start ART EARLY: 2 weeks after TB treatment (8 weeks if TB meningitis)",
            "CD4 count to guide ART timing",
            "Same TB regimen as HIV-negative (6 months)",
            "Daily therapy preferred over intermittent",
            "Watch for IRIS (Immune Reconstitution Inflammatory Syndrome) 2-8 weeks after starting ART",
            "Cotrimoxazole prophylaxis (960mg daily) to prevent opportunistic infections",
            "Drug interactions: Rifampicin reduces ART levels - adjust doses",
            "Higher mortality risk - close monitoring",
          ],
        },
      ]}
    />
  );
}
