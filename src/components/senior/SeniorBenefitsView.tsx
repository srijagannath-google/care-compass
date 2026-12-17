import React, { useState } from 'react';
import { 
  Sparkles, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  Home, 
  Car, 
  Utensils, 
  ShieldAlert, 
  Flame, 
  HelpCircle, 
  ArrowRight,
  ExternalLink,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { Persona } from '../../types';
import { PERSONAS } from '../../data/personasData';
import { VeteransAidView } from '../veterans/VeteransAidView';

interface SeniorBenefitsViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  onOpenDocAi?: (sampleId?: string) => void;
  onSelectPersona?: (persona: Persona) => void;
}

export const SeniorBenefitsView: React.FC<SeniorBenefitsViewProps> = ({
  activePersona,
  onNavigateTab,
  onOpenDocAi,
  onSelectPersona
}) => {
  // Determine if viewing Veterans mode vs Aging in Place mode
  const arthurPersona = PERSONAS.find(p => p.id === 'arthur');
  const marcusPersona = PERSONAS.find(p => p.id === 'marcus');
  const isVeteranSelected = activePersona.id === 'marcus';

  // DON-R Interactive Assessment State
  const [adls, setAdls] = useState({
    bathing: 4,
    dressing: 3,
    transferring: 3,
    eating: 1,
    medication: 4,
    meals: 5,
    chores: 5,
    transportation: 4
  });

  const [cognitiveDeficit, setCognitiveDeficit] = useState(5);

  // Asset Calculator State
  const [checkingSavings, setCheckingSavings] = useState<number>(14200);
  const [investments, setInvestments] = useState<number>(2100);
  const [homeValue, setHomeValue] = useState<number>(185000); // EXEMPT
  const [carValue, setCarValue] = useState<number>(12000); // EXEMPT

  // Calculate Total DON Score
  const functionalScore = Object.values(adls).reduce((a, b) => a + b, 0);
  const totalDonScore = functionalScore + cognitiveDeficit;
  const isCcpEligible = totalDonScore >= 29;

  // Calculate Liquid Assets
  const nonExemptAssets = checkingSavings + investments;
  const isAssetEligible = nonExemptAssets <= 17500;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Perspective Switcher for Seniors & Veterans Independence Hub */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 pl-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Independence Program Focus:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => arthurPersona && onSelectPersona?.(arthurPersona)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              !isVeteranSelected
                ? 'bg-[#0F385A] text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>👴 Arthur Henderson</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${!isVeteranSelected ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-600'}`}>
              CCP In-Home Care & DON-R
            </span>
          </button>

          <button
            onClick={() => marcusPersona && onSelectPersona?.(marcusPersona)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
              isVeteranSelected
                ? 'bg-[#0F385A] text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <span>🎖️ Marcus & Robert Vance</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isVeteranSelected ? 'bg-blue-900 text-white' : 'bg-slate-200 text-slate-600'}`}>
              Veterans Dual-Benefit & Ramp Waiver
            </span>
          </button>
        </div>
      </div>

      {isVeteranSelected ? (
        <VeteransAidView
          activePersona={activePersona}
          onNavigateTab={onNavigateTab}
          onOpenDocAi={onOpenDocAi}
        />
      ) : (
        <>
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#0F385A] via-[#1E5B8C] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Community Care Program (CCP) & Medicaid • 320 ILCS 70/25-15</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                Illinois Senior In-Home Care & Benefits Navigator
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
                The Community Care Program helps older adults age safely in their own homes rather than in institutional nursing facilities. Test your Determination of Need (DON-R) score and check eligibility against the Illinois <strong>$17,500 liquid asset ceiling</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                  <Activity className="w-4 h-4 text-amber-400" />
                  <span>DON-R Threshold: ≥ 29 Points</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Asset Limit: $17,500 Non-Exempt</span>
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                  <Home className="w-4 h-4 text-blue-300" />
                  <span>Primary Home & 1 Car Are 100% Exempt</span>
                </span>
              </div>
            </div>
          </div>

      {/* Grid: DON-R Calculator & Liquid Asset Test */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Interactive DON-R Calculator */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-[#0F385A]">
                Clinical Scoring Engine
              </span>
              <span className="text-xs font-bold text-slate-500 font-mono">
                Statutory Benchmark: 29 Pts
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#0F385A]" />
              <span>Determination of Need (DON-R) Estimator</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Rate level of difficulty from 0 (Independent) to 6 (Total Dependence) for each activity of daily living:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {[
                { key: 'bathing', label: 'Bathing & Showering' },
                { key: 'dressing', label: 'Dressing & Grooming' },
                { key: 'transferring', label: 'Bed/Chair Transfer' },
                { key: 'eating', label: 'Eating & Feeding' },
                { key: 'medication', label: 'Taking Medications' },
                { key: 'meals', label: 'Cooking & Meal Prep' },
                { key: 'chores', label: 'Housekeeping & Laundry' },
                { key: 'transportation', label: 'Travel & Appointments' }
              ].map((item) => (
                <div key={item.key} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800 mb-1">
                    <span>{item.label}</span>
                    <span className="text-[#0F385A]">{(adls as any)[item.key]} pts</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="6"
                    value={(adls as any)[item.key]}
                    onChange={(e) => setAdls({ ...adls, [item.key]: parseInt(e.target.value) })}
                    className="w-full accent-[#0F385A] h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                  />
                </div>
              ))}
            </div>

            {/* Cognitive score slider */}
            <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 mb-4">
              <div className="flex justify-between items-center text-xs font-bold text-amber-950 mb-1">
                <span>Memory, Orientation & Cognitive Alertness</span>
                <span className="text-amber-900 font-black">{cognitiveDeficit} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={cognitiveDeficit}
                onChange={(e) => setCognitiveDeficit(parseInt(e.target.value))}
                className="w-full accent-amber-600 h-1.5 bg-amber-200 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-amber-800 mt-1 block">
                Includes wandering, dementia risk, or Mini-Cog clinical alerts
              </span>
            </div>

            {/* DON Result Box */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${
              isCcpEligible
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider block">
                  Estimated DON-R Score:
                </span>
                <span className="text-3xl font-black">
                  {totalDonScore} Points
                </span>
                <span className="text-xs font-bold block mt-0.5">
                  {isCcpEligible ? (
                    <span className="text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Eligible for Community Care Program (≥ 29)
                    </span>
                  ) : (
                    <span className="text-amber-800 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-amber-600" />
                      Below 29 points • Eligible for Title III Senior Services
                    </span>
                  )}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  Estimated Hours:
                </span>
                <span className="text-xl font-bold text-[#0F385A]">
                  {totalDonScore >= 50 ? '30–40 hrs/wk' : totalDonScore >= 29 ? '15–25 hrs/wk' : 'Community Meals'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Official state tool: Illinois DON-R (Revision 2024)</span>
            <button
              onClick={() => onOpenDocAi ? onOpenDocAi('sample-2') : onNavigateTab('dashboard')}
              className="font-bold text-[#0F385A] hover:underline flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Auto-Score from Clinical Assessment</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Illinois $17,500 Liquid Asset Test */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                Financial Means Test
              </span>
              <span className="text-xs font-bold text-slate-500 font-mono">
                320 ILCS 70 Rule
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 mb-1 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <span>Illinois $17,500 Asset Ceiling Test</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Illinois updated the non-exempt liquid asset threshold to <strong>$17,500</strong>. Your home and one car do NOT count. Enter values below:
            </p>

            <div className="space-y-3 mb-4">
              {/* Checking & Savings */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Checking & Savings Accounts (Liquid Cash)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">$</span>
                  <input
                    type="number"
                    value={checkingSavings}
                    onChange={(e) => setCheckingSavings(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-8 pr-3.5 py-2 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Stocks/Bonds/CDs */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Stocks, Bonds, CDs, or Mutual Funds
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">$</span>
                  <input
                    type="number"
                    value={investments}
                    onChange={(e) => setInvestments(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-8 pr-3.5 py-2 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Exempt assets display */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Home className="w-3 h-3 text-emerald-600" /> Primary Residence
                  </span>
                  <span className="font-bold text-slate-800">
                    ${homeValue.toLocaleString()} (100% Exempt)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1">
                    <Car className="w-3 h-3 text-emerald-600" /> One Vehicle
                  </span>
                  <span className="font-bold text-slate-800">
                    ${carValue.toLocaleString()} (100% Exempt)
                  </span>
                </div>
              </div>
            </div>

            {/* Asset Test Result Box */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between ${
              isAssetEligible
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider block">
                  Total Countable Assets:
                </span>
                <span className="text-3xl font-black">
                  ${nonExemptAssets.toLocaleString()}
                </span>
                <span className="text-xs font-bold block mt-0.5">
                  {isAssetEligible ? (
                    <span className="text-emerald-800 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Meets Illinois $17,500 Asset Requirement
                    </span>
                  ) : (
                    <span className="text-rose-800 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-rose-600" />
                      Exceeds $17,500 by ${(nonExemptAssets - 17500).toLocaleString()}
                    </span>
                  )}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  Cap Buffer:
                </span>
                <span className={`text-base font-black ${isAssetEligible ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {isAssetEligible ? `$${(17500 - nonExemptAssets).toLocaleString()} remaining` : 'Over cap'}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Administered with Illinois HFS (Medicaid)</span>
            <a
              href="https://abe.illinois.gov"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#0F385A] hover:underline flex items-center gap-1"
            >
              Illinois ABE Portal <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>

      {/* Program Catalog Grid */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-xl font-black text-slate-900">
          Core Illinois Aging & CCP Service Offerings
        </h3>
        <p className="text-xs text-slate-500">
          Statewide statutory services covered under Community Care Program, Title III-B, and Title III-C
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0F385A] flex items-center justify-center mb-3">
                <Utensils className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                Home-Delivered Meals
              </h4>
              <p className="text-xs text-slate-600">
                Nutritious hot or frozen meals delivered to homebound older adults, accompanied by a daily in-person safety check.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 mt-3 block">
              ✓ No income test for nutrition
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center mb-3">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                Emergency Home Response (Pendant)
              </h4>
              <p className="text-xs text-slate-600">
                24/7 two-way voice emergency pendant with automatic fall detection, covered 100% under CCP.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 mt-3 block">
              ✓ 100% State Subsidized
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center mb-3">
                <Flame className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                LIHEAP & Weatherization
              </h4>
              <p className="text-xs text-slate-600">
                Direct financial credits on electric and gas utility bills, plus furnace repair and AC cooling assistance.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 mt-3 block">
              ✓ Winter & Summer Grants
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-900 flex items-center justify-center mb-3">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">
                SHIP Medicare Counseling
              </h4>
              <p className="text-xs text-slate-600">
                Senior Health Insurance Program provides free, unbiased counseling on Medicare Part D, Advantage, and Medigap.
              </p>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 mt-3 block">
              ✓ Certified State Counselors
            </span>
          </div>

        </div>
      </div>
      </>
      )}

    </div>
  );
};
