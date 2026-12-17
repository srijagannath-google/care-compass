export type PersonaId = 
  | 'caregiver_elena'
  | 'senior_arthur'
  | 'kinship_brenda'
  | 'veteran_marcus'
  | 'discharge_david'
  | 'caseworker_sarah'
  | 'leadership_ticarol'
  | string;

export interface PatientServiceItem {
  id: string;
  name: string;
  provider: string;
  category: string;
  status: 'Active' | 'Pending' | 'Recommended' | 'Waitlisted';
  frequency: string;
  statutoryRef: string;
  description: string;
}

export interface CaregiverReliefItem {
  id: string;
  name: string;
  category: string;
  status: 'Available' | 'Active' | 'Claimed' | 'Eligible';
  valueOrGrant: string;
  description: string;
  actionLabel: string;
  statutoryRef: string;
}

export interface PatientProfile {
  name: string;
  relationship: string;
  age: number;
  gender: string;
  photoUrl?: string;
  primaryCondition: string;
  secondaryConditions?: string[];
  donScore: number;
  donThreshold: number;
  isCcpEligible: boolean;
  countableAssets: number;
  assetLimit: number;
  isMedicaidAssetCompliant: boolean;
  monthlyIncome: number;
  caseworker: {
    name: string;
    agency: string;
    phone: string;
    email: string;
  };
  carePlanSummary: string;
  patientServices: PatientServiceItem[];
  caregiverServices: CaregiverReliefItem[];
  unmetNeeds?: string[];
}

export interface Persona {
  id: PersonaId;
  name: string;
  roleTitle: string;
  role?: string;
  category: 'Family Caregiver' | 'Older Adult' | 'Kinship Caregiver' | 'Military Veteran' | 'Healthcare Provider' | 'Agency Staff' | 'State Leadership' | string;
  age?: number;
  location: string;
  bio: string;
  keyNeeds: string[];
  painPoints?: string[];
  recommendedPrograms: string[];
  statutoryPrograms?: string[];
  activeAlertCount: number;
  avatarUrl: string;
  avatar?: string;
  quote: string;
  badgeColor: string;
  patientProfile?: PatientProfile;
}

export interface StatutoryCitation {
  section: string;
  title: string;
  act: string;
  summary: string;
  statuteCode: string;
  interAgencyLead: 'IDoA' | 'HFS' | 'IDPH' | 'IDVA' | 'IDHS';
}

export interface StatuteSection {
  sectionNumber: string;
  title: string;
  fullText: string;
  keyTakeaways: string[];
}

export interface Act4509Statute {
  actId: string;
  actName: string;
  compiledStatute: string;
  publicActs: string[];
  sections: StatuteSection[];
}

export interface InterAgencyMatrixItem {
  agency: string;
  role: string;
  compassIntegration: string;
  statutoryFocus: string;
}

export interface DocumentExtractionResult {
  id: string;
  documentId?: string;
  title?: string;
  fileName: string;
  fileType?: string;
  documentType?: string;
  fileSize?: string;
  uploadTimestamp?: string;
  status?: 'processing' | 'verified' | 'flagged';
  patient?: {
    fullName: string;
    dob: string;
    age: number;
    county: string;
    ssnMasked: string;
    veteranStatus: boolean;
  };
  clientName?: string;
  source?: string;
  rawText?: string;
  confidenceScore: number;
  clinicalFindings?: {
    primaryDiagnoses: string[];
    mobilityLevel: 'Independent' | 'Assisted (Cane/Walker)' | 'Wheelchair Bound' | 'Bed-bound';
    adlScore: number;
    iadlScore: number;
    donScore: number;
    fallRisk: 'Low' | 'Moderate' | 'Severe';
    cognitiveImpairment: string;
    supervisionRequired: boolean;
  };
  clinicalMetrics?: {
    donScore: number | null;
    adlDeficits: string[];
    cognitiveScore?: string;
    fallRiskLevel?: string;
  };
  financialFindings?: {
    monthlyIncome: number;
    totalCountableAssets: number;
    isUnderMedicaidCeiling: boolean;
    homeOwnershipStatus: string;
  };
  financialMetrics?: {
    liquidAssets: number | null;
    monthlyIncome: number | null;
    isMedicaidEligibleAssetWise: boolean;
    isHomeExempt: boolean;
  };
  flags?: string[];
  statutoryProgramsQualified?: string[];
  prefilledApplicationData?: Record<string, any>;
  eligibilityOutcome?: {
    communityCareProgramEligible: boolean;
    medicaidLongTermCareEligible: boolean;
    respiteVoucherEligible: boolean;
    veteranAidEligible: boolean;
    rationale: string[];
    recommendedNextSteps: string[];
    missingDocuments: string[];
  };
}

export interface ProactiveAlert {
  id: string;
  personaId?: PersonaId | 'all';
  targetPersonaId?: string;
  title: string;
  category: string;
  severity?: 'urgent' | 'warning' | 'info';
  urgency?: 'Urgent' | 'Warning' | 'Informational' | string;
  timestamp: string;
  dueDate?: string;
  daysRemaining?: number;
  description: string;
  statutoryBasis?: string;
  actionLabel?: string;
  actionText?: string;
  actionTargetTab?: string;
  actionLink?: string;
  resolved?: boolean;
  isRead?: boolean;
}

