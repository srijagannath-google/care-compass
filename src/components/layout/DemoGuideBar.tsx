import React, { useState } from 'react';
import { 
  Sparkles, 
  Presentation, 
  Building2, 
  HeartHandshake, 
  Users, 
  Award, 
  FileText, 
  Info,
  CheckCircle2,
  X,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import { Persona } from '../../types';

export interface DemoPreset {
  id: string;
  name: string;
  roleBadge: string;
  icon: React.ReactNode;
  personaId: string;
  targetTab: string;
  customerHeadline: string;
  talkTrack: string;
  statutoryBasis: string;
  keyClickableActions: string[];
}

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'agency_staff',
    name: 'State Agency Staff',
    roleBadge: 'Leadership & CCU Staff',
    icon: <Building2 className="w-4 h-4 text-purple-400" />,
    personaId: 'ticarol',
    targetTab: 'dashboard',
    customerHeadline: 'State Agency Executive Dashboard & Regional Deserts',
    talkTrack: 'Showcase how COMPASS solves the State of Illinois’ core operational challenge: real-time visibility into rural & urban care provider shortages, caseworker caseload strain (80:1 vs 60:1 target), and 1-click inter-agency emergency dispatches under 320 ILCS 70.',
    statutoryBasis: '320 ILCS 70 / Act 4509 • Mandated Inter-Agency Coordination',
    keyClickableActions: [
      'Inspect the Southern Illinois Provider Shortage telemetry card',
      'Click "Deploy Mobile CCU Outreach Van" to simulate an instant inter-agency dispatch',
      'Switch view to Caseworker Queue to see Sarah Jenkins’ high-risk clients'
    ]
  },
  {
    id: 'family_caregiver',
    name: 'Family Caregiver',
    roleBadge: 'Elena & Mother Maria',
    icon: <HeartHandshake className="w-4 h-4 text-emerald-400" />,
    personaId: 'elena',
    targetTab: 'caregiver',
    customerHeadline: 'Caregiver Command Center: Patient Profile + Split Services',
    talkTrack: 'Address the primary customer request: Elena sees immediate clinical details for her 81-year-old mother Maria (DON-R 31, Medicaid asset eligible). The screen cleanly splits "Services for the Patient" (in-home aides, meals, fall pendant) from "Direct Relief for the Caregiver" ($1,500 Respite voucher, burnout screener).',
    statutoryBasis: 'Public Act 103-588 • Family Caregiver Act & Respite Grant',
    keyClickableActions: [
      'Review Maria Vasquez\'s clinical profile & Medicaid asset compliance (<$17,500)',
      'Click "Issue $1,500 Emergency Respite Voucher" to generate an official state certificate with confetti',
      'Rate the Zarit Burnout Screener to trigger an automated CCU outreach intervention'
    ]
  },
  {
    id: 'kinship_grandparent',
    name: 'Kinship Grandparent',
    roleBadge: 'Brenda (Grandchildren)',
    icon: <Users className="w-4 h-4 text-blue-400" />,
    personaId: 'brenda',
    targetTab: 'caregiver',
    customerHeadline: 'Kinship Navigator: Grandparents Raising Grandchildren',
    talkTrack: 'Demonstrate how COMPASS supports 67-year-old Brenda raising two grandchildren in Chicago. Under Public Act 102-0498, she bypasses probate court with an administrative CPS school enrollment affidavit and claims Child-Only TANF cash grants without penalizing her retirement pension.',
    statutoryBasis: 'Public Act 102-0498 • Illinois Kinship Navigator Law',
    keyClickableActions: [
      'Notice the grandchildren\'s profile (Jamal & Maya) with pediatric Medicaid coverage',
      'Explore the CPS School Enrollment Affidavit fast-track',
      'Review Child-Only TANF Cash grants ($455/mo per child)'
    ]
  },
  {
    id: 'senior_independence',
    name: 'Senior Independence',
    roleBadge: 'Arthur (In-Home CCP)',
    icon: <Users className="w-4 h-4 text-blue-400" />,
    personaId: 'arthur',
    targetTab: 'senior',
    customerHeadline: 'Illinois Senior In-Home Care & DON-R Estimator',
    talkTrack: 'Arthur Henderson (76, Pope County) wants to remain independent in his home. COMPASS calculates his DON-R functional score (30/29 threshold) and verifies Illinois $17,500 liquid asset test to keep him safely in his community.',
    statutoryBasis: '320 ILCS 70/4.02 • Community Care Program (CCP)',
    keyClickableActions: [
      'Adjust DON-R activity sliders to see live point calculation (threshold ≥ 29)',
      'Verify $17,500 non-exempt liquid asset ceiling test',
      'Click "Auto-Score from Clinical Assessment" to auto-score Arthur\'s assessment'
    ]
  },
  {
    id: 'veteran_dual',
    name: 'Veteran Dual-Benefit',
    roleBadge: 'Marcus (Combat Vet Dad)',
    icon: <Award className="w-4 h-4 text-amber-400" />,
    personaId: 'marcus',
    targetTab: 'senior',
    customerHeadline: 'Dual-Benefit Harmonization (VA Aid + State CCP)',
    talkTrack: 'Illustrate how COMPASS bridges the federal VA and State of Illinois divide. Marcus stacks VA Aid & Attendance ($2,229/mo) with State CCP in-home homemakers, and leverages Public Act 103-0621 to waive city building permit fees for his father\'s wheelchair ramp.',
    statutoryBasis: 'Public Act 103-0621 • Veteran Home Modification Permit Fee Exemption',
    keyClickableActions: [
      'Inspect the VA Aid & Attendance + State CCP crosswalk matrix',
      'Generate a P.A. 103-0621 Municipal Wheelchair Ramp Fee Exemption Certificate',
      'Click "Auto-Verify DD-214 Military Discharge" to run instant discharge verification'
    ]
  },
  {
    id: 'hospital_discharge',
    name: 'Hospital Rapid Discharge',
    roleBadge: 'Care Transitions',
    icon: <Sparkles className="w-4 h-4 text-purple-400" />,
    personaId: 'david',
    targetTab: 'dashboard',
    customerHeadline: 'Hospital Discharge Care Transitions & 24-Hr Placement',
    talkTrack: 'Demonstrate rapid hospital discharge to prevent 30-day readmissions. David Kowalski (LCSW) coordinates with local Care Coordination Units to authorize in-home Community Care Program services within 24 hours of discharge.',
    statutoryBasis: '320 ILCS 70/4.02 • Determination of Need (DON-R) Standard',
    keyClickableActions: [
      'Inspect pending hospital discharge cases in the caseworker queue',
      'Verify extracted clinical deficits and calculated DON-R score',
      'Authorize expedited 24-hour in-home aide placement to avoid readmission'
    ]
  },
  {
    id: 'community_moderation',
    name: 'Community & Lending',
    roleBadge: 'Peer Circles & Equipment',
    icon: <MessageSquare className="w-4 h-4 text-emerald-400" />,
    personaId: 'elena',
    targetTab: 'community',
    customerHeadline: 'State-Moderated Community Hub, Forum & Lending Exchange',
    talkTrack: 'Peer caregivers connect across moderated discussion boards, specialized support groups, and a durable medical equipment exchange. Crucially, IDoA caseworkers actively moderate the system under 320 ILCS 70—redacting PII, vetting clinical advice, and verifying equipment before public listing.',
    statutoryBasis: '320 ILCS 70/25-25 • State Caregiver Support & Community Oversight',
    keyClickableActions: [
      'Filter discussions by Alzheimer\'s wandering, kinship guardianship, or veteran benefits',
      'RSVP to Cook County Dementia Caregiver Support Circle (with live confirmation & confetti)',
      'Reserve or donate verified durable medical equipment (ramps, rollators)',
      'Switch between Caregiver View and DoA Moderator View to approve/redact pending posts'
    ]
  }
];

