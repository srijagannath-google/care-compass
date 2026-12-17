import React, { useState } from 'react';
import { 
  FileUp, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Sparkles, 
  Download, 
  ArrowRight, 
  RefreshCw, 
  FileCheck2, 
  Scale, 
  DollarSign, 
  Activity, 
  ShieldCheck,
  Send,
  Eye
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DocumentExtractionResult, Persona } from '../../types';
import { SAMPLE_DOCUMENTS } from '../../data/sampleDocuments';
import { documentProcessor } from '../../services/documentProcessor';

interface DocumentProcessorViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  onExtractionComplete?: (result: DocumentExtractionResult) => void;
  initialSelectedSampleId?: string;
  isEmbedded?: boolean;
}

export const DocumentProcessorView: React.FC<DocumentProcessorViewProps> = ({
  activePersona,
  onNavigateTab,
  onExtractionComplete,
  initialSelectedSampleId = 'sample-1',
  isEmbedded = false
}) => {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(initialSelectedSampleId);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<string>('');
  const [extractionResult, setExtractionResult] = useState<DocumentExtractionResult | null>(null);
  const [submittedApplication, setSubmittedApplication] = useState<boolean>(false);
  const [dragOver, setDragOver] = useState<boolean>(false);

  // Sync when initialSelectedSampleId changes
  React.useEffect(() => {
    if (initialSelectedSampleId) {
      setSelectedSampleId(initialSelectedSampleId);
    }
  }, [initialSelectedSampleId]);

  const handleProcessDocument = async (docId?: string) => {
    const idToProcess = docId || selectedSampleId;
    const doc = SAMPLE_DOCUMENTS.find(d => d.id === idToProcess) || SAMPLE_DOCUMENTS[0];
    
    setIsProcessing(true);
    setSubmittedApplication(false);
    setExtractionResult(null);

    const steps = [
      'Performing multi-modal OCR & document layout segmentation...',
      'Extracting clinical metrics (DON-R score, ADLs, cognitive index)...',
      'Verifying liquid assets against Illinois $17,500 statutory ceiling...',
      'Cross-referencing 320 ILCS 70 & Community Care Program rules...',
      'Synthesizing discrepancy flags and generating pre-filled intake packet...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setProcessingStep(steps[i]);
      await new Promise(res => setTimeout(res, 500));
    }

    const result = await documentProcessor.processDocument(doc.rawText, doc.title);
    setExtractionResult(result);
    setIsProcessing(false);
    if (onExtractionComplete) {
      onExtractionComplete(result);
    }
  };

  const handleSubmitPreFilledApplication = () => {
    setSubmittedApplication(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Title & Statutory Overview (Shown when not embedded) */}
      {!isEmbedded && (
        <div className="bg-gradient-to-r from-[#0F385A] via-[#1E5B8C] to-[#0F385A] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Multi-Modal Intelligent Document Engine • 320 ILCS 70/25-25</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
              Clinical & Financial Document Dropzone
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
              Upload hospital discharge summaries, clinical Mini-Cog assessments, DD-214 military discharge records, or bank statements. COMPASS automatically parses clinical Determination of Need (DON) scores, tests asset thresholds against the Illinois <strong>$17,500 ceiling</strong>, and prepares a pre-filled CCU intake.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                <Activity className="w-4 h-4 text-amber-400" />
                <span>DON-R Threshold: ≥ 29 points</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Medicaid/CCP Asset Cap: $17,500</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
                <Scale className="w-4 h-4 text-blue-300" />
                <span>100% HIPAA & State Privacy Shielded</span>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Upload Area & Sample Selectors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Sample Documents for Instant Testing */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base mb-1 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#0F385A]" />
              <span>Pre-Loaded Illinois Test Documents</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Select any realistic document to see COMPASS's instant extraction intelligence:
            </p>

            <div className="space-y-3">
              {SAMPLE_DOCUMENTS.map((doc) => {
                const isSelected = selectedSampleId === doc.id;
                return (
                  <button
                    key={doc.id}
                    onClick={() => {
                      setSelectedSampleId(doc.id);
                      handleProcessDocument(doc.id);
                    }}
                    disabled={isProcessing}
                    className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'border-[#0F385A] bg-[#0F385A]/5 shadow-sm ring-2 ring-[#0F385A]/20'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-xs text-slate-900 leading-snug">
                        {doc.title}
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 shrink-0">
                        {doc.documentType}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1">
                      Patient/Client: <strong className="text-slate-700">{doc.clientName}</strong>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 italic">
                      {doc.source}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Current persona: <strong>{activePersona.name}</strong></span>
            <span className="text-amber-800 font-semibold">Simulated OCR Ready</span>
          </div>
        </div>

        {/* Middle/Right: Interactive Dropzone & Extraction Results */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Dropzone Container */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleProcessDocument();
            }}
            className={`bg-white rounded-3xl p-8 border-2 border-dashed transition-all text-center flex flex-col items-center justify-center min-h-[260px] ${
              dragOver
                ? 'border-[#0F385A] bg-blue-50/50 scale-[1.01]'
                : 'border-slate-300 hover:border-[#0F385A]/60 bg-slate-50/50'
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-[#0F385A]/10 text-[#0F385A] flex items-center justify-center mb-3">
              <FileUp className="w-8 h-8" />
            </div>

            <h3 className="text-base font-bold text-slate-900 mb-1">
              Drag & Drop Medical Summary, DD-214, or Bank Records
            </h3>
            <p className="text-xs text-slate-500 max-w-md mb-4">
              Supports PDF, PNG, JPG, or Scanned TIFF. AI parses text, checks DON scores, and reconciles state Medicaid rules.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => handleProcessDocument()}
                disabled={isProcessing}
                className="px-5 py-2.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold flex items-center gap-2 shadow-md transition disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                    <span>Processing Document...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Analyze Selected Test Document</span>
                  </>
                )}
              </button>

              <label className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer transition">
                <span>Browse Local Files</span>
                <input
                  type="file"
                  className="sr-only"
                  onChange={() => handleProcessDocument()}
                />
              </label>
            </div>

            {/* In-Flight Step Progress */}
            {isProcessing && (
              <div className="mt-6 w-full max-w-md bg-white border border-blue-200 rounded-2xl p-4 shadow-sm animate-pulse">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F385A] mb-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Agent Processing Pipeline</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
                  <div className="bg-[#0F385A] h-full w-3/4 animate-[pulse_1s_ease-in-out_infinite]" />
                </div>
                <p className="text-[11px] text-slate-600 font-medium">
                  {processingStep}
                </p>
              </div>
            )}
          </div>

          {/* Results Display */}
          {extractionResult && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
              
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Extraction Verified
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Doc #{extractionResult.documentId}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">
                    {extractionResult.fileName}
                  </h3>
                </div>

                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-500 block">AI Confidence Score</span>
                  <span className="text-xl font-black text-[#0F385A]">
                    {Math.round(extractionResult.confidenceScore * 100)}%
                  </span>
                </div>
              </div>

              {/* Clinical & Financial Score Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Clinical Card: DON-R Score & Functional Needs */}
                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F385A] uppercase tracking-wider flex items-center gap-1.5">
                      <Activity className="w-4 h-4" /> Determination of Need (DON-R)
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#0F385A] border border-blue-200">
                      Standard: ≥ 29
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-[#0F385A]">
                      {extractionResult.clinicalMetrics?.donScore !== null && extractionResult.clinicalMetrics?.donScore !== undefined
                        ? extractionResult.clinicalMetrics.donScore
                        : 'N/A'}
                    </span>
                    <span className="text-xs font-medium text-slate-600">
                      {extractionResult.clinicalMetrics?.donScore !== null && extractionResult.clinicalMetrics?.donScore !== undefined && extractionResult.clinicalMetrics.donScore >= 29 ? (
                        <strong className="text-emerald-700">✓ Eligible for CCP In-Home Care</strong>
                      ) : (
                        <span className="text-slate-500">Document focuses on financial or non-clinical metrics</span>
                      )}
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1">
                    <div>
                      <strong>Impairments Identified: </strong>
                      {extractionResult.clinicalMetrics?.adlDeficits?.join(', ') || 'None noted'}
                    </div>
                    {extractionResult.clinicalMetrics?.cognitiveScore && (
                      <div>
                        <strong>Cognitive Metric: </strong>
                        {extractionResult.clinicalMetrics.cognitiveScore}
                      </div>
                    )}
                  </div>
                </div>

                {/* Financial Card: Asset Ceiling Check ($17,500) */}
                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-amber-600" /> Liquid Asset Ceiling Test
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-amber-900 border border-amber-300">
                      Cap: $17,500
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-amber-950">
                      {extractionResult.financialMetrics?.liquidAssets !== null && extractionResult.financialMetrics?.liquidAssets !== undefined
                        ? `$${extractionResult.financialMetrics.liquidAssets.toLocaleString()}`
                        : 'Exempt/Unstated'}
                    </span>
                    <span className="text-xs font-medium">
                      {extractionResult.financialMetrics?.isMedicaidEligibleAssetWise ? (
                        <strong className="text-emerald-700">✓ Below $17,500 Asset Cap</strong>
                      ) : (
                        <strong className="text-rose-700">⚠️ Asset Cap Exceeded</strong>
                      )}
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 space-y-1">
                    <div>
                      <strong>Monthly Income: </strong>
                      {extractionResult.financialMetrics?.monthlyIncome
                        ? `$${extractionResult.financialMetrics.monthlyIncome.toLocaleString()}/mo`
                        : 'Unverified'}
                    </div>
                    <div>
                      <strong>Exempt Assets Note: </strong>
                      Primary residence & 1 personal vehicle fully exempt under 320 ILCS 70.
                    </div>
                  </div>
                </div>

              </div>

              {/* Flags / Discrepancies */}
              {(extractionResult.flags?.length ?? 0) > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                  <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Discrepancy / Risk Flags Detected</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-rose-800">
                    {(extractionResult.flags || []).map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-600 font-bold">•</span>
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Eligible Statutory Programs */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                  Statutory Entitlements Pre-Qualified:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(extractionResult.statutoryProgramsQualified || []).map((prog, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#0F385A] hover:text-white transition text-xs font-semibold text-slate-800 border border-slate-200 flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{prog}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar: Submit or Export */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => alert(`Pre-filled Intake Packet JSON:\n\n${JSON.stringify(extractionResult.prefilledApplicationData, null, 2)}`)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 transition"
                >
                  <Eye className="w-4 h-4 text-slate-600" />
                  <span>Inspect Pre-Filled ABE Packet</span>
                </button>

                <div className="flex items-center gap-2">
                  {submittedApplication ? (
                    <div className="px-4 py-2.5 rounded-xl bg-emerald-100 text-emerald-900 text-xs font-bold flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-700" />
                      <span>Transmitted to Regional CCU (#CCU-9842)</span>
                    </div>
                  ) : (
                    <button
                      onClick={handleSubmitPreFilledApplication}
                      className="px-5 py-2.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold flex items-center gap-2 shadow-md hover:scale-102 transition"
                    >
                      <Send className="w-4 h-4 text-amber-300" />
                      <span>1-Click Transmit Pre-Filled Application to CCU</span>
                    </button>
                  )}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};
