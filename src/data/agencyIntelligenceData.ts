import { AgencyMetric, RegionalDesertData, AgencyIntervention, AgencyMetricCard } from '../types/index.ts';

export const INITIAL_AGENCY_METRICS: AgencyMetric = {
  totalCaregiversEngaged: 118450,
  activeCcpClients: 84210,
  avgApprovalDays: 4.2,
  openRespiteVouchers: 1420,
  apsHotlineSpikes: 19,
  satisfactionRate: 94.6
};

export const AGENCY_METRICS: AgencyMetricCard[] = [
  {
    id: 'metric_seniors',
    title: 'Illinois Seniors Served',
    value: '118,450',
    target: '135,000 Goal',
    change: '+14.2% YoY',
    status: 'Optimal',
    category: 'Community Reach'
  },
  {
    id: 'metric_caregivers',
    title: 'Active Family Caregivers',
    value: '42,120',
    target: '50,000 Goal',
    change: '+22.4% YoY',
    status: 'Optimal',
    category: 'Caregiver Support'
  },
  {
    id: 'metric_caseload',
    title: 'Caseworker Load Ratio',
    value: '84:1',
    target: '60:1 Mandate',
    change: '+18% Strain',
    status: 'Critical',
    category: 'Workforce Telemetry'
  },
  {
    id: 'metric_respite',
    title: 'Respite Grants Disbursed',
    value: '$4.8M',
    target: '$6.0M Pool',
    change: '80% Allocated',
    status: 'Warning',
    category: '320 ILCS 70 Fiscal'
  }
];

export const REGIONAL_DESERTS: RegionalDesertData[] = [
  {
    id: 'reg_south',
    regionId: 'reg_south',
    regionName: 'Southern Illinois (Shawnee / Delta Region)',
    counties: ['Pope', 'Alexander', 'Pulaski', 'Jackson', 'Union'],
    countySample: ['Pope', 'Alexander', 'Pulaski', 'Jackson', 'Union'],
    caregiverBurnoutIndex: 88,
    desertScore: 88,
    aideRatio: 4.2,
    waitlistDays: 41,
    adultDayCapacity: 1,
    respiteBedDeficitPercentage: 44,
    ccuCaseworkerLoadRatio: '1:84',
    status: 'Critical Shortage',
    topUnmetNeed: 'In-home respite aides & non-emergency rural medical transit',
    primaryShortage: 'Acute 44% deficit in certified personal care aides; 41-day average wait for rural in-home assessment.'
  },
  {
    id: 'reg_cook',
    regionId: 'reg_cook',
    regionName: 'Cook County (South & West Suburbs)',
    counties: ['Cook (South)', 'Cook (West)', 'Thornton', 'Bloom'],
    countySample: ['Cook (South)', 'Cook (West)'],
    caregiverBurnoutIndex: 82,
    desertScore: 82,
    aideRatio: 6.8,
    waitlistDays: 34,
    adultDayCapacity: 3,
    respiteBedDeficitPercentage: 35,
    ccuCaseworkerLoadRatio: '1:78',
    status: 'Critical Shortage',
    topUnmetNeed: 'Bilingual memory care adult day slots & kinship legal support',
    primaryShortage: 'APS crisis calls up 28%; high caseworker turnover driving 34-day waitlists for dementia patients.'
  },
  {
    id: 'reg_metro_east',
    regionId: 'reg_metro_east',
    regionName: 'Metro East / East St. Louis',
    counties: ['St. Clair', 'Madison', 'Monroe'],
    countySample: ['St. Clair', 'Madison', 'Monroe'],
    caregiverBurnoutIndex: 73,
    desertScore: 73,
    aideRatio: 8.1,
    waitlistDays: 28,
    adultDayCapacity: 4,
    respiteBedDeficitPercentage: 29,
    ccuCaseworkerLoadRatio: '1:64',
    status: 'High Desert',
    topUnmetNeed: 'Veteran dual-waiver coordination & ramp builders',
    primaryShortage: 'Contractor shortage for wheelchair ramp construction; low dual-enrollment in VA + CCP.'
  },
  {
    id: 'reg_central',
    regionId: 'reg_central',
    regionName: 'Central Illinois & Prairie Heartland',
    counties: ['Sangamon', 'Peoria', 'Tazewell', 'Macon'],
    countySample: ['Sangamon', 'Peoria', 'Tazewell', 'Macon'],
    caregiverBurnoutIndex: 54,
    desertScore: 54,
    aideRatio: 11.4,
    waitlistDays: 14,
    adultDayCapacity: 8,
    respiteBedDeficitPercentage: 14,
    ccuCaseworkerLoadRatio: '1:42',
    status: 'Moderate Coverage',
    topUnmetNeed: 'Kinship grandparents educational support & LIHEAP utility aid',
    primaryShortage: 'Winter freeze weather alerts; high demand for furnace repair and heating bill assistance.'
  },
  {
    id: 'reg_north',
    regionId: 'reg_north',
    regionName: 'Northern Illinois & Collar Counties',
    counties: ['DuPage', 'Lake', 'Kane', 'McHenry'],
    countySample: ['DuPage', 'Lake', 'Kane', 'McHenry'],
    caregiverBurnoutIndex: 38,
    desertScore: 38,
    aideRatio: 16.2,
    waitlistDays: 8,
    adultDayCapacity: 14,
    respiteBedDeficitPercentage: 8,
    ccuCaseworkerLoadRatio: '1:32',
    status: 'Optimal Coverage',
    topUnmetNeed: 'Specialized Parkinson’s & young-onset dementia programming',
    primaryShortage: 'Robust provider density; minimal intake wait times.'
  }
];

