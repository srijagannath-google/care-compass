import React, { useState, useEffect, useMemo } from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  DollarSign, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail,
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  ArrowRight, 
  Smile, 
  Clock, 
  ShieldCheck,
  Building2,
  Users,
  User,
  Activity,
  FileCheck,
  BadgeCheck,
  HelpCircle,
  ExternalLink,
  PhoneForwarded,
  Layers,
  Heart,
  MessageSquare,
  X,
  SlidersHorizontal,
  Star,
  RefreshCw,
  Bus,
  Coffee,
  Brain,
  ChevronRight,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Persona, PatientProfile } from '../../types';
import { ILLINOIS_PROVIDERS } from '../../data/providersData';
import { PERSONAS } from '../../data/personasData';

interface CaregiverHubViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  onOpenDocAi?: (sampleId?: string) => void;
  onSelectPersona?: (persona: Persona) => void;
}

export const CaregiverHubView: React.FC<CaregiverHubViewProps> = ({
  activePersona,
  onNavigateTab,
  onOpenDocAi,
  onSelectPersona
}) => {
  // Extract patient profile (fallback to Elena's mother Maria if not defined)
  const patient: PatientProfile = activePersona.patientProfile || {
    name: 'Maria Vasquez',
    relationship: 'Mother (Age 81)',
    age: 81,
    gender: 'Female',
    primaryCondition: 'Moderate Alzheimer’s Disease (GDS Stage 4)',
    secondaryConditions: ['Hypertension', 'Severe Osteoarthritis', 'Fall Risk: High'],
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
        description: 'Assistance with bathing, dressing, meal preparation, and light housekeeping so Maria can remain safely at home.'
      },
      {
        id: 'svc-2',
        name: 'Adult Day Memory Care Service',
        provider: 'Casa Central Adult Wellness Center (Chicago)',
        category: 'Cognitive & Social Engagement',
        status: 'Pending',
        frequency: '2 Days / Week (Tue, Thu 9am-3pm)',
        statutoryRef: 'Public Act 103-588 • Specialized Alzheimer’s Day Care',
        description: 'Bilingual memory stimulation, structured physical exercises, and nutritious hot lunches.'
      },
      {
        id: 'svc-3',
        name: 'Illinois Care Connections Pendant',
        provider: 'Medical Alert Systems Illinois',
        category: 'Emergency Fall Response',
        status: 'Active',
        frequency: '24/7 Wearable Cellular Fall Pendant',
        statutoryRef: 'IDoA Assistive Technology Initiative',
        description: 'Direct auto-fall response connected to Cook County EMS and caregiver phone.'
      },
      {
        id: 'svc-4',
        name: 'Home-Delivered Congregate Meals',
        provider: 'Cook County Meals on Wheels',
        category: 'Nutritional Support',
        status: 'Active',
        frequency: '5 Chilled Meals Delivered Weekly',
        statutoryRef: 'Older Americans Act Title III-C',
        description: 'Diabetic-friendly, low-sodium meals packaged for easy reheating.'
      }
    ],
    caregiverServices: [
      {
        id: 'cg-1',
        name: 'Illinois $1,500 Emergency Respite Voucher',
        category: 'Direct Financial Relief',
        status: 'Available',
        valueOrGrant: '$1,500 One-Time Grant',
        description: 'Temporary in-home care or overnight facility respite so the caregiver can rest, work, or attend medical visits.',
        actionLabel: 'Claim $1,500 Voucher',
        statutoryRef: 'P.A. 103-588 Section 25-20'
      },
      {
        id: 'cg-2',
        name: 'Paid Family Caregiver Allowance',
        category: 'Caregiver Compensation',
        status: 'Eligible',
        valueOrGrant: 'Up to $1,420 / Month',
        description: 'Enroll as an authorized Illinois CCP chore aide to be paid for providing care at home.',
        actionLabel: 'Enroll as Paid Caregiver',
        statutoryRef: '320 ILCS 70/4.02(c)'
      },
      {
        id: 'cg-3',
        name: 'Caregiver Burnout & Strain Screener',
        category: 'Mental Health & Wellness',
        status: 'Active',
        valueOrGrant: 'Free Zarit Burden Consultation',
        description: 'Monitors emotional strain; triggers automated CCU caseworker relief hours when strain is high.',
        actionLabel: 'Take Screener',
        statutoryRef: 'Illinois Family Caregiver Act'
      },
      {
        id: 'cg-4',
        name: 'Bilingual Caregiver Peer Support Circle',
        category: 'Support Group',
        status: 'Available',
        valueOrGrant: 'Free Bi-Weekly Sessions',
        description: 'Every other Wednesday at 7:00 PM via video conference with fellow family caregivers.',
        actionLabel: 'Join Circle',
        statutoryRef: 'Act 4509 Family Counseling'
      }
    ]
  };

  // State for active view tab within Caregiver Hub
  const [activeCaregiverSubTab, setActiveCaregiverSubTab] = useState<'overview' | 'patient_services' | 'caregiver_relief' | 'directory'>('overview');

  // Screener Modal State (solves "nothing happens when I click take screener")
  const [isScreenerModalOpen, setIsScreenerModalOpen] = useState(false);
  const [screenerCompleted, setScreenerCompleted] = useState(false);

  // Voucher Claim State
  const [voucherClaimed, setVoucherClaimed] = useState(false);
  const [voucherCode, setVoucherCode] = useState('');
  const [caregiverName, setCaregiverName] = useState(activePersona.name);
  const [recipientName, setRecipientName] = useState(patient.name);
  const [selectedCareType, setSelectedCareType] = useState('Adult Day Care Center');

  // Provider Search & Multi-Criteria Filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState('all');
  const [selectedCountyFilter, setSelectedCountyFilter] = useState('all');
  const [openSlotsOnly, setOpenSlotsOnly] = useState(false);
  const [medicaidOnly, setMedicaidOnly] = useState(false);
  const [memoryCareOnly, setMemoryCareOnly] = useState(false);
  const [transportationOnly, setTransportationOnly] = useState(false);
  const [hotMealsOnly, setHotMealsOnly] = useState(false);
  const [bilingualOnly, setBilingualOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'slots' | 'waitlist' | 'rating' | 'name'>('slots');

  // Provider Booking Modal State
  const [selectedProviderForBooking, setSelectedProviderForBooking] = useState<any | null>(null);
  const [bookingSuccessMessage, setBookingSuccessMessage] = useState<string | null>(null);

  // Burnout Assessment State
  const [burnoutAnswers, setBurnoutAnswers] = useState({
    sleep: 2,
    overwhelmed: 3,
    work: 2,
    fatigue: 3
  });

  // Cross-component Event Listeners for Chatbot and Action Triggers
  useEffect(() => {
    const handleSubTabNav = (e: any) => {
      const targetSubTab = e.detail?.subTab;
      if (targetSubTab && ['overview', 'patient_services', 'caregiver_relief', 'directory'].includes(targetSubTab)) {
        setActiveCaregiverSubTab(targetSubTab);
        const navEl = document.getElementById('caregiver-subtab-bar');
        if (navEl) {
          navEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    const handleOpenScreener = () => {
      setIsScreenerModalOpen(true);
    };

    window.addEventListener('compass-navigate-subtab', handleSubTabNav);
    window.addEventListener('compass-open-screener', handleOpenScreener);

    return () => {
      window.removeEventListener('compass-navigate-subtab', handleSubTabNav);
      window.removeEventListener('compass-open-screener', handleOpenScreener);
    };
  }, []);

  const handleClaimVoucher = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `IL-RSP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setVoucherCode(code);
    setVoucherClaimed(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleScreenerSubmit = () => {
    setScreenerCompleted(true);
    confetti({
      particleCount: 100,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  // Extract unique counties and types dynamically for dropdown filters
  const availableCounties = useMemo(() => {
    const counties = Array.from(new Set(ILLINOIS_PROVIDERS.map(p => p.county).filter(Boolean)));
    return counties.sort();
  }, []);

  const availableTypes = useMemo(() => {
    const types = Array.from(new Set(ILLINOIS_PROVIDERS.map(p => p.type).filter(Boolean)));
    return types.sort();
  }, []);

  // Multi-Criteria Filtering Engine
  const filteredProviders = useMemo(() => {
    return ILLINOIS_PROVIDERS.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.county.toLowerCase().includes(q) ||
        (p.address && p.address.toLowerCase().includes(q)) ||
        (p.services && p.services.some(s => s.toLowerCase().includes(q)));

      const matchesType = selectedTypeFilter === 'all' || p.type === selectedTypeFilter;
      const matchesCounty = selectedCountyFilter === 'all' || p.county === selectedCountyFilter;
      const matchesOpenSlots = !openSlotsOnly || (p.openSlots !== undefined && p.openSlots > 0);
      const matchesMedicaid = !medicaidOnly || (p.acceptsMedicaidCCP === true || p.medicaidAccepted === true);
      const matchesMemoryCare = !memoryCareOnly || (p.dementiaCertified === true || p.services?.some(s => s.toLowerCase().includes('memory')));
      const matchesTransport = !transportationOnly || (p.services?.some(s => s.toLowerCase().includes('transport')));
      const matchesHotMeals = !hotMealsOnly || (p.services?.some(s => s.toLowerCase().includes('meal')));
      const matchesBilingual = !bilingualOnly || (p.languages && p.languages.some(l => l.toLowerCase() !== 'english'));

      return matchesSearch && matchesType && matchesCounty && matchesOpenSlots && 
             matchesMedicaid && matchesMemoryCare && matchesTransport && matchesHotMeals && matchesBilingual;
    }).sort((a, b) => {
      if (sortBy === 'slots') return (b.openSlots || 0) - (a.openSlots || 0);
      if (sortBy === 'waitlist') return (a.waitlistDays ?? 999) - (b.waitlistDays ?? 999);
      if (sortBy === 'rating') return (b.facilityRating || 0) - (a.facilityRating || 0);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [
    searchQuery, selectedTypeFilter, selectedCountyFilter, openSlotsOnly,
    medicaidOnly, memoryCareOnly, transportationOnly, hotMealsOnly, bilingualOnly, sortBy
  ]);

  const activeFiltersCount = (selectedTypeFilter !== 'all' ? 1 : 0) +
    (selectedCountyFilter !== 'all' ? 1 : 0) +
    (openSlotsOnly ? 1 : 0) +
    (medicaidOnly ? 1 : 0) +
    (memoryCareOnly ? 1 : 0) +
    (transportationOnly ? 1 : 0) +
    (hotMealsOnly ? 1 : 0) +
    (bilingualOnly ? 1 : 0) +
    (searchQuery ? 1 : 0);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedTypeFilter('all');
    setSelectedCountyFilter('all');
    setOpenSlotsOnly(false);
    setMedicaidOnly(false);
    setMemoryCareOnly(false);
    setTransportationOnly(false);
    setHotMealsOnly(false);
    setBilingualOnly(false);
    setSortBy('slots');
  };

  const burnoutScore = burnoutAnswers.sleep + burnoutAnswers.overwhelmed + burnoutAnswers.work + burnoutAnswers.fatigue;

  const elenaPersona = PERSONAS.find(p => p.id === 'elena');
  const brendaPersona = PERSONAS.find(p => p.id === 'brenda');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">

      {/* Perspective Switcher for Demo Ease */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 pl-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Caregiver Perspective:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => elenaPersona && onSelectPersona?.(elenaPersona)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activePersona.id === 'elena'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>🌸 Elena Morales</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activePersona.id === 'elena' ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'}`}>
              Caring for Mother (Alzheimer's)
            </span>
          </button>

          <button
            onClick={() => brendaPersona && onSelectPersona?.(brendaPersona)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              activePersona.id === 'brenda'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>🌻 Brenda Washington</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activePersona.id === 'brenda' ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-600'}`}>
              Kinship Caregiver (Grandchildren)
            </span>
          </button>
        </div>
      </div>
      
      {/* 1. Header Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-[#0F385A] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-400/30">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>320 ILCS 70/25-20 • Public Act 103-588 Illinois Caregiver Portal</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Caregiver Command Center
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
            Welcome back, <strong>{activePersona.name}</strong>. Here is your unified command center for managing care for your loved one <strong>{patient.name}</strong> while accessing state-funded respite grants and personal support for yourself.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <User className="w-4 h-4 text-emerald-300" />
              <span>Care Recipient: <strong>{patient.name}</strong> ({patient.relationship})</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <Activity className="w-4 h-4 text-amber-300" />
              <span>DON-R Score: <strong>{patient.donScore} / {patient.donThreshold} min</strong></span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-cyan-300" />
              <span>Medicaid Asset Test: <strong>Compliant (&lt;$17,500)</strong></span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. THE PATIENT / CARE RECIPIENT PROFILE CARD (User requirement: Details about patient) */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500/30 shadow-lg shadow-emerald-950/5 relative">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center font-black text-2xl shadow-md">
              {patient.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Care Recipient Profile
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {patient.relationship}
                </span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 mt-1">
                {patient.name}
              </h2>
              <p className="text-xs text-slate-500">
                Primary Diagnosis: <strong className="text-slate-800">{patient.primaryCondition}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onOpenDocAi?.('sample-1')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition shadow-xs"
              title="Scan and verify clinical records and care plan"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Scan Clinical Records</span>
            </button>
            <a
              href={`tel:${patient.caseworker.phone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F385A]" />
              <span>Call Caseworker ({patient.caseworker.name.split(',')[0]})</span>
            </a>
            <button
              onClick={() => alert(`Care Plan Review Requested for ${patient.name}. Caseworker ${patient.caseworker.name} has been notified to schedule a 30-day review.`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold transition shadow-xs"
            >
              <FileCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Request Care Plan Review</span>
            </button>
          </div>
        </div>

        {/* Clinical & Statutory Eligibility Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          
          {/* DON-R Functional Need Score */}
          <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200/80">
            <div className="flex items-center justify-between text-xs text-blue-800 font-bold mb-1">
              <span>DON-R Functional Score</span>
              <span className="font-mono text-[11px]">320 ILCS 70/4.02</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#0F385A]">{patient.donScore}</span>
              <span className="text-xs text-slate-500 font-medium">/ 100 ({patient.donThreshold} required)</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Pre-Qualified for Community Care Program (CCP)</span>
            </div>
          </div>

          {/* Medicaid Asset Ceiling Test */}
          <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/80">
            <div className="flex items-center justify-between text-xs text-emerald-800 font-bold mb-1">
              <span>Medicaid Asset Limit Test</span>
              <span className="font-mono text-[11px]">Illinois HFS</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-950">${patient.countableAssets.toLocaleString()}</span>
              <span className="text-xs text-slate-500 font-medium">/ ${patient.assetLimit.toLocaleString()} limit</span>
            </div>
            <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Asset Compliant • Primary Home Exempt</span>
            </div>
          </div>

          {/* Monthly Income & Cost Share */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-700 font-bold mb-1">
              <span>Monthly Countable Income</span>
              <span className="text-[11px] text-slate-500">Social Security / Pension</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900">${patient.monthlyIncome.toLocaleString()}</span>
              <span className="text-xs text-slate-500 font-medium">/ month</span>
            </div>
            <div className="mt-2 text-[11px] text-slate-600">
              State Co-Pay: <strong className="text-emerald-700">$0.00 (100% Subsidized)</strong>
            </div>
          </div>

          {/* Assigned CCU Caseworker */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between text-xs text-slate-700 font-bold mb-1">
              <span>Care Coordination Unit (CCU)</span>
              <span className="text-[11px] text-slate-500">Area Agency on Aging</span>
            </div>
            <div className="text-sm font-bold text-slate-900 mt-0.5 truncate">
              {patient.caseworker.name}
            </div>
            <div className="text-xs text-slate-600 truncate mt-0.5">
              {patient.caseworker.agency}
            </div>
            <div className="mt-2 text-[11px] text-[#0F385A] font-semibold flex items-center gap-1">
              <Mail className="w-3 h-3 text-[#0F385A]" />
              <span className="truncate">{patient.caseworker.email}</span>
            </div>
          </div>

        </div>

        {/* Care Plan Clinical Summary */}
        <div className="mt-4 p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-xs flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-950 font-bold">Active Illinois Care Plan Summary: </strong>
            <span className="text-slate-700 leading-relaxed">{patient.carePlanSummary}</span>
          </div>
        </div>
      </section>

      {/* 3. SUB-NAVIGATION: Clean filter between Split Services & Provider Directory */}
      <div id="caregiver-subtab-bar" className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveCaregiverSubTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
            activeCaregiverSubTab === 'overview'
              ? 'bg-[#0F385A] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Split Overview (Patient Services vs Caregiver Relief)</span>
        </button>

        <button
          onClick={() => setActiveCaregiverSubTab('patient_services')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
            activeCaregiverSubTab === 'patient_services'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Services for {patient.name} ({patient.patientServices.length})</span>
        </button>

        <button
          onClick={() => setActiveCaregiverSubTab('caregiver_relief')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
            activeCaregiverSubTab === 'caregiver_relief'
              ? 'bg-emerald-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Relief for You, Caregiver ({patient.caregiverServices.length})</span>
        </button>

        <button
          onClick={() => setActiveCaregiverSubTab('directory')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
            activeCaregiverSubTab === 'directory'
              ? 'bg-purple-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Respite Provider Directory ({ILLINOIS_PROVIDERS.length})</span>
        </button>
      </div>

      {/* 4. THE SPLIT SECTION: SERVICES FOR PATIENT vs WHAT IS AVAILABLE FOR CAREGIVER */}
      {(activeCaregiverSubTab === 'overview' || activeCaregiverSubTab === 'patient_services' || activeCaregiverSubTab === 'caregiver_relief') && (
        <div className={`grid grid-cols-1 ${activeCaregiverSubTab === 'overview' ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-8`}>
          
          {/* COLUMN A: SERVICES & RESOURCES FOR THE PATIENT (e.g. Maria) */}
          {(activeCaregiverSubTab === 'overview' || activeCaregiverSubTab === 'patient_services') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-blue-600">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                    <User className="w-4 h-4 text-blue-800" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      Services for the Patient ({patient.name})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Illinois Community Care Program (CCP) & In-Home Long-Term Support
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-[#0F385A]">
                  {patient.patientServices.length} Active Entitlements
                </span>
              </div>

              {/* Service Cards for the Patient */}
              <div className="space-y-3.5">
                {patient.patientServices.map((svc) => (
                  <div
                    key={svc.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                            {svc.category}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {svc.statutoryRef.split('•')[0]}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 leading-snug">
                          {svc.name}
                        </h4>
                      </div>

                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                        svc.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}>
                        {svc.status === 'Active' ? '✓ In Service' : '⏳ Pending CCU'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                      <div>
                        <strong>Provider: </strong>{svc.provider}
                      </div>
                      <div className="text-blue-900 font-bold bg-blue-50 px-2 py-0.5 rounded-lg">
                        {svc.frequency}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Unmet Needs Callout for Patient */}
              {patient.unmetNeeds && patient.unmetNeeds.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 block mb-1">
                    Pending Unmet Needs for {patient.name}:
                  </span>
                  <ul className="space-y-1 text-slate-700">
                    {patient.unmetNeeds.map((need, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                        <span>{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* COLUMN B: WHAT IS AVAILABLE FOR THE CAREGIVER (e.g. Elena) */}
          {(activeCaregiverSubTab === 'overview' || activeCaregiverSubTab === 'caregiver_relief') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-600">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                    <Heart className="w-4 h-4 text-emerald-800" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      Services & Relief for You, The Caregiver ({activePersona.name})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Emergency Respite Grants, Burnout Screenings & Paid Caregiver Subsidies
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  {patient.caregiverServices.length} Entitlements
                </span>
              </div>

              {/* Service Cards for the Caregiver */}
              <div className="space-y-3.5">
                {patient.caregiverServices.map((cgSvc) => (
                  <div
                    key={cgSvc.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                            {cgSvc.category}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full">
                            {cgSvc.valueOrGrant}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 leading-snug">
                          {cgSvc.name}
                        </h4>
                      </div>

                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        {cgSvc.statutoryRef.split('•')[0]}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {cgSvc.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">
                        Status: <strong className="text-emerald-700">{cgSvc.status}</strong>
                      </span>
                      <button
                        onClick={() => {
                          if (cgSvc.id === 'cg-1') {
                            if (activeCaregiverSubTab !== 'overview' && activeCaregiverSubTab !== 'caregiver_relief') {
                              setActiveCaregiverSubTab('caregiver_relief');
                            }
                            setTimeout(() => {
                              const el = document.getElementById('voucher-claim-section');
                              el?.scrollIntoView({ behavior: 'smooth' });
                            }, 50);
                          } else if (cgSvc.id === 'cg-3') {
                            setIsScreenerModalOpen(true);
                          } else {
                            alert(`Initiating ${cgSvc.name}. COMPASS has logged your interest and forwarded your details to the Illinois Department on Aging Caregiver Support Desk.`);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs flex items-center gap-1 cursor-pointer"
                      >
                        <span>{cgSvc.actionLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Callout to Community Hub & Peer Support */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-[#0F385A] to-slate-900 text-white border border-emerald-500/30 shadow-md">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      <MessageSquare className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Connect with Other Caregivers in Illinois
                      </h4>
                      <p className="text-[11px] text-slate-300">
                        DoA-Moderated Community Forum, Peer Circles & Lending Exchange
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0">
                    320 ILCS 70
                  </span>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed mb-4">
                  Join local support circles (e.g. Cook County Dementia Support, Kinship Caregivers), ask questions on the state-moderated message board, and borrow free durable medical equipment (wheelchairs, ramps).
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-[11px] text-slate-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Active DoA Caseworker Moderation & PII Protection</span>
                  </div>
                  <button
                    onClick={() => onNavigateTab('community')}
                    className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Open Community Hub & Forum</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* DIRECTORY SPOTLIGHT BANNER ON OVERVIEW (Highlights searchable directory without dumping 18+ cards onto overview) */}
      {activeCaregiverSubTab === 'overview' && (
        <div className="bg-gradient-to-r from-slate-900 via-[#0F385A] to-emerald-950 rounded-3xl p-6 sm:p-8 text-white border border-emerald-500/30 shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-bold mb-3 border border-emerald-400/30">
                <Building2 className="w-3.5 h-3.5" />
                <span>320 ILCS 70/25-20 • Illinois Licensed Respite & Adult Day Network</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2">
                Need Respite or Adult Day Care for {patient.name}?
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-4">
                Explore our dedicated, multi-criteria searchable registry of <strong>{ILLINOIS_PROVIDERS.length} licensed facilities statewide</strong>. Search by Cook/DuPage county, immediate openings ({ILLINOIS_PROVIDERS.filter(p => (p.openSlots ?? 0) > 0).length} facilities with open slots today), Medicaid CCP acceptance, Alzheimer's memory care, and wheelchair transport.
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaregiverSubTab('directory');
                    setSelectedCountyFilter('Cook County');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 transition cursor-pointer"
                >
                  📍 Cook County (Near Elena & Maria)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaregiverSubTab('directory');
                    setOpenSlotsOnly(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300 transition cursor-pointer"
                >
                  🟢 Open Slots Available Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCaregiverSubTab('directory');
                    setMemoryCareOnly(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 text-purple-200 transition cursor-pointer"
                >
                  🧠 Memory Care / Alzheimer's Certified
                </button>
              </div>
            </div>

            <div className="shrink-0 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveCaregiverSubTab('directory');
                  const navEl = document.getElementById('caregiver-subtab-bar');
                  navEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Open Searchable Provider Directory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] text-center text-slate-300">
                {ILLINOIS_PROVIDERS.length} Verified Facilities • Real-Time Capacity
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 5. INTERACTIVE TOOLS: $1,500 VOUCHER CLAIM & BURNOUT SCREENER (Shown on Overview & Caregiver Relief) */}
      {(activeCaregiverSubTab === 'overview' || activeCaregiverSubTab === 'caregiver_relief') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          
          {/* $1,500 Emergency Respite Voucher Interactive Form */}
          <div id="voucher-claim-section" className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-500/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Illinois P.A. 103-588
                </span>
                <span className="text-xs font-bold text-slate-500 font-mono">
                  320 ILCS 70/25-20
                </span>
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-2 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-emerald-600" />
                <span>Claim Your $1,500 Emergency Respite Voucher</span>
              </h3>
              <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                Provides immediate temporary relief for family caregivers. Funds pay for licensed adult day care, in-home personal care aides, or weekend overnight respite at approved Illinois facilities.
              </p>

              {voucherClaimed ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Official Voucher Authorized & Issued!</span>
                  </div>
                  <div className="bg-white p-4 rounded-xl border border-emerald-200 text-center shadow-xs">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">
                      Official State Voucher Authorization
                    </span>
                    <span className="text-2xl font-mono font-black text-[#0F385A] tracking-wider block my-1">
                      {voucherCode}
                    </span>
                    <span className="text-xs text-emerald-700 font-bold">
                      Amount: $1,500.00 • Valid Statewide for 180 Days
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">
                    Authorized to: <strong>{caregiverName}</strong> for the dedicated care of <strong>{recipientName}</strong>. Show this certificate to any licensed Illinois CCU or Adult Day provider for direct billing.
                  </p>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs cursor-pointer"
                    >
                      Download Official Certificate (PDF)
                    </button>
                    <button
                      onClick={() => setVoucherClaimed(false)}
                      className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleClaimVoucher} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Caregiver Name
                    </label>
                    <input
                      type="text"
                      value={caregiverName}
                      onChange={(e) => setCaregiverName(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Care Recipient (Patient)
                    </label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      required
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      Preferred Respite Service Mode
                    </label>
                    <select
                      value={selectedCareType}
                      onChange={(e) => setSelectedCareType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                    >
                      <option>Adult Day Care Center (Daytime Supervision)</option>
                      <option>In-Home Personal Care Aide (Hourly Support)</option>
                      <option>Overnight Facility-Based Respite</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-2xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition hover:scale-101 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Issue $1,500 Emergency Respite Voucher Now</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Funding Pool: State General Revenue Fund</span>
              <span>100% Grant • No Repayment Required</span>
            </div>
          </div>

          {/* Zarit Caregiver Burnout & Strain Screener Card */}
          <div id="burnout-screener-section" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                  Caregiver Mental Health Tool
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Zarit Abbreviated Scale
                </span>
              </div>

              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <Smile className="w-6 h-6 text-amber-600" />
                  <span>Caregiver Burnout & Strain Assessment</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setIsScreenerModalOpen(true)}
                  className="px-3 py-1 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 text-xs font-bold border border-amber-300 transition cursor-pointer shrink-0"
                >
                  Launch Full Tool
                </button>
              </div>

              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Caring for loved ones takes a silent toll. Rate your current strain from 0 (Never) to 3 (Nearly Always) to receive proactive support recommendations:
              </p>

              <div className="space-y-3">
                {[
                  { key: 'sleep', label: '1. Trouble sleeping or waking exhausted due to care duties' },
                  { key: 'overwhelmed', label: '2. Feeling overwhelmed between work, family, and care' },
                  { key: 'work', label: '3. Missing work hours or feeling unable to concentrate' },
                  { key: 'fatigue', label: '4. Physical soreness or constant mental fatigue' }
                ].map((q) => (
                  <div key={q.key} className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div className="text-xs font-bold text-slate-800 mb-1.5">{q.label}</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[
                        { val: 0, text: 'Never' },
                        { val: 1, text: 'Sometimes' },
                        { val: 2, text: 'Often' },
                        { val: 3, text: 'Always' }
                      ].map((opt) => {
                        const isSelected = (burnoutAnswers as any)[q.key] === opt.val;
                        return (
                          <button
                            key={opt.val}
                            type="button"
                            onClick={() => setBurnoutAnswers({ ...burnoutAnswers, [q.key]: opt.val })}
                            className={`py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                              isSelected
                                ? 'bg-[#0F385A] text-white font-bold shadow-xs'
                                : 'bg-white text-slate-700 hover:bg-slate-200'
                            }`}
                          >
                            {opt.text}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Score interpretation */}
              <div className="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
                    Strain Index Score:
                  </span>
                  <span className="text-2xl font-black text-amber-950">
                    {burnoutScore} / 12 Points
                  </span>
                  <span className="text-xs font-semibold text-amber-900 block mt-0.5">
                    {burnoutScore >= 8 ? 'High Caregiver Strain • Immediate Respite Recommended' : 'Moderate Strain • Planning Recommended'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsScreenerModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  {burnoutScore >= 8 ? 'Authorize Relief Now' : 'Review & Submit'}
                </button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Confidential screening grounded in Illinois Family Caregiver Act guidelines.
            </div>
          </div>

        </div>
      )}

      {/* 6. DEDICATED SEARCHABLE PROVIDER DIRECTORY PAGE (Shown on directory sub-tab) */}
      {activeCaregiverSubTab === 'directory' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6 animate-in fade-in duration-200">
          
          {/* Header Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0F385A]">
                  Statewide Licensed Registry
                </span>
                <span className="text-xs font-bold text-slate-500 font-mono">
                  320 ILCS 70/25-20
                </span>
                <span className="text-xs text-slate-500">
                  • {filteredProviders.length} of {ILLINOIS_PROVIDERS.length} providers matching
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mt-1">
                Verified Illinois Respite & Adult Day Provider Directory
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Filter by county, immediate open slots, Medicaid CCP in-network coverage, memory care certification, and accessible van transportation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset All Filters ({activeFiltersCount})</span>
                </button>
              )}
            </div>
          </div>

          {/* Multi-Criteria Filter Controls Toolbar */}
          <div className="bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80 space-y-4">
            
            {/* Row 1: Primary Search and Select Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              
              {/* Keyword Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search name, city, county, services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-8 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* County Filter Dropdown */}
              <div>
                <select
                  value={selectedCountyFilter}
                  onChange={(e) => setSelectedCountyFilter(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                >
                  <option value="all">📍 All Illinois Counties</option>
                  {availableCounties.map((county) => (
                    <option key={county} value={county}>
                      {county}
                    </option>
                  ))}
                </select>
              </div>

              {/* Facility Type Dropdown */}
              <div>
                <select
                  value={selectedTypeFilter}
                  onChange={(e) => setSelectedTypeFilter(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                >
                  <option value="all">🏢 All Facility Types</option>
                  {availableTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By Dropdown */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                >
                  <option value="slots">⚡ Most Open Slots Available</option>
                  <option value="waitlist">⏱️ Shortest Waitlist</option>
                  <option value="rating">⭐ Highest Facility Rating</option>
                  <option value="name">🔤 Facility Name (A-Z)</option>
                </select>
              </div>

            </div>

            {/* Row 2: Instant Multi-Criteria Feature Toggles */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-200/60">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mr-1">
                Filter Features:
              </span>

              {/* Open Slots Toggle */}
              <button
                type="button"
                onClick={() => setOpenSlotsOnly(!openSlotsOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  openSlotsOnly
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${openSlotsOnly ? 'bg-white' : 'bg-emerald-500'}`} />
                <span>Open Slots Available Today</span>
              </button>

              {/* Medicaid / CCP In-Network Toggle */}
              <button
                type="button"
                onClick={() => setMedicaidOnly(!medicaidOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  medicaidOnly
                    ? 'bg-[#0F385A] text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
                <span>Medicaid CCP In-Network</span>
              </button>

              {/* Dementia & Memory Care Certified Toggle */}
              <button
                type="button"
                onClick={() => setMemoryCareOnly(!memoryCareOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  memoryCareOnly
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Brain className="w-3.5 h-3.5 text-purple-300" />
                <span>Dementia & Memory Care Certified</span>
              </button>

              {/* Transportation Van Support Toggle */}
              <button
                type="button"
                onClick={() => setTransportationOnly(!transportationOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  transportationOnly
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Bus className="w-3.5 h-3.5 text-blue-300" />
                <span>Accessible Van Transport</span>
              </button>

              {/* Hot Meals Included Toggle */}
              <button
                type="button"
                onClick={() => setHotMealsOnly(!hotMealsOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  hotMealsOnly
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <Coffee className="w-3.5 h-3.5 text-amber-300" />
                <span>Hot Meals Included</span>
              </button>

              {/* Bilingual Staff Toggle */}
              <button
                type="button"
                onClick={() => setBilingualOnly(!bilingualOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  bilingualOnly
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                <span>🌐 Bilingual Staff (Spanish/Polish)</span>
              </button>

            </div>

          </div>

          {/* Active Filters Summary Pills */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-semibold">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                  <span>Keyword: "{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')} className="hover:text-slate-900 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedCountyFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                  <span>County: {selectedCountyFilter}</span>
                  <button onClick={() => setSelectedCountyFilter('all')} className="hover:text-slate-900 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {selectedTypeFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                  <span>Type: {selectedTypeFilter}</span>
                  <button onClick={() => setSelectedTypeFilter('all')} className="hover:text-slate-900 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {openSlotsOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-medium border border-emerald-200">
                  <span>Open Slots Today</span>
                  <button onClick={() => setOpenSlotsOnly(false)} className="hover:text-emerald-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {medicaidOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-medium border border-blue-200">
                  <span>Medicaid CCP</span>
                  <button onClick={() => setMedicaidOnly(false)} className="hover:text-blue-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {memoryCareOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 font-medium border border-purple-200">
                  <span>Memory Care</span>
                  <button onClick={() => setMemoryCareOnly(false)} className="hover:text-purple-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {transportationOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-medium border border-blue-200">
                  <span>Transportation</span>
                  <button onClick={() => setTransportationOnly(false)} className="hover:text-blue-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {hotMealsOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-medium border border-amber-200">
                  <span>Hot Meals</span>
                  <button onClick={() => setHotMealsOnly(false)} className="hover:text-amber-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
              {bilingualOnly && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 font-medium border border-teal-200">
                  <span>Bilingual Staff</span>
                  <button onClick={() => setBilingualOnly(false)} className="hover:text-teal-950 cursor-pointer"><X className="w-3 h-3" /></button>
                </span>
              )}
            </div>
          )}

          {/* Providers Grid or Empty State */}
          {filteredProviders.length === 0 ? (
            <div className="py-16 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 p-8">
              <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h4 className="text-lg font-bold text-slate-900 mb-1">
                No Providers Match Your Criteria
              </h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
                We couldn't find any licensed respite facilities matching all selected filters. Try broadening your county or clearing one or more feature toggles.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-xl bg-[#0F385A] text-white text-xs font-bold transition shadow-xs hover:bg-[#1E5B8C] cursor-pointer"
              >
                Clear All Filter Criteria
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProviders.map((provider) => {
                const hasOpenSlots = (provider.openSlots !== undefined && provider.openSlots > 0);
                return (
                  <div
                    key={provider.id}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-[#0F385A]/50 bg-white hover:shadow-lg transition-all duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-[#0F385A]">
                          {provider.type}
                        </span>
                        
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                          hasOpenSlots
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border border-amber-300'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${hasOpenSlots ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'}`} />
                          <span>
                            {hasOpenSlots ? `${provider.openSlots} Slots Open` : (provider.waitlistTime || 'Waitlist Active')}
                          </span>
                        </span>
                      </div>

                      {/* Provider Title & Star Rating */}
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-bold text-sm sm:text-base text-slate-900 leading-snug group-hover:text-[#0F385A] transition">
                          {provider.name}
                        </h4>
                        {provider.facilityRating && (
                          <div className="flex items-center gap-0.5 text-xs font-bold text-amber-600 shrink-0 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-200">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span>{provider.facilityRating}</span>
                          </div>
                        )}
                      </div>

                      {/* City & County */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{provider.city}, IL • <strong className="text-slate-700">{provider.county}</strong></span>
                      </div>

                      {/* Essential Specs */}
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5 mb-3 text-xs">
                        <div className="flex items-center justify-between text-slate-600">
                          <span>Waitlist Period:</span>
                          <strong className="text-slate-900">
                            {provider.waitlistDays !== undefined 
                              ? (provider.waitlistDays === 0 ? 'Immediate Openings' : `${provider.waitlistDays} days`) 
                              : (provider.waitlistTime || 'Contact center')}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between text-slate-600">
                          <span>Medicaid CCP Billing:</span>
                          <span className={`font-bold ${
                            (provider.acceptsMedicaidCCP ?? provider.medicaidAccepted)
                              ? 'text-emerald-700'
                              : 'text-slate-500'
                          }`}>
                            {(provider.acceptsMedicaidCCP ?? provider.medicaidAccepted) ? '✓ 100% In-Network' : 'Private Pay Only'}
                          </span>
                        </div>
                      </div>

                      {/* Service & Language Tags */}
                      <div className="flex flex-wrap gap-1 mb-4">
                        {provider.dementiaCertified && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 flex items-center gap-1">
                            <Brain className="w-3 h-3" />
                            <span>Dementia Care</span>
                          </span>
                        )}
                        {provider.services?.some(s => s.toLowerCase().includes('transport')) && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                            <Bus className="w-3 h-3" />
                            <span>Van Transport</span>
                          </span>
                        )}
                        {provider.services?.some(s => s.toLowerCase().includes('meal')) && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                            <Coffee className="w-3 h-3" />
                            <span>Hot Meals</span>
                          </span>
                        )}
                        {provider.languages && provider.languages.filter(l => l !== 'English').length > 0 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200">
                            🌐 {provider.languages.filter(l => l !== 'English').join(', ')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <a
                        href={`tel:${provider.phone.replace(/[^0-9]/g, '')}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0F385A] hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        <span>{provider.phone}</span>
                      </a>
                      
                      <button
                        type="button"
                        onClick={() => setSelectedProviderForBooking(provider)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold shadow-xs transition cursor-pointer flex items-center gap-1"
                      >
                        <span>Book Respite</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

      {/* 7. CAREGIVER BURNOUT & STRAIN SCREENER MODAL (Fixes "nothing happens when I click take screener") */}
      {isScreenerModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-900 via-amber-800 to-amber-950 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center">
                  <Smile className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-400/30">
                      Illinois Family Caregiver Act
                    </span>
                    <span className="text-[10px] text-amber-200 font-mono">
                      Zarit Abbreviated Burden Scale
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white mt-0.5">
                    Caregiver Burnout & Strain Assessment
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsScreenerModalOpen(false);
                  setScreenerCompleted(false);
                }}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
                title="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {!screenerCompleted ? (
                <>
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-950 leading-relaxed flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong>Confidential State Screening for {activePersona.name}: </strong>
                      Caring for a loved one ({patient.name}) requires intense emotional and physical dedication. Complete these 4 brief questions to determine if your strain index triggers automated state respite funding or emergency in-home chore hours.
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      { key: 'sleep', label: '1. Trouble sleeping, waking exhausted, or anxiety regarding night safety' },
                      { key: 'overwhelmed', label: '2. Feeling overwhelmed balancing care duties with personal/family life' },
                      { key: 'work', label: '3. Missing work hours, struggling to focus, or strained financial demands' },
                      { key: 'fatigue', label: '4. Physical soreness, recurring pain, or constant cognitive exhaustion' }
                    ].map((q) => (
                      <div key={q.key} className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <div className="text-xs sm:text-sm font-bold text-slate-800 mb-2.5">{q.label}</div>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { val: 0, text: 'Never (0)' },
                            { val: 1, text: 'Sometimes (1)' },
                            { val: 2, text: 'Often (2)' },
                            { val: 3, text: 'Always (3)' }
                          ].map((opt) => {
                            const isSelected = (burnoutAnswers as any)[q.key] === opt.val;
                            return (
                              <button
                                key={opt.val}
                                type="button"
                                onClick={() => setBurnoutAnswers({ ...burnoutAnswers, [q.key]: opt.val })}
                                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#0F385A] text-white shadow-md ring-2 ring-[#0F385A]/40'
                                    : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                                }`}
                              >
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Dynamic Real-Time Strain Meter */}
                  <div className="bg-gradient-to-r from-slate-50 to-amber-50/60 p-5 rounded-2xl border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider">
                          Current Strain Index Score:
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          burnoutScore >= 8 
                            ? 'bg-rose-100 text-rose-800 border border-rose-300' 
                            : burnoutScore >= 5 
                              ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                              : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        }`}>
                          {burnoutScore >= 8 ? 'High Caregiver Strain' : burnoutScore >= 5 ? 'Moderate Strain' : 'Low / Manageable Strain'}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-3xl font-black text-amber-950 font-mono">{burnoutScore}</span>
                        <span className="text-xs text-slate-500 font-medium">/ 12 Points</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        {burnoutScore >= 8 
                          ? 'Triggering Priority CCU Intervention & 20 emergency respite hours.' 
                          : 'Proactive planning recommended; explore respite day programs below.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleScreenerSubmit}
                      className="px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-black text-xs sm:text-sm shadow-md transition hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-amber-200" />
                      <span>Submit & Authorize CCU Relief</span>
                    </button>
                  </div>
                </>
              ) : (
                /* Completed State */
                <div className="space-y-6 animate-in zoom-in-95 duration-200 text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      Official CCU Relief Authorization Generated
                    </span>
                    <h4 className="text-2xl font-black text-slate-900 mt-2">
                      Relief Authorized for {activePersona.name}
                    </h4>
                    <p className="text-xs text-slate-600 max-w-md mx-auto mt-1 leading-relaxed">
                      Your Zarit Strain Score of <strong>{burnoutScore}/12</strong> has been logged in the Illinois Department on Aging Case Management System.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-3 max-w-lg mx-auto">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
                      <span className="text-slate-500">Authorized Program:</span>
                      <strong className="text-emerald-800">Illinois CCP Emergency Caregiver Relief</strong>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
                      <span className="text-slate-500">Benefit Authorized:</span>
                      <strong className="text-[#0F385A]">20 Subsidized Hours / Month</strong>
                    </div>
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
                      <span className="text-slate-500">Assigned CCU Specialist:</span>
                      <span className="font-semibold text-slate-800">{patient.caseworker.name}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Contact Telephone:</span>
                      <a href={`tel:${patient.caseworker.phone.replace(/[^0-9]/g, '')}`} className="font-bold text-[#0F385A] hover:underline">
                        {patient.caseworker.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsScreenerModalOpen(false);
                        setActiveCaregiverSubTab('directory');
                        setOpenSlotsOnly(true);
                      }}
                      className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Building2 className="w-4 h-4 text-amber-300" />
                      <span>Find Immediate Respite Providers</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsScreenerModalOpen(false);
                        setActiveCaregiverSubTab('overview');
                        setTimeout(() => {
                          const el = document.getElementById('voucher-claim-section');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }, 50);
                      }}
                      className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <DollarSign className="w-4 h-4 text-emerald-200" />
                      <span>Claim $1,500 Respite Voucher</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsScreenerModalOpen(false);
                        setScreenerCompleted(false);
                      }}
                      className="w-full sm:w-auto px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* 8. PROVIDER BOOKING & INQUIRY MODAL */}
      {selectedProviderForBooking && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="bg-gradient-to-r from-[#0F385A] to-slate-900 p-6 text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  Respite Voucher Pre-Authorization
                </span>
                <h3 className="text-lg font-black text-white mt-1">
                  Book Respite at {selectedProviderForBooking.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedProviderForBooking(null);
                  setBookingSuccessMessage(null);
                }}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {bookingSuccessMessage ? (
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Respite Request Dispatched!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                    {bookingSuccessMessage}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProviderForBooking(null);
                        setBookingSuccessMessage(null);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-[#0F385A] text-white text-xs font-bold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Location:</span>
                      <strong className="text-slate-800">{selectedProviderForBooking.city}, IL ({selectedProviderForBooking.county})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Available Capacity:</span>
                      <strong className="text-emerald-700">
                        {selectedProviderForBooking.openSlots !== undefined && selectedProviderForBooking.openSlots > 0
                          ? `${selectedProviderForBooking.openSlots} Open Slots Today`
                          : selectedProviderForBooking.waitlistTime || 'Waitlist Active'}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Medicaid CCP Billing:</span>
                      <strong className="text-emerald-700">
                        {(selectedProviderForBooking.acceptsMedicaidCCP ?? selectedProviderForBooking.medicaidAccepted) ? '✓ 100% In-Network' : 'Private Pay'}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Direct Telephone:</span>
                      <a href={`tel:${selectedProviderForBooking.phone.replace(/[^0-9]/g, '')}`} className="font-bold text-[#0F385A] hover:underline">
                        {selectedProviderForBooking.phone}
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Care Recipient
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={`${patient.name} (${patient.relationship})`}
                        className="w-full bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-700"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Authorized Caregiver
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={activePersona.name}
                        className="w-full bg-slate-100 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-700"
                      />
                    </div>

                    <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-[11px] text-emerald-900 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Applies State Emergency Respite Grant ($1,500 pool) with zero out-of-pocket copay.</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const code = `IL-BKG-${Math.floor(1000 + Math.random() * 9000)}`;
                        setBookingSuccessMessage(`Your reservation request and voucher grant have been submitted to ${selectedProviderForBooking.name}. Booking Confirmation: ${code}. Intake Specialist will call you at your profile number within 24 hours.`);
                        confetti({
                          particleCount: 80,
                          spread: 60,
                          origin: { y: 0.6 }
                        });
                      }}
                      className="flex-1 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md transition cursor-pointer"
                    >
                      Confirm Respite Reservation
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProviderForBooking(null)}
                      className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
