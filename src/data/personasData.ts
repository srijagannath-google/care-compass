import { Persona } from '../types/index.ts';

export const PERSONAS: Persona[] = [
  {
    id: 'elena',
    name: 'Elena Morales',
    roleTitle: 'Primary Family Caregiver',
    role: 'Working Daughter & Caregiver',
    category: 'Family Caregiver',
    age: 48,
    location: 'Cook County (Naperville / Chicago)',
    bio: 'Balances a full-time job while caring for her 81-year-old mother who has moderate Alzheimer’s disease. Stressed, sleep-deprived, and navigating complex bureaucratic aid systems for the first time.',
    keyNeeds: [
      'Immediate emergency respite care voucher ($1,500 state grant)',
      'Plain-language guide to Illinois $17,500 Medicaid asset limit',
      'Wandering and fall prevention safety devices',
      'Personalized daily care routine & adult day care center match'
    ],
    painPoints: [
      'Stressed balancing full-time career with 24/7 care for mother with early-stage Alzheimer’s.',
      'Needs urgent respite care so she can sleep and prevent severe burnout.',
      'Confused about whether family savings disqualify mother from state programs.'
    ],
    recommendedPrograms: [
      'Family Caregiver Support Program (Act 4509)',
      'Community Care Program (CCP) Adult Day Services',
      'Illinois $1,500 Emergency Respite Voucher',
      'Area Agency on Aging (AAA) Care Consultation'
    ],
    statutoryPrograms: [
      '$1,500 Emergency Respite Grant',
      'Community Care Program (CCP)',
      'Adult Day Memory Care Subsidies'
    ],
    activeAlertCount: 2,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    avatar: 'EM',
    quote: 'Between my job and caring for Mom’s memory loss, I feel overwhelmed. I just need trusted answers without endless paperwork.',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    patientProfile: {
      name: 'Maria Vasquez',
      relationship: 'Mother (Age 81)',
      age: 81,
      gender: 'Female',
      primaryCondition: 'Moderate Alzheimer’s Disease (GDS Stage 4)',
      secondaryConditions: ['Hypertension', 'Severe Osteoarthritis', 'Fall Risk Level: High'],
      donScore: 31,
      donThreshold: 29,
      isCcpEligible: true,
      countableAssets: 12450,
      assetLimit: 17500,
      isMedicaidAssetCompliant: true,
      monthlyIncome: 1320,
      caseworker: {
        name: 'Sarah Jenkins, CCU Specialist',
        agency: 'North Shore Senior Services (Cook County Area Agency on Aging)',
        phone: '(312) 744-4016',
        email: 'sjenkins@northshoreccu.org'
      },
      carePlanSummary: 'Requires 24/7 cueing for medication management, meals, and safety supervision due to wandering risk. Pre-qualified for Illinois Community Care Program (CCP) with 15 approved hours/week.',
      patientServices: [
        {
          id: 'svc-1',
          name: 'CCP In-Home Homemaker Aide',
          provider: 'Addus HomeCare (Cook County)',
          category: 'Personal Care & Homemaking',
          status: 'Active',
          frequency: '15 Hours / Week (Mon, Wed, Fri 9am-2pm)',
          statutoryRef: '320 ILCS 70/4.02 • Community Care Program',
          description: 'Assistance with bathing, dressing, meal preparation, and light housekeeping so Maria can remain safely in her home.'
        },
        {
          id: 'svc-2',
          name: 'Adult Day Memory Care Service',
          provider: 'Casa Central Adult Wellness Center (Chicago)',
          category: 'Cognitive & Social Engagement',
          status: 'Pending',
          frequency: '2 Days / Week (Tue, Thu 9am-3pm)',
          statutoryRef: 'Public Act 103-588 • Specialized Alzheimer’s Day Care',
          description: 'Bilingual Spanish-English memory stimulation, structured physical exercise, and nutritious hot lunches in a secure facility.'
        },
        {
          id: 'svc-3',
          name: 'Illinois Care Connections Pendant',
          provider: 'Medical Alert Systems Illinois',
          category: 'Emergency Fall Response',
          status: 'Active',
          frequency: '24/7 Monitored Wearable Pendant with GPS',
          statutoryRef: 'IDoA Assistive Technology Initiative',
          description: 'Wearable fall-detection necklace directly linked to Cook County first responders and Elena’s phone.'
        },
        {
          id: 'svc-4',
          name: 'Home-Delivered Congregate Meals',
          provider: 'Cook County Meals on Wheels',
          category: 'Nutritional Support',
          status: 'Active',
          frequency: '5 Chilled Diabetic Meals Delivered Every Monday',
          statutoryRef: 'Older Americans Act Title III-C',
          description: 'Low-sodium, diabetic-friendly fresh meal trays packaged for easy reheating.'
        }
      ],
      caregiverServices: [
        {
          id: 'cg-1',
          name: 'Illinois $1,500 Emergency Respite Voucher',
          category: 'Direct Financial Relief',
          status: 'Available',
          valueOrGrant: '$1,500 One-Time Grant',
          description: 'Funds temporary in-home personal care or overnight facility respite so Elena can rest, travel for work, or attend medical visits without worrying about Maria.',
          actionLabel: 'Claim $1,500 Voucher',
          statutoryRef: 'P.A. 103-588 Section 25-20'
        },
        {
          id: 'cg-2',
          name: 'Paid Family Caregiver Allowance Enrollment',
          category: 'Family Caregiver Compensation',
          status: 'Eligible',
          valueOrGrant: 'Up to $1,420 / Month Tax-Free',
          description: 'Allows Elena or a trusted relative to be hired as an authorized Illinois CCP Chore/Homemaker aide for caring for Maria at home.',
          actionLabel: 'Enroll as Paid Caregiver',
          statutoryRef: '320 ILCS 70/4.02(c)'
        },
        {
          id: 'cg-3',
          name: 'Caregiver Burnout & Strain Assessment',
          category: 'Mental Health & Wellness',
          status: 'Active',
          valueOrGrant: 'Free Zarit Burden Consultation',
          description: 'Confidential clinical assessment that alerts Maria’s CCU caseworker if Elena reaches high strain, automatically unlocking additional respite hours.',
          actionLabel: 'Take Strain Screener',
          statutoryRef: 'Illinois Family Caregiver Act'
        },
        {
          id: 'cg-4',
          name: 'Bilingual Caregiver Peer Support Circle',
          category: 'Peer Support & Counseling',
          status: 'Available',
          valueOrGrant: 'Free Bi-Weekly Sessions',
          description: 'Meets every other Wednesday at 7:00 PM via secure video or at Cook County AAA for daughters caring for parents with Alzheimer’s.',
          actionLabel: 'Join Circle',
          statutoryRef: 'Act 4509 Family Counseling'
        }
      ],
      unmetNeeds: [
        'Weekend respite coverage when Elena works overtime',
        'Spanish-speaking bilingual speech therapy assessment'
      ]
    }
  },
  {
    id: 'arthur',
    name: 'Arthur Henderson',
    roleTitle: 'Aging-in-Place Senior',
    role: 'Rural Isolated Senior',
    category: 'Older Adult',
    age: 76,
    location: 'Pope & Peoria Counties (Rural Illinois)',
    bio: 'Lives alone in a rural township and is determined to remain independent in his longtime home. Overcoming mobility limitations following a minor stroke with limited broadband access.',
    keyNeeds: [
      'Home-Delivered Meals on Wheels enrollment',
      'Emergency home response pendant (Illinois Care Connections)',
      'Wheelchair ramp construction and home modification grant',
      'LIHEAP winter home heating bill assistance'
    ],
    painPoints: [
      'Lives alone in rural county with dial-up internet and macular degeneration.',
      'High fall risk after minor stroke; unable to climb front porch stairs.',
      'Fears losing his home if he applies for state assistance.'
    ],
    recommendedPrograms: [
      'Community Care Program (CCP) In-Home Homemaker Aide',
      'Home-Delivered Meals (Title III-C)',
      'Illinois Assistive Technology Pendant Program',
      'Illinois Low Income Home Energy Assistance (LIHEAP)'
    ],
    statutoryPrograms: [
      'Community Care Program In-Home Aide',
      'Home-Delivered Meals & Daily Check',
      'Emergency Fall Response Pendant'
    ],
    activeAlertCount: 1,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    avatar: 'AH',
    quote: 'This home is where my family grew up. With just a little help with meals and rides, I can stay right here independently.',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-300',
    patientProfile: {
      name: 'Arthur Henderson (Self)',
      relationship: 'Self (Aging in Place Independently)',
      age: 76,
      gender: 'Male',
      primaryCondition: 'Post-Stroke Hemiparesis & Rural Geographic Isolation',
      secondaryConditions: ['Macular Degeneration (Low Vision)', 'Mild Hypertension', 'Fall Risk Level: Severe'],
      donScore: 30,
      donThreshold: 29,
      isCcpEligible: true,
      countableAssets: 6200,
      assetLimit: 17500,
      isMedicaidAssetCompliant: true,
      monthlyIncome: 1120,
      caseworker: {
        name: 'Rachel Adams, Rural Care Coordinator',
        agency: 'Egyptian Area Agency on Aging (Southern IL Planning & Service Area 11)',
        phone: '(618) 985-8311',
        email: 'radams@egyptianaaa.org'
      },
      carePlanSummary: 'Prioritized for rural mobile care support. CCP approved for 12 hours/week in-home chore aide, 5 days/week home-delivered hot meals, and cellular medical alert fall pendant under 320 ILCS 70/4.02.',
      patientServices: [
        {
          id: 'art-1',
          name: 'Home-Delivered Meals & Daily Well-Being Check',
          provider: 'Shawnee Health Service Meals on Wheels',
          category: 'Nutrition & Daily Safety',
          status: 'Active',
          frequency: 'Daily Hot Lunch & Volunteer Safety Check',
          statutoryRef: 'Older Americans Act Title III-C',
          description: 'Volunteer delivers hot nutritious meal at 11:30 AM and verifies Arthur is upright and safe.'
        },
        {
          id: 'art-2',
          name: 'Cellular Fall Detection Pendant (No Landline Needed)',
          provider: 'Illinois Care Connections (IDoA)',
          category: 'Emergency Response Technology',
          status: 'Active',
          frequency: 'Continuous 24/7 Auto-Fall Monitoring',
          statutoryRef: 'IDoA Assistive Technology Grant',
          description: 'Operates over cellular towers; sends emergency coordinates to local sheriff if a fall is detected.'
        },
        {
          id: 'art-3',
          name: 'Community Care Program (CCP) In-Home Homemaker',
          provider: 'Addus Healthcare Southern Illinois',
          category: 'Personal Care Aide',
          status: 'Active',
          frequency: '12 Hours / Week (Mon, Wed, Fri)',
          statutoryRef: '320 ILCS 70/4.02',
          description: 'Assists with laundry, grocery shopping, sweeping, and medication organization.'
        },
        {
          id: 'art-4',
          name: 'Illinois LIHEAP Winter Heating Subsidy',
          provider: 'Illinois Department of Commerce & Economic Opportunity (DCEO)',
          category: 'Utility & Energy Assistance',
          status: 'Active',
          frequency: '$650 One-Time Winter Direct Utility Credit',
          statutoryRef: 'Energy Assistance Act 305 ILCS 20',
          description: 'Direct credit applied to electric co-op utility account to prevent cold-weather disconnection.'
        }
      ],
      caregiverServices: [
        {
          id: 'cg-a1',
          name: 'Rural Volunteer Respite Escort Network',
          category: 'Volunteer Caregiver Support',
          status: 'Available',
          valueOrGrant: 'Free Volunteer Transport',
          description: 'Trained local volunteer drivers provide rides to medical appointments in Carbondale for isolated seniors.',
          actionLabel: 'Schedule Volunteer Ride',
          statutoryRef: 'IDoA Title III-B Transportation'
        },
        {
          id: 'cg-a2',
          name: 'Telephone Reassurance & Social Wellness Call',
          category: 'Loneliness Prevention',
          status: 'Active',
          valueOrGrant: 'Twice Weekly Automated & Volunteer Calls',
          description: 'Warm friendly check-in call every Tuesday and Thursday afternoon.',
          actionLabel: 'Adjust Call Times',
          statutoryRef: 'Illinois Senior HelpLine Social Check'
        }
      ],
      unmetNeeds: [
        'Porch wheelchair ramp installation to replace damaged front steps',
        'Large-button simplified landline phone'
      ]
    }
  },
  {
    id: 'brenda',
    name: 'Brenda Washington',
    roleTitle: 'Kinship Caregiver (Grandparent)',
    role: 'Kinship Caregiver',
    category: 'Kinship Caregiver',
    age: 67,
    location: 'Cook County (Englewood, Chicago)',
    bio: 'Retired grandmother raising two energetic school-age grandchildren on a fixed pension. Needs legal guardianship guidance, educational support, and supplemental nutrition.',
    keyNeeds: [
      'Illinois Kinship Navigator legal assistance for custody verification',
      'Child-only TANF cash assistance and SNAP supplemental food',
      'After-school tutoring and summer camp respite subsidies',
      'Healthcare enrollment for grandchildren via Illinois All Kids'
    ],
    painPoints: [
      'Raising two young grandchildren on fixed pension in South Side Chicago.',
      'Lacks formal court custody papers needed to register kids for school and clinic.',
      'Stretched thin financially covering clothing, food, and heating bills.'
    ],
    recommendedPrograms: [
      'Illinois Grandparents Raising Grandchildren (GRG) Program',
      'Kinship Navigator Legal Clinic Consultation',
      'Illinois All Kids Health Insurance',
      'IDoA Kinship Respite and Youth Activity Grant'
    ],
    statutoryPrograms: [
      'Kinship Navigator Legal Support',
      'Child-Only TANF Cash Grants',
      'CPS School Enrollment Fast-Track'
    ],
    activeAlertCount: 2,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    avatar: 'BW',
    quote: 'My grandkids are my whole heart, but doing homework and keeping up with bills at 67 takes every ounce of strength I have.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    patientProfile: {
      name: 'Jamal (10) & Maya (7) Washington',
      relationship: 'Grandchildren in Kinship Care',
      age: 10,
      gender: 'Male & Female',
      primaryCondition: 'Informal Relative Custody & School Transition Need',
      secondaryConditions: ['Asthma (Maya)', 'Childhood Trauma / Parental Absence'],
      donScore: 0,
      donThreshold: 0,
      isCcpEligible: false,
      countableAssets: 3400,
      assetLimit: 17500,
      isMedicaidAssetCompliant: true,
      monthlyIncome: 1480,
      caseworker: {
        name: 'Darren Price, Kinship Navigator',
        agency: 'Illinois Department of Children & Family Services (DCFS) / IDoA GRG Unit',
        phone: '(800) 860-5294',
        email: 'dprice@illinoiskinship.gov'
      },
      carePlanSummary: 'Grandparent primary kinship caregiver. Eligible for child-only TANF cash assistance, CPS administrative school registration affidavit, and summer youth enrichment respite under P.A. 102-0498.',
      patientServices: [
        {
          id: 'kin-1',
          name: 'Illinois All Kids Comprehensive Healthcare',
          provider: 'Illinois Department of Healthcare and Family Services (HFS)',
          category: 'Pediatric Healthcare',
          status: 'Active',
          frequency: 'Full Medical, Vision, & Dental Coverage',
          statutoryRef: '305 ILCS 5/5-2 • Illinois All Kids Act',
          description: 'Comprehensive preventive, dental, prescription, and asthma inhaler coverage for both grandchildren.'
        },
        {
          id: 'kin-2',
          name: 'CPS Kinship School Registration Waiver',
          provider: 'Chicago Public Schools District 299',
          category: 'Educational Access',
          status: 'Active',
          frequency: 'Enrolled in Local Neighborhood Elementary',
          statutoryRef: 'P.A. 102-0498 • Kinship Navigator Educational Affidavit',
          description: 'Allows Brenda to register Jamal and Maya for school without expensive probate court legal guardianship proceedings.'
        },
        {
          id: 'kin-3',
          name: 'Englewood YMCA After-School Enrichment',
          provider: 'YMCA of Metropolitan Chicago',
          category: 'Youth Development',
          status: 'Active',
          frequency: 'Mon-Fri 3:30pm - 6:30pm (Tutoring & Dinner)',
          statutoryRef: 'IDoA Grandparents Raising Grandchildren Youth Grant',
          description: 'Supervised homework help, STEM activities, and a healthy hot dinner so Brenda can rest before evening.'
        }
      ],
      caregiverServices: [
        {
          id: 'cg-k1',
          name: 'Child-Only TANF Monthly Financial Assistance',
          category: 'Direct Financial Relief',
          status: 'Eligible',
          valueOrGrant: '$455 / Child / Month',
          description: 'Monthly cash support for grandchildren. Grandparent retirement pension is not counted toward eligibility.',
          actionLabel: 'Submit Child-Only TANF Form',
          statutoryRef: 'Illinois Public Aid Code 305 ILCS 5'
        },
        {
          id: 'cg-k2',
          name: 'Free Kinship Legal Guardianship Clinic',
          category: 'Legal Representation',
          status: 'Available',
          valueOrGrant: 'Pro-Bono Legal Clinic',
          description: 'Free legal consultation to secure standby guardianship or power of attorney for medical consent.',
          actionLabel: 'Book Free Legal Clinic',
          statutoryRef: 'P.A. 102-0498 Section 15'
        },
        {
          id: 'cg-k3',
          name: 'Grandparent Respite & Summer Camp Subsidy',
          category: 'Caregiver Respite',
          status: 'Available',
          valueOrGrant: '$750 Camp Grant / Child',
          description: 'Full tuition coverage for two 4-week summer day camp sessions to give Brenda physical relief during school breaks.',
          actionLabel: 'Apply for Camp Voucher',
          statutoryRef: 'IDoA Title III-E Kinship Respite'
        }
      ],
      unmetNeeds: [
        'Affordable orthodontic care for Jamal',
        'Winter coat and school uniform voucher assistance'
      ]
    }
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    roleTitle: 'Veteran Family Caregiver',
    role: 'Military Veteran Caregiver',
    category: 'Military Veteran',
    age: 52,
    location: 'Peoria County (Peoria)',
    bio: 'U.S. Army veteran caring for his 79-year-old father, an honorably discharged Korean War combat veteran. Navigating the intersection of VA Aid & Attendance and Illinois State Community Care Program benefits.',
    keyNeeds: [
      'IDVA & IDoA Dual-benefit crosswalk (VA Aid & Attendance + State CCP)',
      'Public Act 103-0621 wheelchair ramp municipal permit fee waiver',
      'Illinois Veterans\' Homes long-term care capacity tracking',
      'VA Caregiver Support Program stipend certification'
    ],
    painPoints: [
      'Navigating two conflicting bureaucratic systems: US Dept of Veterans Affairs and Illinois Medicaid.',
      'City building department charged $450 in permit fees for his father’s wheelchair ramp.',
      'Needs respite support while working second shift.'
    ],
    recommendedPrograms: [
      'IDVA Veterans Disability & Caregiver Liaison Program',
      'Public Act 103-0621 Wheelchair Ramp Fee Exemption',
      'Illinois Veterans\' Homes (Quincy & LaSalle)',
      'Community Care Program (CCP) Veteran Alignment'
    ],
    statutoryPrograms: [
      'VA Aid & Attendance Dual Stack',
      'P.A. 103-0621 Ramp Fee Waiver',
      'State Veterans Homes Priority'
    ],
    activeAlertCount: 1,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    avatar: 'MV',
    quote: 'Dad served his country with honor. He deserves to age in dignity at home without the VA and the State pointing fingers at each other.',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    patientProfile: {
      name: 'Robert Vance',
      relationship: 'Father (Age 79, Combat Veteran)',
      age: 79,
      gender: 'Male',
      primaryCondition: 'Parkinson’s Disease & Service-Connected Mobility Impairment',
      secondaryConditions: ['Hearing Loss', 'Chronic Lumbar Neuropathy', 'Fall Risk Level: High'],
      donScore: 34,
      donThreshold: 29,
      isCcpEligible: true,
      countableAssets: 9800,
      assetLimit: 17500,
      isMedicaidAssetCompliant: true,
      monthlyIncome: 2450,
      caseworker: {
        name: 'James Rodriguez, IDVA Veteran Care Liaison',
        agency: 'Illinois Department of Veterans’ Affairs / Peoria CCU',
        phone: '(309) 671-3180',
        email: 'jrodriguez@veterans.illinois.gov'
      },
      carePlanSummary: 'Dual-benefit recipient combining federal VA Aid & Attendance ($2,229/mo) with state Illinois Community Care Program (CCP) homemaker support and municipal wheelchair ramp fee waiver under P.A. 103-0621.',
      patientServices: [
        {
          id: 'vet-1',
          name: 'VA Aid & Attendance Pension Supplement',
          provider: 'U.S. Department of Veterans Affairs (Danville VA Health)',
          category: 'Federal Veteran Healthcare',
          status: 'Active',
          frequency: '$2,229 Monthly Direct Benefit for Care Aide',
          statutoryRef: '38 U.S.C. § 1521 • Special Monthly Pension',
          description: 'Federal monthly cash supplement to pay for daily personal care assistance, bathing, and mobility support.'
        },
        {
          id: 'vet-2',
          name: 'Illinois CCP In-Home Chore & Homemaker Aide',
          provider: 'Central Illinois Care Connections (Peoria Co.)',
          category: 'State Long-Term Support',
          status: 'Active',
          frequency: '12 Hours / Week (Tue, Thu, Sat)',
          statutoryRef: '320 ILCS 70/4.02 • Community Care Program',
          description: 'State chore worker coordinates with VA aide to provide meal preparation, transfer assistance, and home cleaning.'
        },
        {
          id: 'vet-3',
          name: 'P.A. 103-0621 Wheelchair Ramp Permit Fee Waiver',
          provider: 'City of Peoria Building Department & IDVA',
          category: 'Statutory Home Modification',
          status: 'Active',
          frequency: 'Permanent Modular Aluminum Ramp Installed',
          statutoryRef: 'Public Act 103-0621 (Signed 2024)',
          description: 'Exempted Robert from $450 in municipal building permit and inspection fees for installing an accessible wheelchair ramp.'
        },
        {
          id: 'vet-4',
          name: 'Illinois Veterans’ Homes Long-Term Care Registry',
          provider: 'Illinois Veterans’ Home at LaSalle & Quincy',
          category: 'State Veterans Facility Registry',
          status: 'Pending',
          frequency: 'Priority Reserve Roster Position #4',
          statutoryRef: '20 ILCS 2805 • Department of Veterans Affairs Act',
          description: 'Guarantees priority skilled nursing bed if Robert’s clinical condition requires round-the-clock facility care in future.'
        }
      ],
      caregiverServices: [
        {
          id: 'cg-v1',
          name: 'VA Caregiver Support Program (PCAFC) Stipend',
          category: 'Veteran Caregiver Compensation',
          status: 'Active',
          valueOrGrant: '$1,860 / Month Tax-Free Stipend',
          description: 'Designated primary family caregiver stipend paid to Marcus for 30 hours/week of non-medical caregiving for his veteran father.',
          actionLabel: 'Manage VA Stipend Account',
          statutoryRef: '38 CFR Part 71 • VA Caregiver Support'
        },
        {
          id: 'cg-v2',
          name: 'Illinois $1,500 State Emergency Respite Grant',
          category: 'State Respite Relief',
          status: 'Available',
          valueOrGrant: '$1,500 State Grant Voucher',
          description: 'Provides relief hours for Marcus when working mandatory second-shift overtime at Caterpillar manufacturing plant.',
          actionLabel: 'Claim State Respite Voucher',
          statutoryRef: '320 ILCS 70/25-20'
        },
        {
          id: 'cg-v3',
          name: 'Peoria County Veteran Caregiver Peer Circle',
          category: 'Peer Support & Mental Health',
          status: 'Available',
          valueOrGrant: 'Bi-Weekly In-Person / Zoom',
          description: 'Peer group connecting military veterans caring for aging veteran parents. Hosted by Peoria American Legion Post 2.',
          actionLabel: 'Join Peer Circle',
          statutoryRef: 'IDVA Caregiver Wellness Program'
        }
      ],
      unmetNeeds: [
        'Accessible wheelchair transportation van for Peoria VA medical clinics',
        'Physical therapy home visits during winter freeze periods'
      ]
    }
  },
  {
    id: 'david',
    name: 'David Kowalski, LCSW',
    roleTitle: 'Hospital Discharge Social Worker',
    role: 'Hospital Social Worker',
    category: 'Healthcare Provider',
    location: 'Springfield Memorial Medical Center (Sangamon County)',
    bio: 'Hospital discharge planner tasked with safely transitioning complex geriatric patients back into the community within 24 to 48 hours to prevent 30-day readmissions.',
    keyNeeds: [
      'Instant clinical document parsing (DON-R scores, ADLs, Mini-Cog)',
      'Pre-populated, verified Illinois CCP eligibility applications',
      'Real-time bed availability across Illinois adult day care and respite centers',
      'Automated dispatch to local Care Coordination Units (CCUs)'
    ],
    painPoints: [
      'Elderly patients board in hospital beds for days awaiting manual state CCP intake.',
      'High risk of 30-day hospital readmissions if in-home aides are not in place on discharge day.',
      'Spends hours faxing 40-page clinical notes and medical records to CCUs.'
    ],
    recommendedPrograms: [
      'COMPASS Multi-Modal Clinical Intake Engine',
      'Expedited Hospital-to-Home CCP Protocol',
      'Statewide Adult Day Bed Capacity Registry',
      'Illinois Health Information Exchange (ILHIE) Linkage'
    ],
    statutoryPrograms: [
      'Fast-Track Hospital CCP Intake',
      'Multi-Modal Document Parsing',
      '30-Day Readmission Prevention'
    ],
    activeAlertCount: 2,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    avatar: 'DK',
    quote: 'If I can get an immediate DON score and verify Medicaid asset eligibility in 60 seconds, my patients go home safely today instead of tomorrow.',
    badgeColor: 'bg-cyan-100 text-cyan-800 border-cyan-300'
  },
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    roleTitle: 'Care Coordination Unit (CCU) Specialist',
    role: 'CCU Field Caseworker',
    category: 'Agency Staff',
    location: 'North Shore Senior Services (Suburban Cook & Lake)',
    bio: 'Certified care coordinator conducting in-home comprehensive assessments and managing care plans for over 75 frail seniors across Cook County.',
    keyNeeds: [
      'Caseload burnout monitoring and automated travel-route optimization',
      'Rapid DON-R functional scoring and automated care plan authoring',
      'Real-time redetermination tracking to prevent client churn and benefit dropoffs',
      'Direct secure communication channel to family caregivers and physicians'
    ],
    painPoints: [
      'Managing 80+ active cases when state recommendation is 60:1.',
      'Manual paperwork causes delays in authorizing chore aides.',
      'Lacks real-time alerts when isolated clients face severe weather freezes.'
    ],
    recommendedPrograms: [
      'CCU Case Management Automation System',
      'Automated DON-R Standardized Assessment Engine',
      'Illinois HFS Redetermination Churn Prevention Radar',
      'Caregiver Direct Messaging & Document Verification'
    ],
    statutoryPrograms: [
      'Automated DON-R Engine',
      'Redetermination Churn Radar',
      '1-Click Plan of Care Authorization'
    ],
    activeAlertCount: 3,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    avatar: 'SJ',
    quote: 'My goal is to give every senior the personalized care they deserve, but heavy caseloads and paperwork keep me behind a desk.',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-300'
  },
  {
    id: 'ticarol',
    name: 'Director Ticarol & State Agency Leadership',
    roleTitle: 'Director & Agency Executive Leadership',
    role: 'State Agency Director',
    category: 'State Leadership',
    location: 'State Capitol Complex, Springfield, IL',
    bio: 'Cabinet leaders overseeing Illinois Department on Aging, Healthcare and Family Services (HFS), and Public Health (IDPH) responsible for implementing statutory mandates under 320 ILCS 70.',
    keyNeeds: [
      'Statewide service desert heatmap (Southern IL & Cook County)',
      'Caseworker load ratio telemetry and burnout anomaly alerts',
      '1-click operational intervention execution (Mobile CCU vans, fund reallocation)',
      'Statutory compliance tracking for Act 4509 legislative reporting'
    ],
    painPoints: [
      'Severe provider deserts in rural Southern Illinois and South Cook County.',
      'Caseworker turnover and burnout driving 40+ day waitlists.',
      'Need real-time inter-agency data to deploy mobile units and emergency funds.'
    ],
    recommendedPrograms: [
      'Statewide Executive Telemetry & Desert Heatmap',
      '1-Click Inter-Agency Emergency Intervention Engine',
      '320 ILCS 70 Compliance & Legislative Report Generator',
      'Adult Protective Services (APS) Predictive Hotspot Radar'
    ],
    statutoryPrograms: [
      'Statewide Desert Telemetry',
      '1-Click Operational Dispatch',
      'Act 4509 Legislative Compliance'
    ],
    activeAlertCount: 4,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    avatar: 'TL',
    quote: 'COMPASS turns policy mandates into measurable, proactive care for every single older adult and caregiver in Illinois.',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-300'
  }
];
