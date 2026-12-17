import React, { useEffect } from 'react';
import { X, Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import { Persona, DocumentExtractionResult } from '../../types';
import { DocumentProcessorView } from './DocumentProcessorView';

interface DocumentProcessorModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  initialSampleId?: string;
  onExtractionComplete?: (result: DocumentExtractionResult) => void;
}

export const DocumentProcessorModal: React.FC<DocumentProcessorModalProps> = ({
  isOpen,
  onClose,
  activePersona,
  onNavigateTab,
  initialSampleId = 'sample-1',
  onExtractionComplete
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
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

      {/* Modal Container */}
      <div 
        className="relative bg-slate-50 w-full max-w-6xl rounded-3xl shadow-2xl border border-slate-300 overflow-hidden z-10 flex flex-col max-h-[92vh] animate-in zoom-in-95 fade-in duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-doc-ai-title"
      >
        {/* Sticky Header */}
        <div className="bg-[#0F385A] text-white px-5 sm:px-8 py-4 flex items-center justify-between border-b border-[#1E5B8C] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 id="modal-doc-ai-title" className="text-base sm:text-lg font-black tracking-tight">
                  Multi-Modal Intelligent Document Engine
                </h2>
                <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  320 ILCS 70/25-25
                </span>
              </div>
              <p className="text-xs text-slate-200 hidden sm:block">
                Instant 60-second clinical DON score extraction & $17,500 Medicaid asset verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-300 hidden md:inline">
              Testing for: <strong className="text-white">{activePersona.name}</strong>
            </span>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition border border-white/20 shadow-xs"
              aria-label="Close Document Intake"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6 flex-1">
          <DocumentProcessorView
            activePersona={activePersona}
            onNavigateTab={onNavigateTab}
            onExtractionComplete={onExtractionComplete}
            initialSelectedSampleId={initialSampleId}
            isEmbedded={true}
          />
        </div>

        {/* Modal Footer */}
        <div className="bg-white border-t border-slate-200 px-6 py-3.5 flex items-center justify-between shrink-0 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Multi-Modal OCR & Statutory Crosswalk verified against Illinois CCU Standards</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition shadow-xs"
          >
            Done / Close Studio
          </button>
        </div>

      </div>
    </div>
  );
};
