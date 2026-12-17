import { ForumThread, CommunityGroup, CommunityResourceItem, ModerationQueueItem } from '../types/index.ts';

export interface CommunityBulletin {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'State Announcement' | 'Weather & Safety' | 'Grant Cycle' | 'Mutual Aid';
  pinnedBy: string;
  badge: string;
  actionLabel?: string;
  actionUrl?: string;
}

export const COMMUNITY_BULLETINS: CommunityBulletin[] = [
  {
    id: 'bulletin-1',
    title: 'IDoA Notice: $1,500 Emergency Respite Grants Open for Spring Allocations',
    content: 'Pursuant to Public Act 103-588, all 13 Area Agencies on Aging (AAAs) have received new vouchers for in-home and adult day respite relief. Primary family caregivers caring for older adults with DON-R scores >= 29 can apply immediately.',
    date: 'April 8, 2026',
    category: 'Grant Cycle',
    pinnedBy: 'IDoA Division of Community Care',
    badge: 'Official IDoA Announcement',
    actionLabel: 'Claim Respite Voucher'
  },
  {
    id: 'bulletin-2',
    title: 'Safe Heat & Cooling Centers Network Activated for Illinois Older Adults',
    content: 'Free air-conditioned senior centers, public libraries, and community partner sites are now open across Cook, Peoria, Sangamon, and St. Clair counties. Transportation assistance available via Senior HelpLine at 1-800-252-8966.',
    date: 'April 5, 2026',
    category: 'Weather & Safety',
    pinnedBy: 'Illinois Emergency Management Agency (IEMA) & IDoA',
    badge: 'Safety Alert'
  },
  {
    id: 'bulletin-3',
    title: 'Durable Medical Equipment Lending Drive: Wheelchairs & Ramps Available',
    content: 'Local community donors in DuPage, Lake, and Sangamon counties have contributed 14 sanitized transport wheelchairs and 3 portable threshold ramps. Free loaning for seniors awaiting Medicaid approval.',
    date: 'April 3, 2026',
    category: 'Mutual Aid',
    pinnedBy: 'DoA Volunteer Exchange Network',
    badge: 'Equipment Exchange'
  }
];

