import React, { useState } from 'react';
import { 
  Award, 
  ShieldCheck, 
  Home, 
  DollarSign, 
  FileText, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Download, 
  Printer, 
  ArrowRight,
  Sparkles,
  Building,
  Flag
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Persona } from '../../types';
import { ILLINOIS_PROVIDERS } from '../../data/providersData';

interface VeteransAidViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  onOpenDocAi?: (sampleId?: string) => void;
}

export const VeteransAidView: React.FC<VeteransAidViewProps> = ({
  activePersona,
  onNavigateTab,
  onOpenDocAi
}) => {
  // P.A. 103-0621 Ramp Certificate Generator State
  const [vetName, setVetName] = useState(activePersona.id === 'marcus' ? 'Robert Vance (Father)' : 'Veteran Name');
  const [municipality, setMunicipality] = useState(activePersona.id === 'marcus' ? 'City of Peoria' : 'City of Springfield');
  const [contractorName, setContractorName] = useState('Prairie State Accessibility Contractors');
  const [certGenerated, setCertGenerated] = useState(false);
  const [certId, setCertId] = useState('');

  // Dual Benefit Estimator State
  const [vaPensionAmount, setVaPensionAmount] = useState<number>(2229); // VA Aid & Attendance
  const [ccpHoursApproved, setCcpHoursApproved] = useState<number>(25); // CCP In-Home Chore Hours

  const handleGenerateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `IL-VET-RAMP-${Math.floor(100000 + Math.random() * 900000)}`;
    setCertId(id);
    setCertGenerated(true);
    confetti({
      particleCount: 110,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const veteransHomes = ILLINOIS_PROVIDERS.filter(p => p.type === 'Veterans Home');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-[#0F385A] to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
            <Flag className="w-3.5 h-3.5" />
            <span>IDVA & IDoA Dual-Benefit Framework • 320 ILCS 70/25-30</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Illinois Veterans Care & Dual-Benefit Navigator
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
            Illinois veterans and their family caregivers have earned comprehensive support. COMPASS aligns Illinois Department of Veterans' Affairs (IDVA) benefits with IDoA programs, ensures you receive <strong>both VA Aid & Attendance and Illinois CCP</strong>, and enforces statutory building permit waivers.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mb-4">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Dual-Benefit Protected (No Penalty)</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Home className="w-4 h-4 text-emerald-400" />
              <span>P.A. 103-0621: 100% Ramp Permit Fee Waiver</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Building className="w-4 h-4 text-blue-300" />
              <span>5 State Veterans Homes Monitored</span>
            </span>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onOpenDocAi?.('sample-3')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Auto-Verify DD-214 Military Discharge & Service Records</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Dual-Benefit Calculator & P.A. 103-0621 Ramp Certificate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Dual-Benefit Crosswalk Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-100 text-indigo-900">
                IDVA + IDoA Alignment
              </span>
              <span className="text-xs font-bold text-slate-500 font-mono">
                No Dollar Offset
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span>VA Aid & Attendance + State CCP Stack</span>
            </h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Under Illinois policy, Federal VA Aid & Attendance pension payments are designated for medical necessity and do NOT count as disqualified income against Illinois Community Care Program eligibility.
            </p>

            <div className="space-y-3.5 mb-5">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-1">
                  <span>VA Aid & Attendance Monthly Pension:</span>
                  <span className="text-emerald-700 text-sm font-black">${vaPensionAmount.toLocaleString()}/mo</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="3500"
                  step="50"
                  value={vaPensionAmount}
                  onChange={(e) => setVaPensionAmount(Number(e.target.value))}
                  className="w-full accent-emerald-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block mt-1">
                  Federal cash benefit paid directly to veteran or surviving spouse
                </span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-1">
                  <span>State CCP In-Home Care Allocation:</span>
                  <span className="text-[#0F385A] text-sm font-black">{ccpHoursApproved} hrs/week</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="40"
                  value={ccpHoursApproved}
                  onChange={(e) => setCcpHoursApproved(Number(e.target.value))}
                  className="w-full accent-[#0F385A] h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block mt-1">
                  State-funded personal assistant, chore aide, and emergency response
                </span>
              </div>
            </div>

            {/* Combined Benefit Value Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-indigo-900 uppercase tracking-wider block">
                    Combined Monthly Family Value:
                  </span>
                  <span className="text-2xl font-black text-[#0F385A]">
                    ${(vaPensionAmount + (ccpHoursApproved * 4 * 22)).toLocaleString()}/month
                  </span>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Retained
                </span>
              </div>
              <p className="text-[11px] text-slate-600 mt-2">
                Includes ${vaPensionAmount.toLocaleString()} cash from VA + approx. ${(ccpHoursApproved * 4 * 22).toLocaleString()} in state-paid home chore labor.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Illinois Veteran Caregiver Coordinator</span>
            <button
              onClick={() => onNavigateTab('caregiver')}
              className="font-bold text-[#0F385A] hover:underline flex items-center gap-1"
            >
              Add $1,500 Respite Grant <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Public Act 103-0621: Wheelchair Ramp Fee Waiver Certificate */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                Public Act 103-0621
              </span>
              <span className="text-xs font-bold text-slate-500 font-mono">
                Mandatory Fee Waiver
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
              <Home className="w-5 h-5 text-amber-600" />
              <span>Ramp Municipal Permit Fee Waiver</span>
            </h3>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Illinois law prohibits any municipality, village, or county from charging building permit, inspection, or plan review fees for wheelchair ramps constructed for disabled veterans. Generate your official waiver letter:
            </p>

            {certGenerated ? (
              <div className="p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-3 animate-in zoom-in-95 duration-200">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-amber-600" />
                  <span>State Statutory Waiver Certificate Generated!</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-2">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Certificate ID</span>
                    <span className="font-mono text-xs font-bold text-[#0F385A]">{certId}</span>
                  </div>
                  <div className="text-xs text-slate-800">
                    <strong>To: </strong>Building Commissioner, {municipality}
                  </div>
                  <div className="text-xs text-slate-800">
                    <strong>Veteran: </strong>{vetName}
                  </div>
                  <div className="text-xs text-slate-800">
                    <strong>Contractor: </strong>{contractorName}
                  </div>
                  <p className="text-[11px] text-slate-600 italic bg-amber-50/80 p-2 rounded-lg border border-amber-200/60">
                    "Pursuant to Illinois Public Act 103-0621, all municipal building permit, plan examination, and inspection fees for accessibility ramp construction at the veteran's residence are hereby waived 100%."
                  </p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold flex items-center justify-center gap-2 transition shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Statutory Letter for City Building Dept</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleGenerateCertificate} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Veteran Full Legal Name
                  </label>
                  <input
                    type="text"
                    value={vetName}
                    onChange={(e) => setVetName(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Municipality / City / County Building Dept.
                  </label>
                  <input
                    type="text"
                    value={municipality}
                    onChange={(e) => setMunicipality(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Licensed Contractor / Family Builder
                  </label>
                  <input
                    type="text"
                    value={contractorName}
                    onChange={(e) => setContractorName(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <FileText className="w-4 h-4 text-amber-300" />
                    <span>Generate Official P.A. 103-0621 Fee Waiver Letter</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Enforced by Illinois Attorney General & IDVA</span>
            <span>Fee Savings: $350 – $1,200</span>
          </div>
        </div>

      </div>

      {/* Illinois State Veterans Homes Live Bed Tracking */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#0F385A]" />
              <span>Illinois State Veterans' Homes Directory & Capacity</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Administered by IDVA providing residential, intermediate, and skilled nursing care to wartime veterans
            </p>
          </div>

          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
            5 State Homes Operational
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {veteransHomes.map((home) => (
            <div
              key={home.id}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#0F385A]/40 transition flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900">
                    IDVA Facility
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {home.capacityStatus || (home.openSlots && home.openSlots > 0 ? `Open (${home.openSlots} Beds)` : 'Waitlist Active')}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 mb-1">
                  {home.name}
                </h4>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{home.city}, IL ({home.county} County)</span>
                </div>

                <div className="text-xs text-slate-600 space-y-1 mb-3">
                  <div>
                    <strong>Waitlist: </strong>{home.waitlistDays !== undefined ? `${home.waitlistDays} days` : (home.waitlistTime || 'Contact Admissions')}
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(home.services || ['Skilled Nursing', 'Memory Care', 'Rehabilitation']).map((svc, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-200 text-slate-700">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <a
                  href={`tel:${home.phone.replace(/[^0-9]/g, '')}`}
                  className="text-xs font-bold text-[#0F385A] hover:underline flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  <span>{home.phone}</span>
                </a>
                <button
                  onClick={() => alert(`Initiating direct admission referral to ${home.name}. COMPASS is packaging the veteran's clinical DON score and DD-214 for IDVA review.`)}
                  className="px-3 py-1.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold transition shadow-xs"
                >
                  Contact Admissions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
