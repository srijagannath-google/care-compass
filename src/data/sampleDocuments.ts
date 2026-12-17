import { DocumentExtractionResult } from '../types/index.ts';

export const SAMPLE_DOCUMENTS: DocumentExtractionResult[] = [
  {
    id: 'sample-1',
    documentId: 'SMH-2026-9812',
    title: 'Springfield Memorial Hospital Discharge Summary',
    fileName: 'Hospital_Discharge_Summary_Springfield_Memorial.pdf',
    fileType: 'Hospital Discharge Summary',
    documentType: 'Clinical Discharge',
    fileSize: '1.8 MB',
    uploadTimestamp: '2026-10-07 10:14 AM CST',
    status: 'verified',
    clientName: 'Arthur Henderson',
    source: 'Springfield Memorial Hospital - Neurological Step-Down Unit',
    rawText: `SPRINGFIELD MEMORIAL HOSPITAL - POST-ACUTE DISCHARGE NOTE
Patient: Arthur Henderson | DOB: 04/12/1950 (Age 76) | County: Peoria County, IL
Admit Diagnosis: Acute Ischemic CVA (Stroke) with Left Hemiparesis
Discharge Date: 10/06/2026 | Disposition: Home with Family Caregiver (Daughter Sarah)
Functional Assessment:
- DON-R Composite Functional Score: 36 (Minimum threshold for Illinois CCP: 29)
- Ambulation: Moderate assist required; uses wheeled walker. Fall risk: HIGH.
- ADL Impairments: Bathing (3), Transferring (3), Toileting (2), Grooming (2)
- IADL Impairments: Meal Prep (3), Laundry (3), Medication Management (3)
- Cognitive Status: Mild cognitive slowdown secondary to stroke (MoCA 22/30)
Financial / Social Context:
- Non-exempt Liquid Checking/Savings: $12,400 (Illinois Medicaid Limit: $17,500)
- Monthly Income: $1,480 Social Security retirement
- Primary Residence: Peoria, IL (Homestead exempt)
Recommendations: Community Care Program in-home homemaker 15 hrs/wk, cellular Emergency Home Response Pendant, Home-delivered meals.`,
    confidenceScore: 0.984,
    patient: {
      fullName: 'Arthur Henderson',
      dob: '1950-04-12',
      age: 76,
      county: 'Peoria County',
      ssnMasked: '***-**-4912',
      veteranStatus: false
    },
    clinicalFindings: {
      primaryDiagnoses: [
        'Acute Ischemic Cerebrovascular Accident (Left Hemiparesis)',
        'Hypertension Stage 2',
        'History of Fall with Pelvic Contusion'
      ],
      mobilityLevel: 'Assisted (Cane/Walker)',
      adlScore: 48,
      iadlScore: 35,
      donScore: 36,
      fallRisk: 'Severe',
      cognitiveImpairment: 'Mild Cognitive Impairment (MoCA 22/30)',
      supervisionRequired: true
    },
    clinicalMetrics: {
      donScore: 36,
      adlDeficits: ['Bathing', 'Transferring', 'Toileting', 'Medication Management', 'Meal Prep'],
      cognitiveScore: 'MCI Post-Stroke (MoCA 22/30)',
      fallRiskLevel: 'Severe'
    },
    financialFindings: {
      monthlyIncome: 1480,
      totalCountableAssets: 12400,
      isUnderMedicaidCeiling: true,
      homeOwnershipStatus: 'Owns primary home (Exempt)'
    },
    financialMetrics: {
      liquidAssets: 12400,
      monthlyIncome: 1480,
      isMedicaidEligibleAssetWise: true,
      isHomeExempt: true
    },
    flags: [
      'High Fall Risk: Documented fall with pelvic contusion within last 30 days.',
      'Prescription reconciliation mandatory within 48 hours to prevent stroke re-hospitalization.',
      'Caregiver burden noted: Daughter Sarah is primary provider; CCP respite recommended.'
    ],
    statutoryProgramsQualified: [
      'Illinois Community Care Program (CCP) In-Home Care (320 ILCS 42/)',
      'Emergency Home Response Cellular Pendant (EHRS)',
      'Home-Delivered Nutrition Program (Meals on Wheels)',
      'HFS Medicaid Long-Term Care Waiver Support'
    ],
    prefilledApplicationData: {
      applicantName: 'Arthur Henderson',
      dob: '1950-04-12',
      county: 'Peoria County',
      donScore: 36,
      liquidAssets: 12400,
      monthlyIncome: 1480,
      homeExempt: true,
      recommendedWeeklyHomemakerHours: 15,
      targetCCU: 'Central Illinois Area Agency on Aging (Area 07)'
    },
    eligibilityOutcome: {
      communityCareProgramEligible: true,
      medicaidLongTermCareEligible: true,
      respiteVoucherEligible: true,
      veteranAidEligible: false,
      rationale: [
        'DON-R score of 36 exceeds the statutory minimum threshold of 29 for the Illinois Community Care Program (CCP).',
        'Countable non-exempt assets ($12,400) comply with the updated Illinois Medicaid ceiling of $17,500.',
        'Primary residence in Peoria County is homestead-exempt under Illinois Admin Code Title 89.',
        'Documented severe fall risk and need for in-home homemaker and personal emergency pendant.'
      ],
      recommendedNextSteps: [
        'Fast-track automated referral to West Central Illinois Care Coordination Unit (CCU).',
        'Enroll in Home-Delivered Meals (CCP Nutrition Program) starting upon hospital discharge.',
        'Authorize cellular Emergency Home Response Pendant under Illinois Care Connections.',
        'Submit automated pre-populated intake to HFS Application for Benefits Eligibility (ABE).'
      ],
      missingDocuments: []
    }
  },
  {
    id: 'sample-2',
    documentId: 'NM-COG-2026-441',
    title: 'Northwestern Memorial Mini-Cog Clinical Assessment',
    fileName: 'Cognitive_Evaluation_MiniCog_Northwestern.pdf',
    fileType: 'Cognitive & ADL Clinical Assessment',
    documentType: 'Memory / Cognitive',
    fileSize: '2.4 MB',
    uploadTimestamp: '2026-10-07 11:22 AM CST',
    status: 'verified',
    clientName: 'Carmen Morales (Care Recipient: Elena Morales)',
    source: 'Northwestern Medicine Cognitive Neurology Clinic - Chicago, IL',
    rawText: `NORTHWESTERN MEDICINE MEMORY DISORDERS CLINIC
Patient: Carmen Morales | DOB: 09/18/1945 (Age 81) | County: Cook County (Chicago), IL
Accompanied by: Elena Morales (Daughter & Full-Time Unpaid Family Caregiver)
Neuropsychological Evaluation:
- Mini-Cog Score: 1/5 (Abnormal clock drawing, 0/3 delayed word recall)
- Clinical Diagnosis: Major Neurocognitive Disorder consistent with Alzheimer's Disease (Moderate Stage)
- DON-R Functional Needs Score: 44 (High institutional-level of care)
- Nocturnal Wandering Risk: Present. Patient attempted to exit apartment at 2:00 AM on 09/24/2026.
Caregiver Burden Assessment:
- Zarit Caregiver Burden Score: 23 (Severe Caregiver Strain). Elena is balancing employment with caregiving.
Financial Analysis:
- Liquid Savings: $8,900 (Substantially below Illinois $17,500 limit)
- Monthly Income: $1,120 SSI
Recommendations: Urgent enrollment in State $1,500 Emergency Respite Voucher, Adult Day Memory Care (3 days/wk at St. Mary's), and Assistive Door Sensors.`,
    confidenceScore: 0.978,
    patient: {
      fullName: 'Carmen Morales',
      dob: '1945-09-18',
      age: 81,
      county: 'Cook County',
      ssnMasked: '***-**-7821',
      veteranStatus: false
    },
    clinicalFindings: {
      primaryDiagnoses: [
        'Major Neurocognitive Disorder due to Alzheimer\'s Disease (Moderate Stage)',
        'Gait Disturbance & Nocturnal Wandering Risk',
        'Osteoarthritis Bilateral Knees'
      ],
      mobilityLevel: 'Assisted (Cane/Walker)',
      adlScore: 42,
      iadlScore: 20,
      donScore: 44,
      fallRisk: 'Moderate',
      cognitiveImpairment: 'Moderate Alzheimer\'s/Dementia',
      supervisionRequired: true
    },
    clinicalMetrics: {
      donScore: 44,
      adlDeficits: ['Dressing', 'Wandering Prevention', 'Hygiene', 'Medication Management', 'Locomotion'],
      cognitiveScore: 'Mini-Cog 1/5 (Moderate Alzheimer\'s)',
      fallRiskLevel: 'Moderate'
    },
    financialFindings: {
      monthlyIncome: 1120,
      totalCountableAssets: 8900,
      isUnderMedicaidCeiling: true,
      homeOwnershipStatus: 'Renting'
    },
    financialMetrics: {
      liquidAssets: 8900,
      monthlyIncome: 1120,
      isMedicaidEligibleAssetWise: true,
      isHomeExempt: true
    },
    flags: [
      'Nocturnal Wandering Risk: High risk of elopement, door sensors recommended.',
      'Caregiver Burnout: Elena scores 23 on Zarit Scale, qualifies for $1,500 emergency respite grant.',
      'Urgent Placement: St. Mary\'s Adult Day Center currently has 2 open slots.'
    ],
    statutoryProgramsQualified: [
      'Illinois Emergency Caregiver Respite Voucher ($1,500 - 320 ILCS 70/25-10)',
      'Licensed Adult Day Care Memory Program (320 ILCS 42/)',
      'Illinois Assistive Technology Program (WanderGuard door alerts)',
      'Family Caregiver Support Act Direct Counseling'
    ],
    prefilledApplicationData: {
      applicantName: 'Carmen Morales',
      caregiverName: 'Elena Morales',
      dob: '1945-09-18',
      county: 'Cook County',
      donScore: 44,
      liquidAssets: 8900,
      zaritScore: 23,
      respiteRequested: '$1,500 Emergency Respite Grant',
      targetDayCenter: 'St. Mary\'s Adult Day Center (Lincoln Park)'
    },
    eligibilityOutcome: {
      communityCareProgramEligible: true,
      medicaidLongTermCareEligible: true,
      respiteVoucherEligible: true,
      veteranAidEligible: false,
      rationale: [
        'DON-R score of 44 confirms high level-of-care requirements for adult day memory care.',
        'Countable liquid assets ($8,900) well within Illinois allowable limit ($17,500).',
        'Family caregiver (Elena Morales, daughter) verified under 320 ILCS 70 Family Caregiver Act.',
        'High nocturnal wandering risk triggers priority Adult Day Services with specialized memory care.'
      ],
      recommendedNextSteps: [
        'Issue $1,500 State Emergency Respite Voucher for immediate caregiver relief.',
        'Reserve 3 days/week placement at St. Mary\'s Adult Day Center (Lincoln Park, Cook Co.).',
        'Dispatch WanderGuard door sensor kit through Illinois Assistive Technology Program.',
        'Schedule virtual caregiver counseling and dementia support group.'
      ],
      missingDocuments: []
    }
  },
  {
    id: 'sample-3',
    documentId: 'DD214-NAV-1972-774',
    title: 'DoD Form DD-214 Certificate of Release / Discharge',
    fileName: 'Military_Discharge_DD214_Vance.pdf',
    fileType: 'Military DD-214 Record',
    documentType: 'Military Record',
    fileSize: '950 KB',
    uploadTimestamp: '2026-10-07 01:15 PM CST',
    status: 'verified',
    clientName: 'Thomas Vance (Caregiver: Marcus Vance)',
    source: 'U.S. National Personnel Records Center / IDVA St. Clair County',
    rawText: `REPORT OF SEPARATION - ARMED FORCES OF THE UNITED STATES (DD FORM 214)
Veteran: Thomas E. Vance | DOB: 01/30/1942 (Age 84) | County: St. Clair County (Belleville), IL
Branch: United States Navy | Service Dates: 08/1966 - 11/1972 | Character of Service: HONORABLE
Decorations: Vietnam Service Medal with 2 Bronze Stars, National Defense Service Medal
Disability & Functional Context:
- Service-Connected Parkinsonian Tremor and Neuropathy (Total and Permanent Disability)
- DON-R Functional Need Score: 49 (Confinement to wheelchair, requires two-person transfer)
- Current Residence: Belleville, IL. Primary entrance has four steep concrete stairs with no ramp.
- Son Marcus provides daily physical transfers and is requesting disability accessibility modifications.
Financial Summary:
- Countable Liquid Savings: $16,100 (Below Illinois $17,500 cap)
- Monthly Income: $2,450 (VA Disability + Social Security)
Statutory Entitlements:
- Public Act 103-0621: 100% Waiver of Local Municipal Building Permit Fees for Disability Ramp.
- VA Aid & Attendance pension eligibility up to $2,229/month.`,
    confidenceScore: 0.992,
    patient: {
      fullName: 'Thomas Vance',
      dob: '1942-01-30',
      age: 84,
      county: 'St. Clair County',
      ssnMasked: '***-**-3301',
      veteranStatus: true
    },
    clinicalFindings: {
      primaryDiagnoses: [
        'Parkinsonian Syndrome (Service-Connected Combat Veteran)',
        'Sensorineural Hearing Loss',
        'Severe Balance & Vestibular Impairment'
      ],
      mobilityLevel: 'Wheelchair Bound',
      adlScore: 32,
      iadlScore: 18,
      donScore: 49,
      fallRisk: 'Severe',
      cognitiveImpairment: 'None (Alert and oriented)',
      supervisionRequired: true
    },
    clinicalMetrics: {
      donScore: 49,
      adlDeficits: ['Wheelchair Transfer', 'Bathing', 'Dressing', 'Ambulation', 'Stair Climbing'],
      cognitiveScore: 'Cognitively Intact',
      fallRiskLevel: 'Severe'
    },
    financialFindings: {
      monthlyIncome: 2450,
      totalCountableAssets: 16100,
      isUnderMedicaidCeiling: true,
      homeOwnershipStatus: 'Owns primary home (Exempt)'
    },
    financialMetrics: {
      liquidAssets: 16100,
      monthlyIncome: 2450,
      isMedicaidEligibleAssetWise: true,
      isHomeExempt: true
    },
    flags: [
      'Wheelchair Egress Hazard: 4 concrete steps at front porch block emergency exit.',
      'Dual-Eligibility: Qualifies for both VA Aid & Attendance and Illinois CCP simultaneously.',
      'Fee Exemption Ready: City of Belleville building permit fees waived under P.A. 103-0621.'
    ],
    statutoryProgramsQualified: [
      'P.A. 103-0621: 100% Municipal Permit Fee Waiver for Wheelchair Ramp',
      'VA Aid & Attendance Pension Enhancement (up to $2,229/mo)',
      'VA Program of Comprehensive Assistance for Family Caregivers (PCAFC)',
      'Illinois Department of Veterans\' Affairs (IDVA) Service Officer Direct Connect'
    ],
    prefilledApplicationData: {
      applicantName: 'Thomas Vance',
      veteranBranch: 'United States Navy',
      serviceEra: 'Vietnam Era (Honorable)',
      caregiverName: 'Marcus Vance',
      dob: '1942-01-30',
      county: 'St. Clair County',
      donScore: 49,
      liquidAssets: 16100,
      requestedModification: 'Wheelchair Ramp Permit Fee Exemption Certificate (P.A. 103-0621)',
      targetVSO: 'St. Clair County IDVA Office (Belleville)'
    },
    eligibilityOutcome: {
      communityCareProgramEligible: true,
      medicaidLongTermCareEligible: true,
      respiteVoucherEligible: true,
      veteranAidEligible: true,
      rationale: [
        'Honorable Discharge (DD-214) during Vietnam Era with combat ribbon verifies wartime service.',
        'DON-R score of 49 and wheelchair confinement qualifies for maximum VA Aid & Attendance pension tier.',
        'Eligible for State of Illinois P.A. 103-0621: 100% waiver of local municipal building permit fees for wheelchair access ramp.',
        'Priority access to Southwestern Illinois Area Agency on Aging & IDVA VSO assignment.'
      ],
      recommendedNextSteps: [
        'Generate and download P.A. 103-0621 Municipal Permit Fee Exemption Certificate.',
        'Direct electronic referral to local St. Clair County Veteran Service Officer (VSO).',
        'Apply for VA PCAFC (Program of Comprehensive Assistance for Family Caregivers) monthly caregiver stipend.',
        'Check bed status at Manteno and Anna Illinois Veterans\' Homes for long-term planning.'
      ],
      missingDocuments: []
    }
  },
  {
    id: 'sample-4',
    documentId: 'HFS-ASSET-2026-109',
    title: 'HFS Medicaid Long-Term Care Asset & Income Audit',
    fileName: 'Medicaid_Asset_Financial_Statement_Audit.pdf',
    fileType: 'Medicaid Bank & Asset Statement',
    documentType: 'Financial Audit',
    fileSize: '3.1 MB',
    uploadTimestamp: '2026-10-07 01:45 PM CST',
    status: 'flagged',
    clientName: 'Brenda Washington (Kinship Family)',
    source: 'Sangamon County DHS Family Community Resource Center - Springfield, IL',
    rawText: `ILLINOIS DEPARTMENT OF HEALTHCARE & FAMILY SERVICES (HFS)
Medicaid Long-Term Care Financial Asset & Income Verification
Client: Brenda Washington | DOB: 11/04/1959 (Age 67) | County: Sangamon County (Springfield), IL
Household Composition: Grandmother (Head of Household), Grandson Tyler (Age 8), Granddaughter Maya (Age 6)
Financial Asset Audit:
- Liquid Checking Account (Illinois National Bank): $15,700
- Minor Dependents' Uniform Gift to Minors (UGMA) Educational Savings: $2,500
- Gross Countable Liquid Assets: $18,200 (Ceiling without Kinship Exclusion: $17,500 -> Exceeds by $700)
- Monthly Income: $1,850 (Pension + Survivor Benefit)
Kinship Policy Assessment:
- Under 89 Ill. Adm. Code 120.382 & 320 ILCS 70 Kinship Navigator, funds dedicated to minor dependents under formal guardianship are excluded from older adult's asset ceiling.
- With $2,500 deduction, adjusted countable assets = $15,700 (COMPLIANT).
Clinical Assessment:
- DON-R Score: 22 (Below 29 for adult homemaker, but household qualifies for Kinship Navigator support).`,
    confidenceScore: 0.941,
    patient: {
      fullName: 'Brenda Washington',
      dob: '1959-11-04',
      age: 67,
      county: 'Sangamon County',
      ssnMasked: '***-**-6045',
      veteranStatus: false
    },
    clinicalFindings: {
      primaryDiagnoses: [
        'Chronic Lumbar Disc Degeneration',
        'Type 2 Diabetes Mellitus'
      ],
      mobilityLevel: 'Independent',
      adlScore: 85,
      iadlScore: 70,
      donScore: 22,
      fallRisk: 'Low',
      cognitiveImpairment: 'None',
      supervisionRequired: false
    },
    clinicalMetrics: {
      donScore: 22,
      adlDeficits: ['Heavy Lifting', 'High-Impact Chore Assistance'],
      cognitiveScore: 'Cognitively Intact',
      fallRiskLevel: 'Low'
    },
    financialFindings: {
      monthlyIncome: 1850,
      totalCountableAssets: 18200,
      isUnderMedicaidCeiling: false,
      homeOwnershipStatus: 'Owns primary home (Exempt)'
    },
    financialMetrics: {
      liquidAssets: 18200,
      monthlyIncome: 1850,
      isMedicaidEligibleAssetWise: false,
      isHomeExempt: true
    },
    flags: [
      'Asset Ceiling Alert: Raw bank balance ($18,200) exceeds standard $17,500 ceiling by $700.',
      'Kinship Deduction Available: $2,500 minor trust eligible for statutory exclusion upon submitting guardianship proof.',
      'Adjusted net asset position ($15,700) will be fully Medicaid-compliant.'
    ],
    statutoryProgramsQualified: [
      '320 ILCS 70 Kinship Navigator (Grandparents Raising Grandchildren)',
      'Illinois All Kids Comprehensive Healthcare (100% Free Coverage)',
      'Illinois Kinship Childcare Respite Voucher ($500/semester)',
      'Sangamon County Grandparent Caregiver Support Circle'
    ],
    prefilledApplicationData: {
      applicantName: 'Brenda Washington',
      dependents: 'Tyler (8) and Maya (6)',
      dob: '1959-11-04',
      county: 'Sangamon County',
      donScore: 22,
      grossLiquidAssets: 18200,
      deductibleKinshipSavings: 2500,
      adjustedNetAssets: 15700,
      primaryNeed: 'Kinship Navigator & Child Custody Asset Exemption',
      targetAgency: 'Project LIFE Area Agency on Aging (Area 07)'
    },
    eligibilityOutcome: {
      communityCareProgramEligible: false,
      medicaidLongTermCareEligible: false,
      respiteVoucherEligible: true,
      veteranAidEligible: false,
      rationale: [
        'DON-R score (22) is below the adult long-term care threshold of 29, but household qualifies under Grandparents Raising Grandchildren (320 ILCS 70 Kinship Navigator).',
        'Countable assets ($18,200) slightly exceed standard $17,500 ceiling; however, child guardianship accounts ($2,500) qualify for exclusion upon submitting custody order.',
        'Grandchildren qualify for Illinois All Kids healthcare and school food subsidies without asset limits.'
      ],
      recommendedNextSteps: [
        'Upload legal custody or kinship guardianship order to exempt $2,500 child-dedicated savings.',
        'Enroll grandchildren directly into HFS All Kids healthcare program.',
        'Connect with Springfield Grandparent Caregiver Support Group (Bi-weekly at Sangamon Center).',
        'Apply for Illinois Kinship Childcare Respite Stipend ($500/semester).'
      ],
      missingDocuments: [
        'Court Custody Order or DCFS Kinship Placement Agreement',
        'Proof of Minor Dependents\' School Enrollment (Springfield District 186)'
      ]
    }
  }
];
