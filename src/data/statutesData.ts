import { StatutoryCitation, Act4509Statute, InterAgencyMatrixItem } from '../types/index.ts';

export const STATUTORY_CITATIONS: StatutoryCitation[] = [
  {
    section: 'Sec. 25-1 & 25-5',
    title: 'Short Title, Purpose & Legislative Intent',
    act: 'Illinois Caregiver Assistance and Resource Portal Act (320 ILCS 70/)',
    summary: 'Establishes a State-created virtual portal featuring a comprehensive directory of State, federal, non-profit, and paid resources dedicated to caregiving and Illinois\' 1,300,000 unpaid caregivers.',
    statuteCode: '320 ILCS 70/25-1, 25-5',
    interAgencyLead: 'IDoA'
  },
  {
    section: 'Sec. 25-10(a)',
    title: 'Inter-Agency Governance & Consultation',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Directs the Department on Aging (IDoA) to create and maintain the Portal in formal consultation with the Department of Healthcare and Family Services (HFS), Department of Public Health (IDPH), and Department of Veterans Affairs (IDVA).',
    statuteCode: '320 ILCS 70/25-10(a)',
    interAgencyLead: 'IDoA'
  },
  {
    section: 'Sec. 25-10(b)(1) & (3)',
    title: 'Caregiving Plan Generator & Hospital-to-Home Toolkits',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Mandates interactive tools and guides for developing personalized caregiving plans, emergency protocols, and specialized post-acute hospital-to-home recovery checklists to prevent readmissions.',
    statuteCode: '320 ILCS 70/25-10(b)(1), (3)',
    interAgencyLead: 'IDPH'
  },
  {
    section: 'Sec. 25-10(b)(4) & (7)',
    title: 'Licensed Provider Directory & Geolocation Services',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Provides direct contact details for State-licensed long-term care facilities, adult day centers, home health providers, Area Agencies on Aging (AAAs), and local Care Coordination Units (CCUs).',
    statuteCode: '320 ILCS 70/25-10(b)(4)',
    interAgencyLead: 'IDPH'
  },
  {
    section: 'Sec. 25-10(b)(8) & (9)',
    title: 'Medicaid Coverage & Financial Assistance Navigator',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Interactive screening for Medicaid long-term care eligibility under updated Illinois income guidelines and the revised $17,500 non-exempt asset ceiling, featuring warm digital handoff into ABE (abe.illinois.gov).',
    statuteCode: '320 ILCS 70/25-10(b)(8)',
    interAgencyLead: 'HFS'
  },
  {
    section: 'Sec. 25-10(b)(10)',
    title: 'Veterans\' Assistance & Military Caregiver Hub',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Connects veteran families with VA Aid & Attendance, VA Caregiver Support (PCAFC), Illinois Veterans\' Homes bed tracking, and P.A. 103-0621 building permit fee waivers for disability ramps.',
    statuteCode: '320 ILCS 70/25-10(b)(10)',
    interAgencyLead: 'IDVA'
  },
  {
    section: 'Sec. 25-15',
    title: 'Accessibility, Multilingual & Assistive Technology Standards',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Enforces universal accessibility compliant with WCAG 2.1 AA / AAA contrast, multi-modal voice navigation for low-vision seniors, dynamic text scaling (100%-150%), and full translation in 120+ languages.',
    statuteCode: '320 ILCS 70/25-15',
    interAgencyLead: 'IDoA'
  },
  {
    section: 'Sec. 25-20',
    title: 'Public Outreach & 2-1-1 Illinois Integration',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Digital-first statewide campaign in coordination with the Illinois 2-1-1 telephone network, ensuring reciprocal referrals between telephone dispatchers and the COMPASS digital platform.',
    statuteCode: '320 ILCS 70/25-20',
    interAgencyLead: 'IDHS'
  },
  {
    section: 'Sec. 25-25',
    title: 'Annual Reporting to Governor & General Assembly',
    act: 'Illinois Caregiver Assistance and Resource Portal Act',
    summary: 'Requires IDoA and consulting state agencies to submit an annual evaluation outlining portal usage statistics, user satisfaction, unmet regional needs, and continuous service improvements.',
    statuteCode: '320 ILCS 70/25-25',
    interAgencyLead: 'IDoA'
  }
];

