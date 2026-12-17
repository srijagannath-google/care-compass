import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  MapPin, 
  Activity, 
  CheckCircle2, 
  Sparkles, 
  Send, 
  Truck, 
  DollarSign, 
  ThermometerSnowflake, 
  Clock, 
  ArrowUpRight,
  ShieldAlert,
  Flame,
  UserCheck,
  Building,
  ArrowRight,
  ExternalLink,
  FileText,
  HeartHandshake,
  Award,
  Scale,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Persona, AgencyIntervention } from '../../types';
import { 
  AGENCY_METRICS, 
  REGIONAL_DESERTS, 
  AGENCY_INTERVENTIONS 
} from '../../data/agencyIntelligenceData';

interface AgencyStaffDashboardProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  onOpenDocAi?: (sampleId?: string) => void;
  onOpenStatutes?: () => void;
}

export const AgencyStaffDashboard: React.FC<AgencyStaffDashboardProps> = ({
  activePersona,
  onNavigateTab,
  onOpenDocAi,
  onOpenStatutes
}) => {
  const [interventions, setInterventions] = useState<AgencyIntervention[]>(AGENCY_INTERVENTIONS);
  const [selectedRegion, setSelectedRegion] = useState<string>(REGIONAL_DESERTS[0]?.id || 'r1');
  const [executingId, setExecutingId] = useState<string | null>(null);

  // Caseworker Triage Queue State
  const [caseworkerQueue, setCaseworkerQueue] = useState([
    {
      id: 'case-101',
      clientName: 'Arthur Jenkins',
      county: 'Pope County (Rural)',
      donScore: 34,
      assetStatus: 'Verified ($16,300)',
      risk: 'Critical (Fall + Freeze)',
      status: 'Pending CCU Visit'
    },
    {
      id: 'case-102',
      clientName: 'Maria Vasquez',
      county: 'DuPage County',
      donScore: 31,
      assetStatus: 'Verified ($14,280)',
      risk: 'High (Alzheimer’s Caregiver Strain)',
      status: 'Awaiting Respite Voucher Match'
    },
    {
      id: 'case-103',
      clientName: 'Brenda Miller',
      county: 'Cook County (Englewood)',
      donScore: 24,
      assetStatus: 'Verified ($3,100)',
      risk: 'Kinship Guardianship Urgency',
      status: 'Legal Clinic Referral Needed'
    },
    {
      id: 'case-104',
      clientName: 'Robert Vance (Veteran)',
      county: 'Peoria County',
      donScore: 38,
      assetStatus: 'Dual VA Eligible',
      risk: 'Post-Op Discharge Readmission',
      status: '24-hr Expedited CCP'
    }
  ]);

  const handleExecuteIntervention = async (intervention: AgencyIntervention) => {
    setExecutingId(intervention.id);
    await new Promise(res => setTimeout(res, 800));

    setInterventions(prev => prev.map(item => {
      if (item.id === intervention.id) {
        return {
          ...item,
          status: 'Active',
          lastExecuted: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
      return item;
    }));

    setExecutingId(null);
    confetti({
      particleCount: 90,
      spread: 60,
      origin: { y: 0.5 }
    });
  };

  const handleApproveCase = (caseId: string) => {
    setCaseworkerQueue(prev => prev.map(c => {
      if (c.id === caseId) {
        return { ...c, status: 'Authorized (Chore Aide Dispatched)' };
      }
      return c;
    }));
  };

  const activeRegionData = REGIONAL_DESERTS.find(r => r.id === selectedRegion) || REGIONAL_DESERTS[0] || {
    id: 'r1',
    regionId: 'r1',
    regionName: 'Southern Illinois Rural Delta',
    counties: ['Alexander', 'Pulaski', 'Massac'],
    status: 'Critical Shortage',
    desertScore: 84
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-[#0F385A] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-400/20 text-purple-300 text-xs font-bold mb-3 border border-purple-400/30">
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>State Agency Telemetry & Operations Console • 320 ILCS 70/25-35</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Illinois Department on Aging Intelligence Dashboard
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
            Real-time inter-agency analytics across IDoA, HFS, and IDPH. Monitor regional service desert indices, caseworker caseload ratios, and dispatch <strong>1-click state operational interventions</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>118,450 Seniors Monitored</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>2 High-Risk Desert Regions Flagged</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Autonomous Discrepancy & APS Radar Active</span>
            </span>
          </div>
        </div>
      </div>

      {/* Statewide Executive KPI Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AGENCY_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
                <span>{metric.title}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  metric.status === 'Critical' ? 'bg-rose-100 text-rose-800' :
                  metric.status === 'Warning' ? 'bg-amber-100 text-amber-900' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  {metric.status}
                </span>
              </div>
              <div className="text-2xl font-black text-slate-900 tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                <span>Target: <strong>{metric.target}</strong></span>
                <span className="text-slate-400">•</span>
                <span className={metric.change.startsWith('+') ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                  {metric.change}
                </span>
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400">
              {metric.category} • Updated 5m ago
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Regional Desert Telemetry & 1-Click Operational Interventions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Regional Service Desert Heatmap & Breakdown */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-rose-600" />
                <span>Regional Care Deserts & Provider Scarcity Heatmap</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Composite vulnerability score based on aide availability, wait times, and travel barriers
              </p>
            </div>

            <span className="text-xs font-bold text-slate-500">
              5 Illinois Planning Districts
            </span>
          </div>

          {/* Regional Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            {REGIONAL_DESERTS.map((region) => {
              const isSelected = selectedRegion === region.id;
              return (
                <button
                  key={region.id || region.regionId}
                  onClick={() => setSelectedRegion(region.id || region.regionId)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                    isSelected
                      ? 'bg-[#0F385A] text-white border-[#0F385A] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{region.regionName}</span>
                    <span className={`w-2 h-2 rounded-full ${
                      region.status === 'Critical Shortage' ? 'bg-rose-500' :
                      region.status === 'High Desert' ? 'bg-amber-500' :
                      region.status === 'Moderate Coverage' ? 'bg-blue-400' :
                      'bg-emerald-500'
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Region Deep Dive Card */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-black text-slate-900">
                    {activeRegionData.regionName}
                  </h4>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    activeRegionData.status === 'Critical Shortage' ? 'bg-rose-100 text-rose-800' :
                    activeRegionData.status === 'High Desert' ? 'bg-amber-100 text-amber-900' :
                    'bg-emerald-100 text-emerald-800'
                  }`}>
                    {activeRegionData.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Encompassing: {activeRegionData.counties?.join(', ') || 'Various counties'}
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Desert Deficit Index</span>
                <span className="text-3xl font-black text-rose-600">
                  {activeRegionData.desertScore} / 100
                </span>
              </div>
            </div>

            {/* Metrics Breakdown Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Home Aides Density</span>
                <span className="text-lg font-black text-slate-900">
                  {activeRegionData.aideRatio}
                </span>
                <span className="text-[10px] text-slate-500 block">per 1,000 seniors (Benchmark: 15.0)</span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Average CCU Waitlist</span>
                <span className="text-lg font-black text-slate-900">
                  {activeRegionData.waitlistDays} Days
                </span>
                <span className="text-[10px] text-slate-500 block">from discharge to intake</span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">Adult Day Centers</span>
                <span className="text-lg font-black text-slate-900">
                  {activeRegionData.adultDayCapacity} Open
                </span>
                <span className="text-[10px] text-slate-500 block">licensed day care capacity</span>
              </div>
            </div>

            {/* Critical Anomaly Highlight */}
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
              <strong className="block mb-1 font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                Primary Operational Hazard:
              </strong>
              {activeRegionData.primaryShortage}
            </div>
          </div>

          {/* Quick Regional Interventions Bar */}
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">
              Statewide Coverage Index: <strong>72.4%</strong>
            </span>
            <button
              onClick={() => handleExecuteIntervention(interventions[0])}
              className="text-xs font-bold text-[#0F385A] hover:underline flex items-center gap-1"
            >
              Dispatch Mobile CCU Van to this region <Send className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Column: 1-Click Operational Interventions Console */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                Direct Action Engine
              </span>
              <span className="text-xs font-bold text-slate-500 font-mono">
                Executive Powers
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span>1-Click Operational Interventions</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Authorized state directors can deploy resources, reroute funds, or trigger emergency protocols instantly:
            </p>

            <div className="space-y-3.5">
              {interventions.map((item) => {
                const isCurrentlyExecuting = executingId === item.id;
                const isActive = item.status === 'Active';

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      isActive
                        ? 'bg-emerald-50/70 border-emerald-300'
                        : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        isActive ? 'bg-emerald-200 text-emerald-900' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-600 mb-2 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="text-[10px] text-slate-500 mb-3 space-y-0.5">
                      <div><strong>Target: </strong>{item.targetRegion}</div>
                      <div><strong>Expected Impact: </strong>{item.impactSummary}</div>
                      {item.lastExecuted && (
                        <div className="text-emerald-700 font-semibold">
                          Executed today at {item.lastExecuted}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleExecuteIntervention(item)}
                      disabled={isCurrentlyExecuting || isActive}
                      className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-xs ${
                        isActive
                          ? 'bg-emerald-700 text-white cursor-default'
                          : isCurrentlyExecuting
                          ? 'bg-slate-400 text-white cursor-wait'
                          : 'bg-[#0F385A] hover:bg-[#1E5B8C] text-white hover:scale-101'
                      }`}
                    >
                      {isActive ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Intervention Deployed</span>
                        </>
                      ) : isCurrentlyExecuting ? (
                        <>
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>Dispatching Order...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-amber-300" />
                          <span>Authorize & Execute 1-Click</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Inter-Agency Dispatch: HFS • IDPH • IDoA</span>
            <span>Audit Log Logged</span>
          </div>
        </div>

      </div>

      {/* Agency Deep Dive & Detail Drill-Down Center */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border border-slate-800 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Agency Executive Drill-Downs</span>
            </div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <span>Explore Operational Details by Domain</span>
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Direct access from executive state telemetry into specific patient profiles, AI intake pipelines, and statutory compliance.
            </p>
          </div>
          <span className="text-xs text-amber-300 font-semibold bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
            Click any portal below to drill into details
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          
          {/* Drill-down 1: Caregiver & Patient Hub */}
          <div 
            onClick={() => onNavigateTab('caregiver')}
            className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition flex items-center justify-between">
                <span>Caregiver & Patient Hub</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Inspect 81-year-old Maria Vasquez’s clinical DON-R score (31/29), Medicaid asset compliance ($12,450 &lt; $17,500), and $1,500 respite vouchers.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-300 font-semibold">
              <span>View Patient Details</span>
              <span className="text-slate-400">P.A. 103-588</span>
            </div>
          </div>

          {/* Drill-down 2: Hospital Discharge & Rapid Intake */}
          <div 
            onClick={() => onOpenDocAi ? onOpenDocAi('sample-1') : onNavigateTab('dashboard')}
            className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition flex items-center justify-between">
                <span>Hospital Discharge & Rapid Intake</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Review automated clinical intake of hospital discharge summaries and rapid DON-R assessment scoring to prevent 30-day readmissions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-cyan-300 font-semibold">
              <span>24-Hour Placement</span>
              <span className="text-slate-400">320 ILCS 70/4</span>
            </div>
          </div>

          {/* Drill-down 3: Veterans Dual-Benefit Aid */}
          <div 
            onClick={() => onNavigateTab('veterans')}
            className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition flex items-center justify-between">
                <span>Veteran Benefits Hub</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-300 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Audit IDVA & IDoA benefit stacking (VA Aid & Attendance + CCP) and generate P.A. 103-0621 wheelchair ramp fee exemptions.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-indigo-300 font-semibold">
              <span>Crosswalk Matrix</span>
              <span className="text-slate-400">P.A. 103-0621</span>
            </div>
          </div>

          {/* Drill-down 4: Statutory Legal Repository */}
          <div 
            onClick={() => onOpenStatutes ? onOpenStatutes() : onNavigateTab('statutes')}
            className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Scale className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition flex items-center justify-between">
                <span>Statutory Repository</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-300 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Full-text statutory compliance for 320 ILCS 70 (Act 4509), legislative session reports, and administrative rules database.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-amber-300 font-semibold">
              <span>ILGA Statutes</span>
              <span className="text-slate-400">Act 4509</span>
            </div>
          </div>

          {/* Drill-down 5: DoA Community Moderation Desk */}
          <div 
            onClick={() => onNavigateTab('community')}
            className="p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/50 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition flex items-center justify-between">
                <span>Community Moderation</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-300 group-hover:translate-x-1 transition" />
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Moderate caregiver discussion boards, vet peer support circles, sanitize PII, and inspect durable equipment lending.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-300 font-semibold">
              <span>3 Pending Vetting</span>
              <span className="text-slate-400">320 ILCS 70</span>
            </div>
          </div>

        </div>
      </div>

      {/* DoA Community Oversight & Caseworker Moderation Desk Alert */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-[#0F385A] rounded-3xl p-6 border-2 border-emerald-500/30 text-white shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-bold uppercase tracking-wider">
              DoA Moderation & Governance Desk • 320 ILCS 70
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          </div>
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Community Caregiver Board & Equipment Lending Moderation</span>
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed">
            3 items currently flagged for caseworker review (PII telephone redaction, clinical Alzheimer's advice check, portable ramp structural verification). 6 active regional support cohorts operating statewide.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigateTab('community')}
            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-slate-950" />
            <span>Review Community Queue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Caseworker Triage Queue (CCU Specialist / Sarah's Perspective) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#0F385A]" />
              <span>Real-Time Caseworker Triage & Intake Queue</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Assigned to CCU North Shore / South Suburbs • Prioritized by clinical DON score & vulnerability • Click any client to drill into details
            </p>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-[#0F385A]">
            {caseworkerQueue.length} Priority Intakes In Flight
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-bold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Client / Case ID</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">DON Score</th>
                <th className="py-3 px-4">Asset Test</th>
                <th className="py-3 px-4">Risk Profile</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Drill-Down & Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {caseworkerQueue.map((item) => {
                // Determine target tab for drill-down
                const targetTab = 
                  item.id === 'case-102' ? 'caregiver' :
                  item.id === 'case-103' ? 'caregiver' :
                  item.id === 'case-104' ? 'veterans' :
                  'senior';

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{item.clientName}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">{item.id}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{item.county}</td>
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                        {item.donScore} Pts
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-emerald-700 font-semibold">{item.assetStatus}</td>
                    <td className="py-3.5 px-4">
                      <span className="text-rose-700 font-bold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                        {item.risk}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[11px] font-bold ${
                        item.status.includes('Authorized') ? 'text-emerald-700' : 'text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Quick Clinical Records Verification Button if available */}
                        {(item.id === 'case-101' || item.id === 'case-102' || item.id === 'case-104') && (
                          <button
                            onClick={() => {
                              const sampleId = item.id === 'case-102' ? 'sample-1' : item.id === 'case-104' ? 'sample-3' : 'sample-2';
                              onOpenDocAi?.(sampleId);
                            }}
                            className="px-2 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-bold transition border border-purple-200 flex items-center gap-1"
                            title="Verify clinical records & care plan"
                          >
                            <Sparkles className="w-3 h-3 text-purple-600" />
                            <span>Verify Records</span>
                          </button>
                        )}

                        {/* Direct Detail Drill-Down Button */}
                        <button
                          onClick={() => onNavigateTab(targetTab)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition border border-slate-300 flex items-center gap-1"
                          title="Drill down into full patient and caregiver details"
                        >
                          <span>Inspect Details</span>
                          <ExternalLink className="w-3 h-3 text-slate-500" />
                        </button>

                        {/* Plan Approval Action */}
                        {item.status.includes('Authorized') ? (
                          <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px] px-2 py-1 bg-emerald-50 rounded-lg border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                          </span>
                        ) : (
                          <button
                            onClick={() => handleApproveCase(item.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-[11px] font-bold transition shadow-2xs"
                          >
                            Approve Plan
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