interface DemoGuideBarProps {
  isOpen: boolean;
  onClose: () => void;
  activePersona: Persona;
  activeTab: string;
  onSelectPreset: (preset: DemoPreset) => void;
  onNavigateTab?: (tabId: string) => void;
  onOpenDocAi?: (sampleId?: string) => void;
  onOpenStatutes?: () => void;
}

export const DemoGuideBar: React.FC<DemoGuideBarProps> = ({
  isOpen,
  onClose,
  activePersona,
  activeTab,
  onSelectPreset,
  onOpenDocAi,
  onOpenStatutes
}) => {
  if (!isOpen) return null;

  // Find matching preset based on active persona or tab
  const currentPreset = DEMO_PRESETS.find(p => p.personaId === activePersona.id) || 
                        DEMO_PRESETS.find(p => p.targetTab === activeTab) || 
                        DEMO_PRESETS[0];

  return (
    <div className="bg-slate-950 text-white border-b-2 border-amber-500 shadow-2xl relative z-40 animate-in slide-in-from-top-4 duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Label & Indicator */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-black tracking-wide uppercase shadow-xs">
              <Presentation className="w-3.5 h-3.5" />
              <span>Customer Demo Mode</span>
            </span>
            <span className="text-xs text-slate-300 hidden md:inline">
              1-Click Presentation Presets:
            </span>
          </div>

          {/* 1-Click Preset Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-thin">
            {DEMO_PRESETS.map((preset) => {
              const isSelected = preset.personaId === activePersona.id || (preset.id === 'agency_staff' && (activePersona.id === 'ticarol' || activePersona.id === 'sarah'));
              return (
                <button
                  key={preset.id}
                  onClick={() => onSelectPreset(preset)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300 scale-102'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200 border border-white/15'
                  }`}
                >
                  <span>{preset.icon}</span>
                  <span>{preset.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                    isSelected ? 'bg-slate-950/20 text-slate-950 font-black' : 'bg-white/10 text-slate-300'
                  }`}>
                    {preset.roleBadge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Close Guide Button */}
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-300 transition shrink-0"
            title="Dismiss demo guide panel"
          >
            <X className="w-4 h-4" />
            <span>Hide Panel</span>
          </button>

        </div>

        {/* Presenter Talk Track & Action Guide */}
        <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-3 text-xs">
          
          {/* Headline & Value Proposition */}
          <div className="lg:col-span-8 space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-amber-300 uppercase tracking-wider text-[11px] flex items-center gap-1">
                <Info className="w-3.5 h-3.5" /> Presenter Track: {currentPreset.customerHeadline}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                {currentPreset.statutoryBasis}
              </span>
            </div>
            <p className="text-slate-200 leading-relaxed text-xs">
              <strong className="text-amber-300">🎙️ What to say to the customer: </strong>
              {currentPreset.talkTrack}
            </p>
          </div>

          {/* Suggested Click Actions for Presenter */}
          <div className="lg:col-span-4 bg-slate-900/90 rounded-xl p-2.5 border border-slate-800">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
              Suggested Demo Actions:
            </span>
            <ul className="space-y-1 text-[11px] text-slate-300">
              {currentPreset.keyClickableActions.map((action, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
};