export const EMERGENCY_CONTACTS = {
  seniorHelpline: {
    number: '1-800-252-8966',
    tty: '1-888-206-1327',
    label: 'Illinois Senior HelpLine (24/7 Toll-Free)',
    agency: 'IDoA'
  },
  apsHotline: {
    number: '1-866-800-1409',
    tty: '1-888-206-1327',
    label: 'Adult Protective Services (APS) 24/7 Abuse Reporting Hotline',
    agency: 'IDoA'
  },
  suicideCrisis: {
    number: '988',
    label: '988 Suicide & Crisis Lifeline (24/7 Call / Text)',
    agency: 'Federal & State'
  },
  infoReferral: {
    number: '2-1-1',
    label: '2-1-1 Illinois Essential Community Services Dispatch',
    agency: 'IDHS'
  },
  ombudsman: {
    number: '1-800-252-8966',
    label: 'Illinois Long-Term Care Ombudsman Program',
    agency: 'IDoA'
  }
};

export const INTER_AGENCY_MATRIX: InterAgencyMatrixItem[] = [
  {
    agency: 'IDoA (Illinois Department on Aging)',
    role: 'Lead Statutory Administrator & Service Authorizer',
    compassIntegration: 'Manages Community Care Program (CCP), $1,500 emergency respite vouchers, Zarit caregiver burnout screening, and Senior HelpLine dispatch.',
    statutoryFocus: '320 ILCS 70/25-10(a) & 320 ILCS 42/ (Illinois Act on the Aging)'
  },
  {
    agency: 'HFS (Healthcare & Family Services)',
    role: 'State Medicaid & Long-Term Care Payer',
    compassIntegration: 'Automated $17,500 non-exempt liquid asset ceiling verification, ABE application data packet generation, and redetermination churn alerts.',
    statutoryFocus: '320 ILCS 70/25-10(b)(8) & 305 ILCS 5/ (Illinois Public Aid Code)'
  },
  {
    agency: 'IDPH (Illinois Department of Public Health)',
    role: 'Licensed Facility & Hospital Quality Regulator',
    compassIntegration: 'Live directory sync of State-licensed adult day service centers, long-term care homes, and post-acute discharge coordination standards.',
    statutoryFocus: '320 ILCS 70/25-10(b)(3)-(4) & 210 ILCS 45/ (Nursing Home Care Act)'
  },
  {
    agency: 'IDVA (Illinois Department of Veterans\' Affairs)',
    role: 'Veterans Advocacy & State Homes Operator',
    compassIntegration: 'VA Aid & Attendance dual-benefit calculations, P.A. 103-0621 wheelchair ramp fee waiver certification, and State Veterans\' Homes bed telemetry.',
    statutoryFocus: '320 ILCS 70/25-10(b)(10) & P.A. 103-0621'
  },
  {
    agency: 'IDHS (Illinois Department of Human Services)',
    role: 'Public Assistance & Kinship Support Coordinator',
    compassIntegration: '2-1-1 Illinois referral dispatch sync, Grandparents Raising Grandchildren kinship navigator tools, and SNAP nutrition assistance.',
    statutoryFocus: '320 ILCS 70/25-20 & 325 ILCS 20/ (Early Intervention Services Act)'
  }
];

