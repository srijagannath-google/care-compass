import React from 'react';
import { Phone, Eye, Volume2, Globe, Sparkles, Presentation, Scale } from 'lucide-react';

interface StatutoryTopBannerProps {
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
  textScale: 'normal' | 'large' | 'extra-large' | number;
  onChangeTextScale: (val: any) => void;
  currentLanguage: string;
  onChangeLanguage: (val: string) => void;
  onOpenVoiceAssistant?: () => void;
  onOpenStatutes?: () => void;
  isDemoGuideOpen?: boolean;
  onToggleDemoGuide?: () => void;
}

export const StatutoryTopBanner: React.FC<StatutoryTopBannerProps> = ({
  isHighContrast,
  onToggleHighContrast,
  textScale,
  onChangeTextScale,
  currentLanguage,
  onChangeLanguage,
  onOpenVoiceAssistant,
  onOpenStatutes,
  isDemoGuideOpen = false,
  onToggleDemoGuide
}) => {
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'pl', label: 'Polski' },
    { code: 'ar', label: 'العربية' },
    { code: 'zh', label: '中文' },
    { code: 'tl', label: 'Tagalog' },
    { code: 'hi', label: 'हिन्दी' }
  ];

  return (
    <div className="bg-[#0B2844] text-white px-3 sm:px-6 py-1.5 border-b border-[#1A3F63] text-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Official State Identity & Statute */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-[#0B2844] font-black text-[9px] shadow-xs shrink-0">
            IL
          </span>
          <span className="font-medium text-slate-200 truncate flex items-center gap-1.5">
            <span>State of Illinois &bull;</span>
            {onOpenStatutes ? (
              <button
                onClick={onOpenStatutes}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 border border-amber-400/40 font-bold text-[11px] transition cursor-pointer group"
                title="Open 320 ILCS 70 / Act 4509 Statutes & 4-Agency Crosswalk"
              >
                <Scale className="w-3 h-3 text-amber-400 group-hover:rotate-6 transition-transform" />
                <span>320 ILCS 70 / Act 4509</span>
                <span className="text-[10px] text-amber-200 underline ml-0.5">View Law</span>
              </button>
            ) : (
              <strong className="text-amber-300 font-semibold">320 ILCS 70 / Act 4509</strong>
            )}
          </span>
        </div>

        {/* Right: HelpLine, Accessibility & Demo Guide Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          
          {/* Senior HelpLine */}
          <div className="flex items-center gap-1 text-slate-300">
            <Phone className="w-3 h-3 text-amber-400 shrink-0" />
            <span className="hidden md:inline text-slate-400">Senior HelpLine:</span>
            <a
              href="tel:18002528966"
              className="font-bold text-amber-300 hover:text-white transition-colors"
              title="IDoA 24/7 Senior HelpLine"
            >
              1-800-252-8966
            </a>
          </div>

          <div className="h-3 w-px bg-white/20 hidden sm:block" />

          {/* Text Size Scaling */}
          <div className="hidden sm:flex items-center gap-0.5 bg-white/10 px-1.5 py-0.5 rounded-md text-[11px]">
            <span className="text-slate-400 mr-0.5">Text:</span>
            <button
              onClick={() => onChangeTextScale('normal')}
              className={`px-1 rounded font-medium transition ${
                textScale === 'normal' || textScale === 100
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
              title="Normal Text Size"
            >
              100%
            </button>
            <button
              onClick={() => onChangeTextScale('large')}
              className={`px-1 rounded font-medium transition ${
                textScale === 'large' || textScale === 125
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
              title="Large Text Size"
            >
              125%
            </button>
            <button
              onClick={() => onChangeTextScale('extra-large')}
              className={`px-1 rounded font-medium transition ${
                textScale === 'extra-large' || textScale === 150
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
              title="Extra Large Text Size"
            >
              150%
            </button>
          </div>

          {/* High Contrast Toggle */}
          <button
            onClick={onToggleHighContrast}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium transition ${
              isHighContrast
                ? 'bg-amber-400 text-slate-950 font-bold'
                : 'bg-white/10 hover:bg-white/20 text-slate-200'
            }`}
            title="Toggle High Contrast Display"
          >
            <Eye className="w-3 h-3" />
            <span className="hidden md:inline">{isHighContrast ? 'Standard' : 'Contrast'}</span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center gap-1">
            <Globe className="w-3 h-3 text-slate-400" />
            <select
              value={currentLanguage}
              onChange={(e) => onChangeLanguage(e.target.value)}
              className="bg-[#071D33] text-white text-[11px] rounded px-1.5 py-0.5 border border-[#1A3F63] focus:outline-none cursor-pointer"
              aria-label="Select Language"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          {/* Customer Demo Presenter Guide Toggle */}
          {onToggleDemoGuide && (
            <>
              <div className="h-3 w-px bg-white/20 hidden sm:block" />
              <button
                onClick={onToggleDemoGuide}
                className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition shadow-xs ${
                  isDemoGuideOpen
                    ? 'bg-amber-400 text-slate-950 ring-1 ring-amber-300'
                    : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/30'
                }`}
                title="Toggle Customer Demo Presenter Tracks & Presets"
              >
                <Presentation className="w-3 h-3" />
                <span>Demo Track</span>
                <span className={`w-1.5 h-1.5 rounded-full ${isDemoGuideOpen ? 'bg-slate-900' : 'bg-amber-400'}`} />
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