export const INITIAL_INTERVENTIONS: AgencyIntervention[] = [
  {
    id: 'int_01',
    title: 'Deploy Mobile CCU Van Unit to Pope & Alexander Counties',
    region: 'Southern Illinois (Region 5)',
    targetRegion: 'Pope & Alexander Counties (Shawnee District)',
    severity: 'high',
    description: 'Dispatch state mobile satellite van equipped with bilingual CCU caseworkers, mobile Starlink internet, and digital DON-R assessment tablets to process rural elders in place.',
    impactDescription: 'Severe 44% respite deficit and 41-day waitlist in deep Southern Illinois.',
    impactSummary: 'Eliminate 41-day backlog; enroll 120 rural seniors in CCP within 14 days.',
    recommendedAction: 'Dispatch two fully-equipped state Mobile Care Coordination Vans.',
    projectedBenefit: 'Expedite 240 rural caregiver respite grants and reduce ER boarding by 31%.',
    statutoryApprovalRequired: 'IDoA Administrative Directive under 320 ILCS 70/25-35',
    executed: false,
    status: 'Ready'
  },
  {
    id: 'int_02',
    title: 'Trigger Emergency Surge Respite Pool to South Cook County',
    region: 'Cook County South',
    targetRegion: 'South & West Suburban Cook County',
    severity: 'high',
    description: 'Reallocate $250,000 from unspent administrative reserves to release 160 direct emergency $1,500 vouchers for high-strain caregivers supporting Alzheimer’s patients.',
    impactDescription: 'Caregiver burnout index at 82/100; adult day center waitlists exceeding 30 days.',
    impactSummary: 'Fund 160 immediate $1,500 vouchers for family caregivers in Englewood & Harvey.',
    recommendedAction: 'Shift uncommitted grant funds into flexible direct-to-family emergency respite stipends.',
    projectedBenefit: 'Immediate release of 160 family respite grants under 320 ILCS 70/25-20.',
    statutoryApprovalRequired: 'HFS Joint Operational Waiver & 320 ILCS 70',
    executed: false,
    status: 'Ready'
  },
  {
    id: 'int_03',
    title: 'Issue Statewide Severe Freeze Protocol & Warm Calls',
    region: 'Statewide',
    targetRegion: 'All 102 Illinois Counties (Focus: Rural Central & South)',
    severity: 'high',
    description: 'Activate automated proactive telephone checks and SMS outreach for 3,400 vulnerable isolated seniors living alone; dispatch emergency shelf-stable meal packs.',
    impactDescription: 'Winter storm warning with sub-zero wind chills approaching -15°F.',
    impactSummary: 'Verify physical heating status for 3,400 frail seniors; prevent hypothermia.',
    recommendedAction: 'Send automated proactive IVR calls and bilingual SMS checks to isolated seniors.',
    projectedBenefit: '100% safety verification for rural enrollees; preemptive hypothermia admissions avoided.',
    statutoryApprovalRequired: 'State Emergency Management Agency (IEMA) & IDoA Protocol',
    executed: false,
    status: 'Ready'
  },
  {
    id: 'int_04',
    title: 'Authorize Overtime & Tele-Assessment for CCU Specialists',
    region: 'Cook & Lake Counties',
    targetRegion: 'North Shore & Suburban Cook Districts',
    severity: 'medium',
    description: 'Authorize 10 hours/week overtime and allow HIPAA-compliant video tele-assessments for low-acuity redeterminations to reduce caseworker caseload ratio from 84:1 to 60:1.',
    impactDescription: 'Caseworker burnout index at critical threshold; DON-R assessment backlog growing.',
    impactSummary: 'Clears 450 backlogged CCP reassessments; reduces staff turnover by 40%.',
    recommendedAction: 'Authorize overtime and tele-assessments under IDoA administrative rules.',
    projectedBenefit: 'Reduces intake backlog to under 10 days statewide.',
    statutoryApprovalRequired: 'IDoA Fiscal Bureau Staffing Rule',
    executed: false,
    status: 'Ready'
  }
];

export const AGENCY_INTERVENTIONS = INITIAL_INTERVENTIONS;
