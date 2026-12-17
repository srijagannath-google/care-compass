import React, { useState, useRef, useEffect } from 'react';
import { 
  Compass, 
  PhoneCall, 
  ShieldAlert, 
  Bell, 
  Mic, 
  UserCheck, 
  ChevronDown, 
  LifeBuoy, 
  Building2, 
  HeartHandshake, 
  Sparkles, 
  MapPin, 
  Check, 
  Users, 
  X,
  Presentation
} from 'lucide-react';
import { Persona } from '../../types';
import { PERSONAS } from '../../data/personasData';
import { PortalMode } from './NavigationTabs';

interface CompassHeaderProps {
  activePersona: Persona;
  onSelectPersona: (persona: Persona) => void;
  portalMode: PortalMode;
  onPortalModeChange: (mode: PortalMode) => void;
  unreadAlertCount: number;
  onOpenNotifications: () => void;
  onOpenVoiceAssistant: () => void;
  onOpenDocAi?: () => void;
  onOpenStatutes?: () => void;
  onToggleDemoGuide?: () => void;
}

export const CompassHeader: React.FC<CompassHeaderProps> = ({
  activePersona,
  onSelectPersona,
  portalMode,
  onPortalModeChange,
  unreadAlertCount,
  onOpenNotifications,
  onOpenVoiceAssistant,
  onOpenDocAi,
  onOpenStatutes,
  onToggleDemoGuide
}) => {
  const [isPersonaMenuOpen, setIsPersonaMenuOpen] = useState(false);
  const [isCrisisMenuOpen, setIsCrisisMenuOpen] = useState(false);

  const personaRef = useRef<HTMLDivElement>(null);
  const crisisRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (personaRef.current && !personaRef.current.contains(event.target as Node)) {
        setIsPersonaMenuOpen(false);
      }
      if (crisisRef.current && !crisisRef.current.contains(event.target as Node)) {
        setIsCrisisMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 shadow-xs sticky top-0 z-30 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Left: Brand Identity */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0F385A] to-[#1E5B8C] flex items-center justify-center text-white shadow-xs ring-1 ring-[#0F385A]/15">
                <Compass className="w-5 h-5 sm:w-5.5 sm:h-5.5 animate-[spin_60s_linear_infinite]" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" title="System Operational" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black tracking-tight text-[#0F385A] leading-none">
                  COMPASS
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  Illinois
                </span>
              </div>
              <p className="text-[10px] text-slate-500 hidden md:block leading-tight mt-0.5">
                Dept. on Aging &bull; 320 ILCS 70
              </p>
            </div>
          </div>

          {/* Center: 3 Primary Role Portals (Segmented Navigation) */}
          <nav aria-label="Role Portals" className="hidden md:flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            
            {/* 1. State Agency */}
            <button
              onClick={() => onPortalModeChange('agency')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                portalMode === 'agency'
                  ? 'bg-purple-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Building2 className={`w-3.5 h-3.5 ${portalMode === 'agency' ? 'text-purple-300' : 'text-purple-600'}`} />
              <span>State Agency</span>
            </button>

            {/* 2. Family Caregiver */}
            <button
              onClick={() => onPortalModeChange('caregiver')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                portalMode === 'caregiver'
                  ? 'bg-emerald-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <HeartHandshake className={`w-3.5 h-3.5 ${portalMode === 'caregiver' ? 'text-emerald-300' : 'text-emerald-600'}`} />
              <span>Caregivers & Family</span>
            </button>

            {/* 3. Seniors & Independence */}
            <button
              onClick={() => onPortalModeChange('senior_veteran')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                portalMode === 'senior_veteran'
                  ? 'bg-[#0F385A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
              title="Portal for Seniors, Veterans & Independent Living Services"
            >
              <Sparkles className={`w-3.5 h-3.5 ${portalMode === 'senior_veteran' ? 'text-amber-300' : 'text-blue-600'}`} />
              <span>Seniors & Independence</span>
            </button>
          </nav>

          {/* Right: Actions, Crisis Menu, Voice, Notifications & Persona Profile */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Crisis Lines Quick Dropdown */}
            <div className="relative" ref={crisisRef}>
              <button
                onClick={() => setIsCrisisMenuOpen(!isCrisisMenuOpen)}
                className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition border border-slate-200"
                title="Immediate 24/7 Crisis & Emergency Assistance"
                aria-expanded={isCrisisMenuOpen}
              >
                <LifeBuoy className="w-3.5 h-3.5 text-rose-600" />
                <span className="hidden lg:inline">Crisis Lines</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isCrisisMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-2.5 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      24/7 Toll-Free Hotlines
                    </span>
                    <button 
                      onClick={() => setIsCrisisMenuOpen(false)}
                      className="text-slate-400 hover:text-slate-600 p-0.5 rounded"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <a 
                    href="tel:18002528966"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-emerald-50 transition group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                      <PhoneCall className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-900">
                        Senior HelpLine
                      </div>
                      <div className="text-[11px] font-semibold text-emerald-700">1-800-252-8966</div>
                      <div className="text-[10px] text-slate-500">IDoA Information & Care Coordination</div>
                    </div>
                  </a>

                  <a 
                    href="tel:18668001409"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldAlert className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-rose-900">
                        Adult Protective Services
                      </div>
                      <div className="text-[11px] font-semibold text-rose-700">1-866-800-1409</div>
                      <div className="text-[10px] text-slate-500">Report abuse, neglect, or exploitation</div>
                    </div>
                  </a>

                  <a 
                    href="tel:988"
                    className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-blue-50 transition group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-bold text-xs">988</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-blue-900">
                        Suicide & Crisis Lifeline
                      </div>
                      <div className="text-[11px] font-semibold text-blue-700">Dial 988</div>
                      <div className="text-[10px] text-slate-500">Free, confidential 24/7 mental health aid</div>
                    </div>
                  </a>
                </div>
              )}
            </div>


            {/* Voice Assistant Trigger */}
            <button
              onClick={onOpenVoiceAssistant}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300/80 transition flex items-center gap-1.5"
              title="Voice Guidance for Seniors & Visual Impairment"
              aria-label="Open Voice Assistant"
            >
              <Mic className="w-3.5 h-3.5 text-amber-800" />
              <span className="hidden sm:inline text-xs font-bold text-amber-950">Voice</span>
            </button>

            {/* Notification Center Trigger */}
            <button
              onClick={onOpenNotifications}
              className="relative p-1.5 sm:p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              aria-label={`View notifications (${unreadAlertCount} unread)`}
              title="Proactive Alerts & Statutory Reminders"
            >
              <Bell className="w-4 h-4 text-slate-700" />
              {unreadAlertCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-black text-[9px] min-w-[16px] h-4 rounded-full flex items-center justify-center px-0.5 shadow-xs">
                  {unreadAlertCount}
                </span>
              )}
            </button>

            {/* Persona Switcher Popover Dropdown */}
            <div className="relative" ref={personaRef}>
              <button
                onClick={() => setIsPersonaMenuOpen(!isPersonaMenuOpen)}
                className="flex items-center gap-1.5 sm:gap-2 pl-1.5 pr-2 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 transition group text-left"
                title="Switch Persona Perspective"
                aria-expanded={isPersonaMenuOpen}
              >
                <div className="w-7 h-7 rounded-lg bg-[#0F385A] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                  {activePersona.avatar || activePersona.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="hidden sm:block leading-tight">
                  <div className="text-xs font-bold text-slate-900 truncate max-w-[100px] lg:max-w-[130px]">
                    {activePersona.name}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate max-w-[100px] lg:max-w-[130px]">
                    {activePersona.role || activePersona.roleTitle}
                  </div>
                </div>
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-slate-700 transition" />
              </button>

              {/* Persona Popover Menu */}
              {isPersonaMenuOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#0F385A]" />
                      <span className="text-xs font-bold text-slate-800">
                        Switch Persona Perspective
                      </span>
                    </div>
                    <button 
                      onClick={() => setIsPersonaMenuOpen(false)}
                      className="text-slate-400 hover:text-slate-600 p-0.5 rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Active Persona Banner */}
                  <div className="p-2.5 rounded-xl bg-blue-50/70 border border-blue-100 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#0F385A] text-white text-[11px] font-bold flex items-center justify-center">
                        {activePersona.avatar || 'IL'}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          Currently viewing as {activePersona.name}
                        </div>
                        <div className="text-[10px] text-slate-600 truncate flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-slate-400" />
                          <span>{activePersona.location}</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold shrink-0">
                        Active
                      </span>
                    </div>
                    {activePersona.statutoryPrograms && (
                      <div className="text-[10px] text-slate-600 mt-1.5 pt-1.5 border-t border-blue-100/60 flex items-center gap-1">
                        <span className="font-semibold text-slate-800">Entitlements:</span>
                        <span className="truncate">{activePersona.statutoryPrograms.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Persona Selection List */}
                  <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
                    {PERSONAS.map((p) => {
                      const isSelected = p.id === activePersona.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            onSelectPersona(p);
                            setIsPersonaMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition ${
                            isSelected
                              ? 'bg-amber-50 border border-amber-300/80'
                              : 'hover:bg-slate-50 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                              isSelected ? 'bg-amber-400 text-slate-950 font-black' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {p.avatar || p.name.substring(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 truncate">
                                {p.name}
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                {p.role || p.roleTitle}
                              </div>
                            </div>
                          </div>

                          {isSelected ? (
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-medium px-1.5 py-0.5 rounded bg-slate-100">
                              Select
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Customer Demo Quick Launcher */}
                  {onToggleDemoGuide && (
                    <div className="pt-2 mt-2 border-t border-slate-100">
                      <button
                        onClick={() => {
                          setIsPersonaMenuOpen(false);
                          onToggleDemoGuide();
                        }}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs"
                      >
                        <Presentation className="w-3.5 h-3.5 text-amber-400" />
                        <span>Open Customer Demo Talk Tracks</span>
                      </button>
                    </div>
                  )}

                </div>
              )}
            </div>

          </div>

        </div>

        {/* Mobile View: Portal Tabs Row for small screens */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-100 gap-1">
          <button
            onClick={() => onPortalModeChange('agency')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
              portalMode === 'agency'
                ? 'bg-purple-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Agency</span>
          </button>
          <button
            onClick={() => onPortalModeChange('caregiver')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
              portalMode === 'caregiver'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Caregiver</span>
          </button>
          <button
            onClick={() => onPortalModeChange('senior_veteran')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition ${
              portalMode === 'senior_veteran'
                ? 'bg-[#0F385A] text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Seniors</span>
          </button>
        </div>

      </div>
    </header>
  );
};