export const INITIAL_FORUM_THREADS: ForumThread[] = [
  {
    id: 'thread-1',
    title: 'Managing nighttime wandering & sundowning with early Alzheimer’s in Cook County',
    category: 'Dementia & Memory Care',
    county: 'Cook County (Naperville/Chicago)',
    authorName: 'Elena Morales',
    authorRole: 'Working Daughter & Caregiver',
    authorAvatar: 'EM',
    timestamp: '2 hours ago',
    content: 'My 81-year-old mother Maria has started waking up around 2:00 AM thinking she needs to walk to her old job. We installed door chime alarms, but I am exhausted from sleeping with one ear open. Are there other family caregivers in Illinois who have found sensory routines, lighting schedules, or county-funded monitoring devices that actually help?',
    tags: ['Alzheimer’s', 'Sundowning', 'Fall Prevention', 'Night Care', 'Sleep Deprivation'],
    likes: 18,
    commentsCount: 3,
    moderationStatus: 'approved',
    pinnedByDoa: true,
    doaStaffVerified: true,
    doaOfficialResponse: {
      staffName: 'Sarah Jenkins, LCSW',
      staffRole: 'CCU Care Coordinator',
      agency: 'North Shore Senior Services (Cook County Area Agency on Aging)',
      responseDate: '1 hour ago',
      message: 'Hello Elena, this is a very common and heartbreaking phase of Alzheimer’s. Under IDoA’s Assistive Technology Initiative, Cook County seniors with a DON-R score >= 29 are eligible for state-subsidized cellular wandering sensors and fall-detection GPS pendants at no out-of-pocket cost. Additionally, Casa Central and North Shore CCU offer specialized evening adult day respite slots to help reset circadian sleep rhythms. I have attached the direct CCU referral to your COMPASS care plan.',
      statutoryCitation: '320 ILCS 70/4.02 • Community Care Program Assistive Technology'
    },
    comments: [
      {
        id: 'c-1',
        authorName: 'Rosa Gutierrez',
        authorRole: 'Family Caregiver (Peoria)',
        authorAvatar: 'RG',
        timestamp: '1 hour ago',
        content: 'Elena, red nightlights made a huge difference for my father! Blue/white lights trick their brain into thinking it is dawn. Also, we put a dark bath rug in front of exterior doors—to someone with dementia it looks like a black hole, so they naturally avoid stepping onto it.',
        likes: 9
      },
      {
        id: 'c-2',
        authorName: 'David K., PT',
        authorRole: 'Community Physical Therapist',
        authorAvatar: 'DK',
        timestamp: '45 mins ago',
        content: 'Make sure there is a bedside commode and motion-sensor floor lighting from the bed to the bathroom. Many wandering incidents start as a search for the restroom in the dark.',
        likes: 6
      }
    ]
  },
  {
    id: 'thread-2',
    title: 'Grandparents raising grandkids: How to enroll in CPS school without expensive probate court?',
    category: 'Kinship & Grandparents',
    county: 'Cook County (Englewood)',
    authorName: 'Brenda Kowalski',
    authorRole: 'Kinship Grandmother',
    authorAvatar: 'BK',
    timestamp: 'Yesterday',
    content: 'I recently took in my two grandchildren (ages 7 and 9) after family hardship. When I went to register them for school, the clerk told me I needed a legal court guardianship order from Cook County probate court, which costs hundreds of dollars in filing fees that I cannot afford on my fixed pension. Is there an Illinois state law that protects grandparent caregivers?',
    tags: ['Kinship Care', 'CPS School Enrollment', 'P.A. 102-0498', 'Child-Only TANF', 'Grandparent Rights'],
    likes: 24,
    commentsCount: 2,
    moderationStatus: 'approved',
    pinnedByDoa: true,
    doaStaffVerified: true,
    doaOfficialResponse: {
      staffName: 'TiCarol Sanders',
      staffRole: 'Deputy Director',
      agency: 'Illinois Department on Aging (IDoA)',
      responseDate: 'Yesterday',
      message: 'Mrs. Kowalski, under Illinois Public Act 102-0498 (The Kinship Navigator Act) and 105 ILCS 5/10-20.12b, you DO NOT need a court-ordered probate guardianship to enroll your grandchildren in public schools. You are legally entitled to execute an "IDoA Administrative Caregiver School Enrollment Affidavit", which public school districts in Illinois must honor. Furthermore, you qualify for Child-Only TANF cash benefits of $455/month per child without your retirement savings or pension being subjected to means-testing.',
      statutoryCitation: 'Public Act 102-0498 & 105 ILCS 5/10-20.12b'
    },
    comments: [
      {
        id: 'c-3',
        authorName: 'Marcus Rivera',
        authorRole: 'Veteran Caregiver',
        authorAvatar: 'MR',
        timestamp: '18 hours ago',
        content: 'Brenda, do not let them give you the runaround! TiCarol is 100% correct. We used the state Kinship affidavit down in Peoria and the school district admitted the kids the very next morning.',
        likes: 11
      }
    ]
  },
  {
    id: 'thread-3',
    title: 'Combining VA Aid & Attendance ($2,229/mo) with State CCP in-home aides: No penalty!',
    category: 'Veterans & Families',
    county: 'Sangamon County (Springfield)',
    authorName: 'Marcus Rivera',
    authorRole: 'Veteran Son & Dual Caregiver',
    authorAvatar: 'MR',
    timestamp: '2 days ago',
    content: 'Just wanted to share a major win for other military families in Illinois. My 82-year-old father is a Korean War combat veteran. We were told by an outside insurance rep that if he got VA Aid & Attendance pension, he would lose his Illinois Community Care Program (CCP) state homemaker hours. We spoke with the IDoA Veterans Liaison and learned that federal VA Aid & Attendance is EXEMPT from Illinois Medicaid countable income for long-term care! We now receive both services safely.',
    tags: ['Veterans Dual-Benefit', 'VA Aid & Attendance', 'Community Care Program', 'IDVA', 'Medicaid Exemption'],
    likes: 31,
    commentsCount: 4,
    moderationStatus: 'approved',
    pinnedByDoa: false,
    doaStaffVerified: true,
    doaOfficialResponse: {
      staffName: 'Col. Thomas Reynolds',
      staffRole: 'IDVA / IDoA Inter-Agency Coordinator',
      agency: 'Illinois Department of Veterans’ Affairs',
      responseDate: '2 days ago',
      message: 'Thank you for highlighting this, Marcus. Illinois 320 ILCS 70 explicitly mandates inter-agency coordination between IDoA and IDVA. Wartime veterans and surviving spouses can safely stack VA pension non-service-connected pension with Illinois CCP chore/homemaker hours. Additionally, under Public Act 103-0621, any home wheelchair ramp permits must have local municipal fees waived for disabled veterans.',
      statutoryCitation: 'Public Act 103-0621 & 320 ILCS 70 Inter-Agency Accord'
    },
    comments: [
      {
        id: 'c-4',
        authorName: 'Arthur Washington',
        authorRole: 'Retired Veteran & Senior',
        authorAvatar: 'AW',
        timestamp: '1 day ago',
        content: 'God bless you for posting this, Marcus. I have been hesitating to apply for the VA pension for two years thinking they would cut off my homemaker Mrs. Davis. I am calling my CCU caseworker tomorrow.',
        likes: 14
      }
    ]
  },
  {
    id: 'thread-4',
    title: 'Free Drive Medical Rollator with padded seat & basket in Naperville - sanitized & ready',
    category: 'Equipment & Supplies',
    county: 'DuPage County (Naperville)',
    authorName: 'Clara Jenkins',
    authorRole: 'Community Donor & Former Caregiver',
    authorAvatar: 'CJ',
    timestamp: '3 days ago',
    content: 'My father no longer needs his 4-wheel Drive Medical rollator (supports up to 300 lbs, dual hand brakes, under-seat storage). It was completely sanitized, inspected by the local Senior Center, and is free to any Illinois family or senior who needs it immediately while awaiting insurance authorization.',
    tags: ['Equipment Donation', 'Free Rollator', 'Mobility Aid', 'Naperville', 'Sanitized'],
    likes: 15,
    commentsCount: 1,
    moderationStatus: 'approved',
    pinnedByDoa: false,
    doaStaffVerified: true,
    comments: [
      {
        id: 'c-5',
        authorName: 'Elena Morales',
        authorRole: 'Caregiver',
        authorAvatar: 'EM',
        timestamp: '2 days ago',
        content: 'Hi Clara, is this still available? My mother Maria has a severe fall risk score and our Medicare mobility claim is still stuck in review.',
        likes: 4
      }
    ]
  },
  {
    id: 'thread-5',
    title: 'What does the $17,500 Illinois Medicaid Asset Ceiling actually include?',
    category: 'Medicaid & Financial Advice',
    county: 'Peoria County',
    authorName: 'Thomas O’Connor',
    authorRole: 'Son caring for 84yo Father',
    authorAvatar: 'TO',
    timestamp: '4 days ago',
    content: 'We are trying to qualify Dad for Illinois Community Care Program (CCP) in-home care so he does not have to go into a nursing home. The caseworker mentioned a $17,500 non-exempt asset limit. Does his primary house or his 2012 Chevy Impala count against this limit? We are terrified he will have to sell his house.',
    tags: ['Medicaid Rules', 'Asset Limit $17,500', 'Home Exemption', 'Car Exemption', 'HFS Rules'],
    likes: 27,
    commentsCount: 2,
    moderationStatus: 'approved',
    pinnedByDoa: true,
    doaStaffVerified: true,
    doaOfficialResponse: {
      staffName: 'Sarah Jenkins, LCSW',
      staffRole: 'CCU Care Coordinator',
      agency: 'Illinois Department of Healthcare & Family Services (HFS) Partner Liaison',
      responseDate: '4 days ago',
      message: 'Thomas, please rest assured: Dad DOES NOT have to sell his house or car! Under Illinois HFS Medicaid rules (89 Ill. Adm. Code 120.382), the primary residence (where the applicant lives) is 100% EXEMPT up to $713,000 in equity. Additionally, ONE motor vehicle used for medical transportation or daily living is 100% EXEMPT regardless of its blue-book value. The $17,500 limit applies only to liquid non-exempt assets (checking, savings, CDs, stocks, and secondary real estate).',
      statutoryCitation: '89 Ill. Adm. Code 120.382 & HFS Medical Policy Manual 07-02-00'
    },
    comments: [
      {
        id: 'c-6',
        authorName: 'Brenda Kowalski',
        authorRole: 'Kinship Caregiver',
        authorAvatar: 'BK',
        timestamp: '3 days ago',
        content: 'Thank you Sarah for clarifying this! There are so many misleading rumors online that frighten families away from applying for state help they earned.',
        likes: 12
      }
    ]
  },
  {
    id: 'thread-6',
    title: 'Caregiver burnout: How I finally took a weekend off using the $1,500 Respite Grant',
    category: 'Respite & Self-Care',
    county: 'Lake County (Waukegan)',
    authorName: 'Sandra Phillips',
    authorRole: 'Spouse Caregiver (Age 72)',
    authorAvatar: 'SP',
    timestamp: '5 days ago',
    content: 'For three years I have not slept more than 4 consecutive hours caring for my husband with Parkinson’s. Last month, our CCU caseworker helped me claim the Illinois $1,500 Emergency Respite Voucher under Public Act 103-588. A certified home health aide came Friday afternoon through Sunday evening. I slept, went to church, and visited my sister. I felt like a human being again. If you are on the fence about asking for help, please apply—it saved my health.',
    tags: ['Respite Voucher', 'P.A. 103-588', 'Spousal Caregiver', 'Burnout Prevention', 'Self-Care'],
    likes: 42,
    commentsCount: 3,
    moderationStatus: 'approved',
    pinnedByDoa: false,
    doaStaffVerified: true,
    comments: [
      {
        id: 'c-7',
        authorName: 'Elena Morales',
        authorRole: 'Caregiver',
        authorAvatar: 'EM',
        timestamp: '4 days ago',
        content: 'Sandra, reading this brought tears to my eyes. I felt so guilty even thinking about respite care, but I am at my breaking point. I just downloaded the voucher application through COMPASS.',
        likes: 18
      }
    ]
  }
];

