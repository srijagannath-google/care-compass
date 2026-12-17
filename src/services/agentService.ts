import { Persona, ChatMessage } from '../types/index.ts';
import { ILLINOIS_PROVIDERS } from '../data/providersData.ts';

export function generateAgentResponse(
  userQuery: string,
  activePersona: Persona,
  plainLanguageMode: boolean
): ChatMessage {
  const queryLower = userQuery.toLowerCase();
  const timestamp = new Date();

  // 1. Search Illinois Licensed Provider Directory
  const isProviderSearch = 
    queryLower.includes('provider') ||
    queryLower.includes('directory') ||
    queryLower.includes('facility') ||
    queryLower.includes('facilities') ||
    queryLower.includes('day care') ||
    queryLower.includes('day center') ||
    queryLower.includes('respite center') ||
    queryLower.includes('find care') ||
    queryLower.includes('find respite') ||
    queryLower.includes('search respite') ||
    queryLower.includes('search provider') ||
    queryLower.includes('locate provider') ||
    queryLower.includes('care home') ||
    queryLower.includes('veterans home');

  if (isProviderSearch) {
    let matchedProviders = ILLINOIS_PROVIDERS.filter((p) => {
      // Location matching
      const countyName = p.county.toLowerCase().replace(' county', '');
      const cityName = p.city.toLowerCase();
      const locationMatch = queryLower.includes(countyName) || 
                            queryLower.includes(cityName) || 
                            (queryLower.includes('chicago') && (countyName === 'cook' || cityName.includes('chicago'))) ||
                            (queryLower.includes('springfield') && countyName === 'sangamon') ||
                            (queryLower.includes('peoria') && countyName === 'peoria') ||
                            (queryLower.includes('naperville') && countyName === 'dupage') ||
                            (queryLower.includes('joliet') && countyName === 'will') ||
                            (queryLower.includes('waukegan') && countyName === 'lake');

      // Type matching
      const typeMatch = (queryLower.includes('adult day') && (p.type.includes('Adult Day') || p.type.includes('Day Center'))) ||
                        (queryLower.includes('in-home') && p.type.includes('In-Home')) ||
                        (queryLower.includes('in home') && p.type.includes('In-Home')) ||
                        (queryLower.includes('veteran') && p.type.includes('Veterans Home')) ||
                        ((queryLower.includes('aaa') || queryLower.includes('agency')) && p.type.includes('Area Agency'));

      // Speciality matching
      const memoryMatch = (queryLower.includes('memory') || queryLower.includes('dementia')) && (p.dementiaCertified || p.services?.some(s => s.toLowerCase().includes('memory')));
      const medicaidMatch = (queryLower.includes('medicaid') || queryLower.includes('ccp')) && (p.acceptsMedicaidCCP || p.medicaidAccepted);

      return locationMatch || typeMatch || memoryMatch || medicaidMatch;
    });

    // If query was broad (e.g. "search providers" or "show provider directory"), default to top available providers
    if (matchedProviders.length === 0) {
      matchedProviders = ILLINOIS_PROVIDERS.filter(p => (p.openSlots && p.openSlots > 0) || p.capacityStatus?.includes('Open'));
    }

    const displayProviders = matchedProviders.slice(0, 3);
    const count = matchedProviders.length;

    let responseText = '';
    if (plainLanguageMode) {
      responseText = `I searched the Illinois Provider Registry for you! We found ${count} licensed care facilit${count === 1 ? 'y' : 'ies'} with verified capacity:\n\n` +
        displayProviders.map(p => 
          `• **${p.name}** (${p.type})\n  📍 ${p.city}, ${p.county}\n  📞 Phone: ${p.phone}\n  🟢 Capacity: ${p.capacityStatus || `${p.openSlots} open slots`}\n  🛡️ Medicaid/CCP: ${p.acceptsMedicaidCCP ? 'Yes, accepted (can use $1,500 state respite voucher)' : 'Private Pay'}`
        ).join('\n\n') +
        `\n\nYou can also search and filter all providers by county, facility type, and capacity in the Caregiver Portal.`;
    } else {
      responseText = `Pursuant to 320 ILCS 70/25-20 (Caregiver Assistance and Resource Portal Act), the Illinois Department on Aging maintains real-time capacity and bed registry data for licensed respite and adult day providers. Found **${count} active providers** matching your parameters:\n\n` +
        displayProviders.map(p => 
          `🏢 **${p.name}**\n  • Type: ${p.type} | Rating: ★ ${p.facilityRating || 4.7}\n  • Location: ${p.address || `${p.city}, IL (${p.county})`}\n  • Phone: ${p.phone}\n  • Real-Time Status: ${p.capacityStatus || `${p.openSlots} slots available`} (${p.waitlistTime || `${p.waitlistDays}d waitlist`})\n  • Statutory Coverage: ${p.acceptsMedicaidCCP ? 'In-Network Community Care Program (CCP) & $1,500 Respite Vouchers' : 'Private Direct Billing'}\n  • Specialties: ${(p.services || []).slice(0, 3).join(', ')}`
        ).join('\n\n') +
        `\n\nYou can access the full searchable directory with multi-criteria filtering in the Caregiver Portal.`;
    }

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text: responseText,
      timestamp,
      statutoryRef: '320 ILCS 70/25-20 (State Respite & Provider Network)',
      statutoryReference: '320 ILCS 70/25-20',
      simplifiedExplanation: `Found ${count} licensed Illinois providers with open slots and Medicaid/voucher acceptance.`,
      suggestedActions: [
        { label: 'Open Searchable Provider Directory', actionType: 'navigate', target: 'caregiver' },
        { label: 'Claim $1,500 Respite Voucher', actionType: 'voucher', target: 'caregiver' }
      ],
      toolExecuted: {
        name: 'IllinoisProviderDirectorySearch',
        status: 'success',
        details: `Queried Illinois licensed provider registry: returned ${count} facilities matching search criteria.`
      }
    };
  }

  // 2. Respite Care & $1,500 Voucher
  if (queryLower.includes('respite') || queryLower.includes('break') || queryLower.includes('voucher') || queryLower.includes('grant') || queryLower.includes('1500') || queryLower.includes('1,500')) {
    const text = plainLanguageMode
      ? `As a family caregiver in Illinois, you can get free temporary care for your loved one so you can take a rest, run errands, or sleep. Through Illinois Act 4509, the State provides a $1,500 emergency voucher that pays for a verified in-home aide or an adult day center. You do not have to pay this back.`
      : `Under the Illinois Caregiver Assistance and Resource Portal Act (320 ILCS 70/25-20), family caregivers are entitled to emergency and planned respite care subsidies. The Department on Aging provides $1,500 direct service vouchers for adult day centers and licensed home care aides to prevent caregiver burnout.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-20 (Respite Grant Authority)',
      statutoryReference: '320 ILCS 70/25-20',
      simplifiedExplanation: 'Emergency vouchers give you relief hours with a certified caregiver at zero out-of-pocket cost.',
      suggestedActions: [
        { label: 'Claim $1,500 Respite Voucher', actionType: 'voucher', target: 'caregiver' },
        { label: 'Open Searchable Provider Directory', actionType: 'navigate', target: 'caregiver' }
      ],
      toolExecuted: {
        name: 'IllinoisRespiteVoucherAPI',
        status: 'success',
        details: 'Checked FY2026 voucher pool for Illinois: 1,420 vouchers currently available.'
      }
    };
  }

  // 2. Medicaid & CCP Asset Limit ($17,500)
  if (queryLower.includes('medicaid') || queryLower.includes('asset') || queryLower.includes('savings') || queryLower.includes('17,500') || queryLower.includes('limit') || queryLower.includes('bank')) {
    const text = plainLanguageMode
      ? `Good news: Illinois raised the savings limit! Previously you could only keep $2,000 to qualify for Medicaid in-home help. Today, you are allowed to keep up to $17,500 in your bank account, and your primary home and one car do NOT count against you.`
      : `Pursuant to updated Illinois Department of Healthcare and Family Services (HFS) administrative rules aligned with 320 ILCS 70/25-15, the non-exempt liquid asset ceiling for Medicaid Long-Term Services and the Community Care Program (CCP) has increased to $17,500. Homestead property and one personal vehicle remain 100% exempt.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-15 & HFS Administrative Rule Title 89',
      statutoryReference: '320 ILCS 70/25-15',
      simplifiedExplanation: 'You can keep up to $17,500 in savings and still receive state-paid home care aides.'
    };
  }

  // 3. Determination of Need (DON-R) & Score
  if (queryLower.includes('don') || queryLower.includes('score') || queryLower.includes('points') || queryLower.includes('assessment') || queryLower.includes('need') || queryLower.includes('chore')) {
    const text = plainLanguageMode
      ? `To get state-paid helpers to come to your house for cooking, cleaning, or bathing, Illinois does a standard test called the DON-R. You need 29 points or higher to qualify. The more help you need with daily tasks, the higher your score.`
      : `The Determination of Need (DON-R) assessment is Illinois's statutory instrument under Title 89 Section 240 for Community Care Program (CCP) authorization. A composite score of 29 points or greater establishes eligibility for state-subsidized homemaker services, chore assistance, and emergency response pendants.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-25 & Title 89 Sec. 240',
      statutoryReference: '320 ILCS 70/25-25',
      suggestedActions: [
        { label: 'Calculate DON-R Score', actionType: 'navigate', target: 'senior' },
        { label: 'Upload Medical Summary for Instant Scoring', actionType: 'navigate', target: 'documents' }
      ]
    };
  }

  // 4. Veteran Wheelchair Ramp & Dual Benefits
  if (queryLower.includes('veteran') || queryLower.includes('va') || queryLower.includes('ramp') || queryLower.includes('permit') || queryLower.includes('103-0621') || queryLower.includes('marcus')) {
    const text = plainLanguageMode
      ? `Illinois law protects veterans: First, if you build a wheelchair ramp for a disabled veteran, cities and towns cannot charge you any building permit or inspection fees (Public Act 103-0621). Second, you can receive BOTH VA Aid & Attendance monthly money AND Illinois state in-home care aides together without losing benefits.`
      : `Under Illinois Public Act 103-0621 and 320 ILCS 70/25-30, municipal building permit fees are 100% waived for accessibility ramp construction for disabled veterans. Furthermore, federal VA Aid & Attendance pension payments are classified as medical necessity funds and do not offset or disqualify veterans from Illinois Community Care Program (CCP) service allocations.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: 'Public Act 103-0621 & 320 ILCS 70/25-30',
      statutoryReference: 'Public Act 103-0621',
      suggestedActions: [
        { label: 'Generate Official P.A. 103-0621 Permit Fee Waiver', actionType: 'navigate', target: 'veterans' },
        { label: 'View Illinois State Veterans Homes Capacity', actionType: 'navigate', target: 'veterans' }
      ]
    };
  }

  // 5. Kinship Grandparents Raising Grandchildren
  if (queryLower.includes('grandparent') || queryLower.includes('grandchild') || queryLower.includes('kinship') || queryLower.includes('custody') || queryLower.includes('school') || queryLower.includes('brenda')) {
    const text = plainLanguageMode
      ? `If you are a grandparent raising grandchildren in Illinois, you are not alone. Through the Kinship Navigator, you can get free legal help to verify custody for school enrollment, child-only cash grants through TANF (which do not count your own pension), and emergency food vouchers.`
      : `Enacted under Public Act 102-0498 and codified in 320 ILCS 70, the Illinois Kinship Navigator provides comprehensive support for relative caregivers. Non-parent custodians can access child-only TANF cash subsidies, expedited CPS school enrollment verifications, and legal guardianship assistance.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: 'P.A. 102-0498 & 320 ILCS 70 Kinship Navigator',
      statutoryReference: 'P.A. 102-0498'
    };
  }

  // 6. Hospital Discharge / Expedited Triage
  if (queryLower.includes('discharge') || queryLower.includes('hospital') || queryLower.includes('social worker') || queryLower.includes('david') || queryLower.includes('readmission')) {
    const text = plainLanguageMode
      ? `COMPASS allows hospital discharge social workers to turn medical notes into an approved state in-home care plan in minutes. Upload the doctor's discharge summary, and COMPASS calculates the DON score and alerts the local CCU to send helpers before the patient leaves the hospital.`
      : `To prevent 30-day hospital readmissions, 320 ILCS 70/25-25 mandates an expedited hospital-to-home intake pipeline. COMPASS multi-modal document intelligence extracts DON clinical indicators and transmits pre-populated ABE intake packets directly to regional CCUs for same-day authorization.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-25 (Hospital Transition Protocol)',
      statutoryReference: '320 ILCS 70/25-25'
    };
  }

  // 7. Agency Dashboard / Desert Telemetry
  if (queryLower.includes('desert') || queryLower.includes('leadership') || queryLower.includes('ticarol') || queryLower.includes('freeze') || queryLower.includes('van') || queryLower.includes('intervention')) {
    const text = plainLanguageMode
      ? `State leaders can view care desert heatmaps showing where Illinois seniors lack home aides. With 1 click, leaders can dispatch mobile CCU vans with satellite internet to rural counties or move extra emergency respite money to high-need areas like Cook County.`
      : `Under 320 ILCS 70/25-35, IDoA executive leadership monitors regional service desert telemetry and caseworker load ratios across all 5 planning districts. The system provides 1-click operational interventions to deploy Mobile CCU units, release surge respite pools, or issue statewide severe freeze protocols.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-35 (Executive Telemetry & Interventions)',
      statutoryReference: '320 ILCS 70/25-35',
      suggestedActions: [
        { label: 'View Agency Operations Console', actionType: 'navigate', target: 'dashboard' }
      ]
    };
  }

  // 8. Caseworker Caseload & Triage Queue
  if (queryLower.includes('caseload') || queryLower.includes('ratio') || queryLower.includes('caseworker') || queryLower.includes('queue') || queryLower.includes('triage') || queryLower.includes('target')) {
    const text = plainLanguageMode
      ? `Illinois sets a goal that each caseworker should manage no more than 35 families at a time. The COMPASS system flags overworked areas and prioritizes high-risk seniors—like those at risk of freezing or falling—so caseworkers can help them first.`
      : `Pursuant to 320 ILCS 70/25-35, the State establishes a statutory caseload ceiling of 1:35 for Area Agency on Aging Care Coordination Units (CCUs). The triage engine autonomously scores client acuity, flag potential APS emergencies, and routes caseload surge interventions.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-35 (Caseworker Staffing Ratios)',
      statutoryReference: '320 ILCS 70/25-35',
      suggestedActions: [
        { label: 'Open Caseworker Triage Queue', actionType: 'navigate', target: 'dashboard' }
      ]
    };
  }

  // 9. Assistive Medical Equipment & DME Loan Library
  if (queryLower.includes('equipment') || queryLower.includes('dme') || queryLower.includes('wheelchair loan') || queryLower.includes('borrow') || queryLower.includes('loan closet') || queryLower.includes('lending') || queryLower.includes('shower chair') || queryLower.includes('depot') || queryLower.includes('peer') || queryLower.includes('forum')) {
    const text = plainLanguageMode
      ? `Through the Illinois Assistive Technology Exchange, families can borrow medical equipment like wheelchairs, walkers, and shower chairs for 100% free. You can pick them up at local lending closets across Illinois, and borrow them as long as your loved one needs them.`
      : `Under 320 ILCS 70 Durable Medical Equipment (DME) Reutilization Provisions, the Illinois Department on Aging sponsors regional assistive technology lending closets. Seniors and family caregivers can access sanitized wheelchairs, motorized scooters, hospital beds, and transfer benches with zero copay.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70 Assistive Technology & DME Exchange',
      statutoryReference: '320 ILCS 70',
      suggestedActions: [
        { label: 'Browse Equipment Lending Library', actionType: 'navigate', target: 'community' }
      ]
    };
  }

  // 10. Caregiver Burnout & Zarit Strain Screener
  if (queryLower.includes('screener') || queryLower.includes('burnout') || queryLower.includes('strain') || queryLower.includes('zarit') || queryLower.includes('scanner')) {
    const text = plainLanguageMode
      ? `Caregiving is hard work, and burnout is real. Illinois offers a quick 4-question checkup called the Caregiver Strain Screener. If you score moderate or high strain, the state can instantly approve up to 20 hours per month of free respite care so you can take a break.`
      : `Under 320 ILCS 70/25-20, the Illinois Caregiver Assessment Framework incorporates the clinical Zarit Burden Scale to screen for physical, emotional, and financial strain. Scores demonstrating moderate to high burden trigger automated CCU authorizations for up to 20 hours/month of subsidized emergency respite.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70/25-20 (Caregiver Strain Assessment)',
      statutoryReference: '320 ILCS 70/25-20',
      suggestedActions: [
        { label: 'Take Caregiver Burnout Screener', actionType: 'screener', target: 'caregiver' },
        { label: 'Claim $1,500 Respite Voucher', actionType: 'voucher', target: 'caregiver' }
      ]
    };
  }

  // 11. Paid Family Caregiver Allowance
  if (queryLower.includes('paid caregiver') || queryLower.includes('pay family') || queryLower.includes('allowance') || queryLower.includes('compensation') || queryLower.includes('hire family')) {
    const text = plainLanguageMode
      ? `Yes! In Illinois, adult children and family relatives can be paid by the state to take care of an elderly parent at home. Under the Community Care Program, you can enroll as an authorized caregiver aide and receive up to $1,420 per month tax-free.`
      : `Pursuant to Title 89 Ill. Adm. Code 240 and 320 ILCS 70/4.02, family members (excluding legally responsible spouses) are eligible for enrollment and certification as paid In-Home Homemaker/Chore Aides under the Community Care Program (CCP), earning state-funded wages of up to $1,420/month.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: 'Title 89 Ill. Adm. Code 240 & 320 ILCS 70/4.02',
      statutoryReference: '320 ILCS 70/4.02',
      suggestedActions: [
        { label: 'Enroll as Paid Family Caregiver', actionType: 'navigate', target: 'caregiver' }
      ]
    };
  }

  // 12. Home-Delivered Meals & Nutrition Programs
  if (queryLower.includes('meal') || queryLower.includes('food') || queryLower.includes('nutrition') || queryLower.includes('hot meal') || queryLower.includes('groceries')) {
    const text = plainLanguageMode
      ? `Yes! Illinois provides hot, nutritious home-delivered meals for seniors aged 60 and older through the Community Care Program and local senior nutrition centers. In rural counties like Pope County, you can get daily warm meals or weekly frozen meal packs delivered straight to your door at no cost.`
      : `Under Title III-C of the Older Americans Act and 320 ILCS 70 Senior Nutrition Services, eligible older adults access hot, dietitian-approved home-delivered meals (HDM) and congregate community dining. Service frequency ranges from 5 to 7 meals weekly with specialized diabetic and renal dietary accommodations.`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70 & Older Americans Act Title III-C',
      statutoryReference: '320 ILCS 70',
      suggestedActions: [
        { label: 'View Senior Nutrition Services', actionType: 'navigate', target: 'senior' },
        { label: 'Explore Community Hub', actionType: 'navigate', target: 'community' }
      ]
    };
  }

  // 13. Statutory Authority / Public Act 103-588 / Act 4509
  if (queryLower.includes('act 4509') || queryLower.includes('103-588') || queryLower.includes('320 ilcs') || queryLower.includes('statute') || queryLower.includes('legislation') || queryLower.includes('mandate')) {
    const text = plainLanguageMode
      ? `Illinois Act 4509 (Public Act 103-588) is the state law creating COMPASS and unifying eldercare benefits. It created the 24/7 Caregiver Portal, authorized $1,500 emergency respite vouchers, raised the Medicaid savings limit to $17,500, and connects the Department on Aging directly with Medicaid and Veterans' Affairs.`
      : `Enacted under Public Act 103-588 and codified across 320 ILCS 70, the Illinois Act on Aging Modernization mandates a unified statutory operating system for long-term care and caregiver support. Key provisions include: 320 ILCS 70/25-20 (Caregiver Portal & $1,500 Respite Grants), 320 ILCS 70/25-15 ($17,500 Liquid Asset Modernization), 320 ILCS 70/25-25 (Expedited 24-hr Hospital DON-R Triage), and P.A. 103-0621 (Veteran Accessibility Ramp Permit Fee Waivers).`;

    return {
      id: 'msg_' + Date.now(),
      sender: 'assistant',
      text,
      timestamp,
      statutoryRef: '320 ILCS 70 / Public Act 103-588',
      statutoryReference: '320 ILCS 70',
      suggestedActions: [
        { label: 'View State Agency Command', actionType: 'navigate', target: 'dashboard' },
        { label: 'Open Caregiver Portal', actionType: 'navigate', target: 'caregiver' }
      ]
    };
  }

  // Default Fallback
  const defaultText = plainLanguageMode
    ? `Hello! As your Illinois COMPASS Navigator, I can help you with $1,500 emergency respite vouchers, in-home chore aides, the new $17,500 savings limit, or veteran ramp permit fee waivers. What questions can I answer for you?`
    : `Welcome to the State of Illinois COMPASS Statutory Navigator. Grounded in 320 ILCS 70 (Act 4509), I provide cross-agency intelligence across the Department on Aging, Healthcare and Family Services (HFS), and Veterans' Affairs (IDVA). How may I assist you today?`;

  return {
    id: 'msg_' + Date.now(),
    sender: 'assistant',
    text: defaultText,
    timestamp,
    statutoryRef: '320 ILCS 70 / Act 4509 Framework',
    statutoryReference: '320 ILCS 70'
  };
}

