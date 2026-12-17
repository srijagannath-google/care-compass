import React, { useEffect } from 'react';
import { X, Scale, ExternalLink, ShieldCheck } from 'lucide-react';
import { StatutesAct4509View } from './StatutesAct4509View';

interface StatutesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StatutesDrawer: React.FC<StatutesDrawerProps> = ({
  isOpen,
  onClose
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal / Slide-Over Card */}
      <div 
        className="relative bg-slate-50 w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-300 overflow-hidden z-10 flex flex-col max-h-[92vh] animate-in zoom-in-95 fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="statutes-modal-title"
      >
        {/* Sticky Header */}
        <div className="bg-[#0B2844] text-white px-5 sm:px-8 py-4 flex items-center justify-between border-b border-[#1A3F63] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="statutes-modal-title" className="text-base sm:text-lg font-black tracking-tight">
                  State of Illinois Statutory Codification
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  320 ILCS 70 / Act 4509
                </span>
              </div>
              <p className="text-xs text-slate-300 hidden sm:block">
                Illinois Caregiver Assistance and Resource Portal Act & 4-Agency Responsibility Matrix
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.ilga.gov/Legislation/ILCS/Articles?ActID=4509&ChapterID=31&Chapter=AGING&MajorTopic=HUMAN%20NEEDS"
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 border border-white/15 transition"
            >
              <span>ILGA.gov</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition border border-white/20 shadow-xs"
              aria-label="Close Statutory Mandates"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable View Content */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6 flex-1">
          <StatutesAct4509View />
        </div>

        {/* Modal Footer */}
        <div className="bg-white border-t border-slate-200 px-6 py-3.5 flex items-center justify-between shrink-0 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Enacted by the Illinois General Assembly • P.A. 103-588 & P.A. 104-417</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition shadow-xs"
          >
            Close Statutory Guide
          </button>
        </div>

      </div>
    </div>
  );
};