export const COMMUNITY_GROUPS: CommunityGroup[] = [
  {
    id: 'grp-1',
    name: 'Cook County Dementia & Memory Caregiver Circle',
    category: 'Dementia & Memory Care',
    description: 'A warm, confidential weekly support space for adult children and spouses caring for loved ones with Alzheimer’s, Lewy Body, or Vascular dementia. Focus on behavioral management, wandering, and caregiver self-care.',
    meetingSchedule: 'Every Thursday, 6:30 PM - 8:00 PM CST',
    format: 'Hybrid',
    locationOrPlatform: 'Virtual Zoom & In-Person at Chicago Cultural Center (Room 302)',
    countyOrRegion: 'Cook County & Chicagoland',
    facilitatorName: 'Dr. Aris Thorne, PsyD & Sarah Jenkins, LCSW',
    facilitatorTitle: 'Cognitive Specialist & IDoA CCU Coordinator',
    sponsorAgency: 'Illinois Department on Aging & AgeOptions',
    memberCount: 84,
    nextMeetingDate: 'Thursday, April 16, 2026',
    topics: ['Sundowning Techniques', 'Medicaid Memory Care Waivers', 'Grief & Ambiguous Loss', 'Emergency Respite Access'],
    isJoined: true,
    contactEmail: 'dementia-circle@ageoptions.org'
  },
  {
    id: 'grp-2',
    name: 'Grandparents as Parents of Illinois (GAPI) Kinship Network',
    category: 'Kinship Grandparents',
    description: 'Dedicated to grandparents and older relatives raising grandchildren in Illinois. Learn how to navigate school enrollment without probate court, claim child-only cash grants, and share trauma-informed parenting advice.',
    meetingSchedule: '1st & 3rd Tuesday of every month, 10:00 AM - 11:30 AM CST',
    format: 'Virtual (Zoom)',
    locationOrPlatform: 'Statewide Illinois Secure Zoom Video Room',
    countyOrRegion: 'Statewide (Cook, Peoria, Winnebago, Sangamon)',
    facilitatorName: 'Maritza Cruz, MSW',
    facilitatorTitle: 'State Kinship Navigator Lead',
    sponsorAgency: 'IDoA Kinship Navigator Initiative (P.A. 102-0498)',
    memberCount: 112,
    nextMeetingDate: 'Tuesday, April 21, 2026',
    topics: ['CPS School Enrollment Affidavits', 'Pediatric Medicaid', 'Child-Only TANF ($455/mo)', 'Summer Camp Grants'],
    isJoined: false,
    contactEmail: 'kinship-navigator@illinois.gov'
  },
  {
    id: 'grp-3',
    name: 'Illinois Veterans Family Caregiver Fellowship',
    category: 'Veterans & Military',
    description: 'Peer-led support circle for spouses, children, and battle buddies caring for aging or disabled military veterans. Covers stacking VA Aid & Attendance with Illinois CCP, PTSD care, and wheelchair ramp grants.',
    meetingSchedule: 'Monthly (Last Wednesday), 7:00 PM - 8:30 PM CST',
    format: 'Hybrid',
    locationOrPlatform: 'Springfield VFW Post 755 & Zoom Video Room',
    countyOrRegion: 'Sangamon, Adams & Central Illinois',
    facilitatorName: 'Marcus Rivera & Capt. Ray Vance (Ret.)',
    facilitatorTitle: 'Certified Veteran Peer Specialist',
    sponsorAgency: 'Illinois Department of Veterans’ Affairs (IDVA) & IDoA',
    memberCount: 63,
    nextMeetingDate: 'Wednesday, April 29, 2026',
    topics: ['Dual VA + State Benefits', 'Ramp Permit Fee Waivers (P.A. 103-0621)', 'Veterans Home Admissions', 'Agent Orange Registry'],
    isJoined: false,
    contactEmail: 'veterans-care@idva.illinois.gov'
  },
  {
    id: 'grp-4',
    name: 'Working Caregivers Evening Cohort',
    category: 'Working Caregivers',
    description: 'Designed specifically for family members balancing full-time employment with after-hours eldercare. Practical time management hacks, FMLA rights in Illinois, and paid family caregiver compensation models.',
    meetingSchedule: 'Every other Monday, 8:00 PM - 9:00 PM CST',
    format: 'Virtual (Zoom)',
    locationOrPlatform: 'Virtual Evening Zoom',
    countyOrRegion: 'Northern & Central Illinois',
    facilitatorName: 'Rachel Goldstein, SPHR & Elder Law Advocate',
    facilitatorTitle: 'Workplace Eldercare Advisor',
    sponsorAgency: 'Family Caregiver Support Program (Act 4509)',
    memberCount: 97,
    nextMeetingDate: 'Monday, April 20, 2026',
    topics: ['Illinois Paid Leave for All Workers Act', 'Hiring Family as Homemakers', 'Employer Assistance Programs (EAPs)', 'Boundaries & Guilt'],
    isJoined: false,
    contactEmail: 'working-caregivers@illinois.gov'
  },
  {
    id: 'grp-5',
    name: 'Familias Latinas Cuidadoras de Illinois',
    category: 'Spanish-Language (Familias)',
    description: 'Grupo de apoyo completamente en español para familiares que cuidan a adultos mayores con demencia o enfermedades crónicas. Enfoque cultural en el respeto a los abuelos y acceso a beneficios estatales de Illinois.',
    meetingSchedule: 'Cada dos sábados, 10:30 AM - 12:00 PM CST',
    format: 'In-Person',
    locationOrPlatform: 'Casa Central Centro de Bienestar (1343 N California Ave, Chicago)',
    countyOrRegion: 'Cook & DuPage Counties',
    facilitatorName: 'Lic. Sofia Benitez, Trabajadora Social',
    facilitatorTitle: 'Coordinadora de Salud Comunitaria',
    sponsorAgency: 'Casa Central & IDoA Hispanic Outreach Division',
    memberCount: 56,
    nextMeetingDate: 'Sábado, 18 de Abril, 2026',
    topics: ['Programa de Cuidado Comunitario (CCP)', 'Cuidado de Memoria Bilingüe', 'Alivio de Respiro de $1,500', 'Salud Emocional'],
    isJoined: false,
    contactEmail: 'familias@casacentral.org'
  },
  {
    id: 'grp-6',
    name: 'Southern Illinois Rural Caregiver Relief Network',
    category: 'Rural Caregivers',
    description: 'Overcoming isolation and sparse provider density in Southern Illinois. Connect with fellow caregivers in rural counties to coordinate volunteer transportation, shared grocery runs, and mobile CCU clinic visits.',
    meetingSchedule: '2nd Thursday of every month, 1:00 PM - 2:30 PM CST',
    format: 'Hybrid',
    locationOrPlatform: 'Carbondale Public Library & Teleconference Dial-In',
    countyOrRegion: 'Jackson, Williamson, Pope, Union & Saline Counties',
    facilitatorName: 'Pastor James McClain & Nurse Judy Adams',
    facilitatorTitle: 'Rural Aging Coalition Facilitators',
    sponsorAgency: 'Egyptian Area Agency on Aging & IDoA',
    memberCount: 41,
    nextMeetingDate: 'Thursday, May 14, 2026',
    topics: ['Volunteer Rural Transportation', 'Mobile Van CCU Visits', 'Propane & Winterization Subsidies', 'Tele-Respite Companions'],
    isJoined: false,
    contactEmail: 'rural-network@egyptianaaa.org'
  }
];