export const ACT_4509_STATUTE: Act4509Statute = {
  actId: '4509',
  actName: 'Illinois Caregiver Assistance and Resource Portal Act',
  compiledStatute: '320 ILCS 70/',
  publicActs: ['P.A. 103-588 (Eff. Jan 1, 2024)', 'P.A. 104-417 (Enhancements)'],
  sections: [
    {
      sectionNumber: '25-1',
      title: 'Short Title',
      fullText: 'This Article may be cited as the Illinois Caregiver Assistance and Resource Portal Act. References in this Article to "this Act" mean this Article.',
      keyTakeaways: [
        'Officially codifies the Illinois Caregiver Assistance and Resource Portal Act within Chapter 320 of the Illinois Compiled Statutes.',
        'Establishes COMPASS as the State of Illinois official public access gateway for aging constituents.'
      ]
    },
    {
      sectionNumber: '25-5',
      title: 'Legislative Findings & Declarations',
      fullText: 'The General Assembly finds that unpaid family caregivers provide the vast majority of long-term care in Illinois, saving the State billions in institutional Medicaid expenditures. Over 1.3 million Illinoisans provide care to aging parents, spouses, and disabled loved ones, frequently facing physical exhaustion, mental burnout, financial ruin, and bureaucratic fragmentation. A centralized, state-maintained virtual resource portal is vital to ensure equitable access across all 102 counties.',
      keyTakeaways: [
        'Recognizes ~1.3 million Illinois unpaid caregivers as essential infrastructure of long-term care.',
        'Identifies severe caregiver burnout, financial strain, and geographic disparities between urban Cook County and rural Southern Illinois.',
        'Mandates a user-centered, statewide digital portal providing equitable access regardless of ZIP code.'
      ]
    },
    {
      sectionNumber: '25-10',
      title: 'Caregiver Resource Portal Development & Multi-Agency Coordination',
      fullText: 'The Department on Aging, in consultation with the Department of Healthcare and Family Services, Department of Public Health, Department of Human Services, and Department of Veterans\' Affairs, shall establish and maintain an internet-based Caregiver Assistance and Resource Portal. The portal shall provide: (1) personalized caregiving planning guides; (2) evidence-based educational modules; (3) hospital discharge to home toolkits; (4) licensed adult day care and in-home provider directories; (5) respite care programs and emergency voucher applications; (6) support group connections; (7) kinship navigator services for grandparents raising grandchildren; (8) Medicaid eligibility navigators under updated asset tests; and (9) military veteran caregiver coordination.',
      keyTakeaways: [
        'Requires collaborative inter-agency governance between IDoA, HFS, IDPH, IDHS, and IDVA.',
        'Powers the Caregiver Hub with 1-click $1,500 emergency respite voucher access.',
        'Integrates hospital-to-home discharge checklists to prevent 30-day readmissions.',
        'Delivers real-time adult day center bed vacancy search and licensed provider lookup.',
        'Features dedicated kinship support for 80,000+ Illinois grandfamilies.'
      ]
    },
    {
      sectionNumber: '25-15',
      title: 'Accessibility, Plain-Language & Assistive Technology Standards',
      fullText: 'The portal shall be fully accessible to individuals with disabilities in accordance with WCAG 2.1 Level AA and Section 508 guidelines. It shall feature plain-language explanations at or below a 6th-grade reading level, screen-reader compatibility, adjustable contrast modes, dynamic typography scaling up to 150%, multi-modal audio assistance for low-vision older adults, and native translation into the top languages spoken in Illinois.',
      keyTakeaways: [
        'Mandates 6th-grade policy simplification for complex Medicaid, DON-R, and Medicare terms.',
        'Provides native multi-modal voice navigation and audio screen reading.',
        'Enforces high-contrast mode and 100%-150% dynamic text scaling directly on the portal banner.',
        'Includes multi-language support (English, Spanish, Polish, Tagalog, Arabic, Chinese, Hindi).'
      ]
    },
    {
      sectionNumber: '25-20',
      title: 'Statewide Public Awareness Campaign & 2-1-1 Integration',
      fullText: 'The Department on Aging shall conduct ongoing public awareness campaigns promoting the portal, coordinating directly with the statewide Illinois 2-1-1 information and referral telephone network, local Area Agencies on Aging (AAAs), and Care Coordination Units (CCUs) to ensure bidirectional referral pathways between phone dispatchers and digital self-service tools.',
      keyTakeaways: [
        'Two-way synchronization with Illinois 2-1-1 telephone helpline and 1-800-252-8966 Senior HelpLine.',
        'Cross-links community resource dispatchers with digital self-service intake packets.',
        'Ensures older adults without computer access can be assisted by telephone dispatchers using COMPASS.'
      ]
    },
    {
      sectionNumber: '25-25',
      title: 'Annual Reporting to General Assembly & Regional Gap Analysis',
      fullText: 'Beginning one year after launch, and annually thereafter on or before December 31, the Department on Aging shall submit a comprehensive performance report to the Governor and the General Assembly. The report shall detail unique visitor metrics, voucher redemption rates, service desert hot-spots across the State\'s five planning regions, caseworker caseload burdens, and proactive interventions deployed to prevent service disruption.',
      keyTakeaways: [
        'Powers the State Agency Staff & Leadership Executive Dashboard.',
        'Monitors 5-region service desert telemetry (Southern Illinois, Metro East, Central, Collar, Cook).',
        'Tracks caseworker burnout, client-to-caseworker ratios, and redetermination churn risks.',
        'Enables 1-click state agency operational interventions with real-time audit logging.'
      ]
    }
  ]
};

