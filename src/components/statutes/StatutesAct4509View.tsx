import React, { useState } from 'react';
import { 
  Scale, 
  BookOpen, 
  CheckCircle2, 
  ExternalLink, 
  Search, 
  Building2, 
  ShieldCheck, 
  FileText,
  ChevronDown,
  ChevronUp,
  Layers,
  ArrowRight
} from 'lucide-react';
import { ACT_4509_STATUTE, INTER_AGENCY_MATRIX } from '../../data/statutesData';

export const StatutesAct4509View: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSection, setExpandedSection] = useState<string | null>('25-1');

  const filteredSections = ACT_4509_STATUTE.sections.filter(sec => 
    sec.sectionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sec.fullText.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sec.keyTakeaways.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#0F385A] to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
            <Scale className="w-3.5 h-3.5" />
            <span>Official Illinois Compiled Statutes • Chapter 31 / Aging</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            320 ILCS 70 / Act 4509 Statutory Grounding
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
            COMPASS is architected to fulfill the legislative mandates of the <strong>Illinois Caregiver Assistance and Resource Portal Act</strong> (P.A. 103-588 & P.A. 104-417). Every feature, calculator, and proactive alert maps directly to state law.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <a
              href="https://www.ilga.gov/Legislation/ILCS/Articles?ActID=4509&ChapterID=31&Chapter=AGING&MajorTopic=HUMAN%20NEEDS"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 font-bold px-3 py-1.5 rounded-xl hover:bg-amber-300 transition shadow-xs"
            >
              <span>View On ILGA.gov General Assembly</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Full Statutory Codification</span>
            </span>
          </div>
        </div>
      </div>

      {/* Inter-Agency Crosswalk Matrix */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-100 text-[#0F385A]">
            Sec. 25-10 Interoperability Mandate
          </span>
          <h3 className="text-xl font-black text-slate-900 mt-2">
            Illinois Inter-Agency Responsibility Matrix
          </h3>
          <p className="text-xs text-slate-500">
            COMPASS unifies 4 distinct cabinet agencies into a single synchronized data fabric
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {INTER_AGENCY_MATRIX.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                  {item.agency}
                </span>
                <h4 className="font-bold text-sm text-slate-900 mt-2 mb-1">
                  {item.role}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {item.compassIntegration}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200 text-[11px] font-semibold text-[#0F385A]">
                Key Policy: {item.statutoryFocus}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Act 4509 Search & Sections Accordion */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#0F385A]" />
              <span>Statutory Provisions (320 ILCS 70)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Explore individual sections enacted by the Illinois General Assembly
            </p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search sections or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-[#0F385A] focus:outline-none w-64"
            />
          </div>
        </div>

        <div className="space-y-3">
          {filteredSections.map((sec) => {
            const isExpanded = expandedSection === sec.sectionNumber;
            return (
              <div
                key={sec.sectionNumber}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-slate-50/50"
              >
                <button
                  onClick={() => setExpandedSection(isExpanded ? null : sec.sectionNumber)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-slate-100/60 transition gap-4"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-16 sm:w-20 font-mono font-bold text-xs text-[#0F385A] px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-center shrink-0">
                      Sec. {sec.sectionNumber}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">
                        {sec.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {sec.keyTakeaways[0]}
                      </p>
                    </div>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-5 pt-0 bg-white border-t border-slate-200/60 space-y-4 animate-in fade-in duration-200">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-mono leading-relaxed mt-4">
                      "{sec.fullText}"
                    </div>

                    <div>
                      <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        How COMPASS Enforces This Mandate:
                      </h5>
                      <ul className="space-y-1.5">
                        {(sec.keyTakeaways || []).map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