export const COMMUNITY_RESOURCES: CommunityResourceItem[] = [
  {
    id: 'res-1',
    title: 'Drive Medical Nitro Heavy-Duty Rollator (350 lb capacity)',
    category: 'Durable Medical Equipment',
    description: 'Gently used four-wheel rollator with ergonomic handbrakes, padded backrest, and large front casters for navigating uneven outdoor sidewalks. Sanitized and inspected by Naperville Senior Center.',
    donorOrLenderName: 'Clara Jenkins (Family Donor)',
    county: 'DuPage County',
    city: 'Naperville',
    condition: 'Gently Used (Sanitized)',
    status: 'Available',
    datePosted: 'April 9, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Pickup at Naperville Community Center or free volunteer drop-off within 15 miles.',
    moderationStatus: 'approved'
  },
  {
    id: 'res-2',
    title: 'Moen Shower Transfer Bench with Padded Seat & Suction Feet',
    category: 'Durable Medical Equipment',
    description: 'Heavy-duty adjustable shower transfer bench. Allows older adults with limited mobility to slide safely into bathtubs without stepping over the high edge. Cleaned with hospital-grade sanitization.',
    donorOrLenderName: 'St. Clair County Medical Loan Closet',
    county: 'St. Clair County',
    city: 'Belleville',
    condition: 'Gently Used (Sanitized)',
    status: 'Available',
    datePosted: 'April 7, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Available for immediate pickup at St. Clair AAA Office.',
    moderationStatus: 'approved'
  },
  {
    id: 'res-3',
    title: 'Alzheimer’s Sensory Fidget Blanket & Music Memory Player Kit',
    category: 'Sensory & Memory Kits',
    description: 'Handcrafted sensory stimulation kit including a tactile activity apron (zippers, buckles, soft textures) and a pre-loaded simple one-button radio featuring 1950s/60s big band and gospel favorites.',
    donorOrLenderName: 'Peoria Memory Care Guild',
    county: 'Peoria County',
    city: 'Peoria',
    condition: 'Brand New',
    status: 'Available',
    datePosted: 'April 6, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Shipped free statewide via IDoA Caregiver Outreach Mailer.',
    moderationStatus: 'approved'
  },
  {
    id: 'res-4',
    title: 'Volunteer Phone Companion & Well-Check Cooperative',
    category: 'Respite & Companion Exchange',
    description: 'Trained volunteer senior companions provide friendly 20-minute daily morning or afternoon telephone calls to check in on homebound older adults while family caregivers are at work.',
    donorOrLenderName: 'Retired Senior Volunteer Program (RSVP) of Springfield',
    county: 'Sangamon County',
    city: 'Springfield',
    condition: 'Digital / Guide',
    status: 'Available',
    datePosted: 'April 4, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Enroll through COMPASS 1-click coordinator match.',
    moderationStatus: 'approved'
  },
  {
    id: 'res-5',
    title: 'Caregiver Toolkit: Step-by-Step Illinois Medicaid Long-Term Care Guide',
    category: 'Caregiver Guides & Toolkits',
    description: 'A 24-page plain-language PDF cheatsheet prepared by Illinois elder law social workers. Breaks down spend-down rules, exempt home and vehicle exemptions, and DON-R score preparation.',
    donorOrLenderName: 'Illinois Coalition on Aging Legal Clinic',
    county: 'Statewide',
    city: 'Chicago / Springfield',
    condition: 'Digital / Guide',
    status: 'Available',
    datePosted: 'April 2, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Instant Free Download (PDF, ePub, Large Print).',
    moderationStatus: 'approved'
  },
  {
    id: 'res-6',
    title: 'Portable 6-Foot Aluminum Wheelchair Ramp with Non-Skid Tread',
    category: 'Durable Medical Equipment',
    description: 'Foldable aluminum threshold ramp with carrying handle. Perfect for homes with 2 to 3 exterior porch steps. Safety rated for 600 lbs.',
    donorOrLenderName: 'VFW Post 755 Mobility Closet',
    county: 'Sangamon County',
    city: 'Springfield',
    condition: 'Gently Used (Sanitized)',
    status: 'In Use (Lending)',
    datePosted: 'March 28, 2026',
    doaInspected: true,
    contactOrClaimMethod: 'Currently reserved through April 24, 2026. Join waiting list.',
    moderationStatus: 'approved'
  }
];