export interface AgencyMetricCard {
  id: string;
  title: string;
  value: string;
  target: string;
  change: string;
  status: 'Critical' | 'Warning' | 'Optimal';
  category: string;
}

export interface AgencyMetric {
  totalCaregiversEngaged: number;
  activeCcpClients: number;
  avgApprovalDays: number;
  openRespiteVouchers: number;
  apsHotlineSpikes: number;
  satisfactionRate: number;
}

export interface RegionalDesertData {
  id?: string;
  regionId: string;
  regionName: string;
  counties?: string[];
  countySample?: string[];
  caregiverBurnoutIndex?: number;
  desertScore?: number;
  aideRatio?: number;
  waitlistDays?: number;
  adultDayCapacity?: number;
  respiteBedDeficitPercentage?: number;
  ccuCaseworkerLoadRatio?: string;
  status: 'critical' | 'stressed' | 'healthy' | 'Critical Shortage' | 'High Desert' | 'Moderate Coverage' | 'Optimal Coverage' | string;
  topUnmetNeed?: string;
  primaryShortage?: string;
}

export interface AgencyIntervention {
  id: string;
  title: string;
  region?: string;
  targetRegion?: string;
  severity?: 'high' | 'medium';
  impactDescription?: string;
  impactSummary?: string;
  recommendedAction?: string;
  description?: string;
  projectedBenefit?: string;
  statutoryApprovalRequired?: string;
  executed?: boolean;
  status?: string;
  lastExecuted?: string;
}

export interface ProviderItem {
  id: string;
  name: string;
  type: 'Adult Day Center' | 'In-Home Respite Care' | 'Skilled Nursing' | 'Veterans Home' | 'Area Agency on Aging (AAA)' | 'Adult Day Care' | 'Respite Center' | string;
  facilityRating?: number;
  county: string;
  city: string;
  address?: string;
  phone: string;
  openSlots?: number;
  waitlistTime?: string;
  waitlistDays?: number;
  capacityStatus?: string;
  acceptsMedicaidCCP?: boolean;
  medicaidAccepted?: boolean;
  services?: string[];
  languages?: string[];
  adaAccessible?: boolean;
  dementiaCertified?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: Date;
  statutoryRef?: string;
  statutoryReference?: string;
  simplifiedExplanation?: string;
  suggestedActions?: {
    label: string;
    actionType: 'navigate' | 'voucher' | 'careplan' | 'voice' | 'screening';
    target: string;
  }[];
  toolExecuted?: {
    name: string;
    status: 'success' | 'pending';
    details: string;
  };
}

export interface ForumComment {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  isDoaStaff?: boolean;
  isOfficialAnswer?: boolean;
  timestamp: string;
  content: string;
  likes: number;
}

export interface ForumThread {
  id: string;
  title: string;
  category: 'Dementia & Memory Care' | 'Kinship & Grandparents' | 'Veterans & Families' | 'Respite & Self-Care' | 'Medicaid & Financial Advice' | 'General Mutual Aid' | 'Equipment & Supplies';
  county: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  timestamp: string;
  content: string;
  tags: string[];
  likes: number;
  commentsCount: number;
  comments: ForumComment[];
  moderationStatus: 'approved' | 'pending_review' | 'flagged';
  moderationNote?: string;
  pinnedByDoa?: boolean;
  doaStaffVerified?: boolean;
  doaOfficialResponse?: {
    staffName: string;
    staffRole: string;
    agency: string;
    responseDate: string;
    message: string;
    statutoryCitation?: string;
  };
}

export interface CommunityGroup {
  id: string;
  name: string;
  category: 'Dementia & Memory Care' | 'Kinship Grandparents' | 'Veterans & Military' | 'Working Caregivers' | 'Spanish-Language (Familias)' | 'Rural Caregivers';
  description: string;
  meetingSchedule: string;
  format: 'Virtual (Zoom)' | 'In-Person' | 'Hybrid';
  locationOrPlatform: string;
  countyOrRegion: string;
  facilitatorName: string;
  facilitatorTitle: string;
  sponsorAgency: string;
  memberCount: number;
  nextMeetingDate: string;
  topics: string[];
  isJoined?: boolean;
  contactEmail?: string;
}

export interface CommunityResourceItem {
  id: string;
  title: string;
  category: 'Durable Medical Equipment' | 'Respite & Companion Exchange' | 'Sensory & Memory Kits' | 'Nutritional & Daily Supplies' | 'Caregiver Guides & Toolkits';
  description: string;
  donorOrLenderName: string;
  county: string;
  city: string;
  condition: 'Brand New' | 'Gently Used (Sanitized)' | 'Digital / Guide';
  status: 'Available' | 'Reserved' | 'In Use (Lending)';
  datePosted: string;
  doaInspected: boolean;
  contactOrClaimMethod: string;
  moderationStatus: 'approved' | 'pending';
}

export interface ModerationQueueItem {
  id: string;
  type: 'thread' | 'comment' | 'resource' | 'group';
  submittedBy: string;
  submissionDate: string;
  title: string;
  contentSummary: string;
  status: 'pending' | 'flagged' | 'approved' | 'rejected';
  reasonFlagged?: string;
  urgency: 'high' | 'normal' | 'low';
  category: string;
}