class AgentService {
  private persona: Persona | null = null;
  private isPlainLanguage: boolean = false;
  private history: ChatMessage[] = [];

  constructor() {
    this.resetHistory();
  }

  public setPersona(persona: Persona) {
    this.persona = persona;
    this.resetHistory();
  }

  public setPlainLanguage(plain: boolean) {
    this.isPlainLanguage = plain;
  }

  public getHistory(): ChatMessage[] {
    return this.history;
  }

  public resetHistory() {
    const welcome = `Hello! I'm COMPASS, your Illinois Aging and Caregiver Assistant. I can assist you with state aging programs, caregiver respite grants, in-home care services, and benefit requirements. How can I help you today?`;

    this.history = [
      {
        id: 'msg_welcome',
        sender: 'assistant',
        text: welcome,
        timestamp: new Date(),
        statutoryRef: '320 ILCS 70 / Act 4509'
      }
    ];
  }

  public async sendMessage(userText: string): Promise<ChatMessage> {
    const userMessage: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };
    this.history.push(userMessage);

    // Simulate AI synthesis latency
    await new Promise((res) => setTimeout(res, 600));

    const assistantResponse = generateAgentResponse(
      userText,
      this.persona || {
        id: 'elena',
        name: 'Elena Morales',
        roleTitle: 'Caregiver',
        category: 'Family Caregiver',
        location: 'Cook County',
        bio: '',
        keyNeeds: [],
        recommendedPrograms: [],
        activeAlertCount: 0,
        avatarUrl: '',
        quote: '',
        badgeColor: ''
      },
      this.isPlainLanguage
    );

    this.history.push(assistantResponse);
    return assistantResponse;
  }
}

export const agentService = new AgentService();