export const INITIAL_MODERATION_QUEUE: ModerationQueueItem[] = [
  {
    id: 'mod-1',
    type: 'thread',
    submittedBy: 'Gregory Vance (Kane County)',
    submissionDate: '15 mins ago',
    title: 'Seeking reliable overnight aide in Aurora - willing to pay private cash rate',
    contentSummary: 'User is posting seeking private caregivers and included a personal cellphone number and street address in Aurora.',
    status: 'pending',
    reasonFlagged: 'Contains Protected Contact Information (Phone/Address) - Requires Redaction for User Safety before Approval.',
    urgency: 'high',
    category: 'Safety & PII Screening'
  },
  {
    id: 'mod-2',
    type: 'resource',
    submittedBy: 'Lake County Senior Volunteers',
    submissionDate: '1 hour ago',
    title: 'Donation: Invacare Lightweight Transport Chair (Blue)',
    contentSummary: 'Manual transport chair donated by local family. Cleaned and tested by community center volunteer staff.',
    status: 'pending',
    urgency: 'normal',
    category: 'Equipment Inspection'
  },
  {
    id: 'mod-3',
    type: 'comment',
    submittedBy: 'Anonymous User',
    submissionDate: '3 hours ago',
    title: 'Comment on Medicaid Asset Limits Thread',
    contentSummary: 'User commented advocating transferring home deed to third-party offshore trust to bypass Medicaid 5-year lookback.',
    status: 'flagged',
    reasonFlagged: 'Potentially misleading legal/Medicaid advice contrary to Illinois HFS regulations (89 Ill. Adm. Code 120.385).',
    urgency: 'high',
    category: 'Regulatory Accuracy'
  }
];
