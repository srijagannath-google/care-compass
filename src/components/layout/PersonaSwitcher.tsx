import React, { useState } from 'react';
import { Persona } from '../../types';
import { PERSONAS } from '../../data/personasData';
import { 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  MapPin, 
  Quote, 
  ShieldCheck, 
  ArrowRight,
  HeartHandshake
} from 'lucide-react';

interface PersonaSwitcherProps {
  activePersona: Persona;
  onSelectPersona: (persona: Persona) => void;
  onNavigateTab?: (tabId: string) => void;
}

export const PersonaSwitcher: React.FC<PersonaSwitcherProps> = ({
  activePersona,
  onSelectPersona,
  onNavigateTab
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-[#0F385A] to-slate-900 text-white shadow-md border-b border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        
        {/* Compact Strip Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold shadow-xs">
              <Users className="w-3.5 h-3.5" />
              <span>Persona Perspective</span>
            </span>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-300">Viewing COMPASS as:</span>
              <span className="text-sm font-bold text-amber-300 flex items-center gap-1">
                {activePersona.name}
                <span className="text-xs font-normal text-slate-300">({activePersona.role})</span>
              </span>
              <span className="hidden md:inline-flex text-[11px] items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                <MapPin className="w-3 h-3 text-amber-400" />
                {activePersona.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-300 hidden lg:inline">
              Switch perspective to test role-tailored intelligence:
            </span>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition border border-white/15"
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? 'Hide All 7 Personas' : 'Explore All 7 Personas'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

        </div>

        {/* Persona Quick Chips (Always visible horizontal scroll on mobile/tablet) */}
        <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
          {PERSONAS.map((p) => {
            const isSelected = p.id === activePersona.id;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPersona(p)}
                className={`shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm scale-102 font-bold'
                    : 'bg-white/10 hover:bg-white/15 text-slate-200 border-white/10 hover:border-white/20'
                }`}
              >
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isSelected ? 'bg-slate-950 text-amber-400' : 'bg-white/20 text-white'
                }`}>
                  {p.avatar}
                </span>
                <span className="whitespace-nowrap">{p.name.split(' ')[0]}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-slate-900/20 text-slate-950 font-medium' : 'bg-white/10 text-slate-300'
                }`}>
                  {(p.role || p.roleTitle || '').split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded Rich Details Grid */}
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pb-2 animate-in fade-in slide-in-from-top-2 duration-300">
            {PERSONAS.map((p) => {
              const isSelected = p.id === activePersona.id;
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectPersona(p)}
                  className={`p-3.5 rounded-2xl cursor-pointer transition-all border text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white text-slate-900 border-amber-400 shadow-lg ring-2 ring-amber-400/40'
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shadow-xs ${
                          isSelected ? 'bg-[#0F385A] text-white' : 'bg-white/20 text-white'
                        }`}>
                          {p.avatar}
                        </div>
                        <div>
                          <h4 className={`text-sm font-bold leading-tight ${isSelected ? 'text-[#0F385A]' : 'text-white'}`}>
                            {p.name}
                          </h4>
                          <span className={`text-[11px] font-medium block ${isSelected ? 'text-amber-800' : 'text-amber-300'}`}>
                            {p.role}
                          </span>
                        </div>
                      </div>

                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] mb-2 text-slate-400">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                      <span className={isSelected ? 'text-slate-600' : 'text-slate-300'}>
                        {p.location} • Age {p.age}
                      </span>
                    </div>

                    <p className={`text-xs line-clamp-2 mb-2 italic ${isSelected ? 'text-slate-700' : 'text-slate-300'}`}>
                      "{p.quote}"
                    </p>

                    <div className="space-y-1 mb-2.5">
                      <span className={`text-[10px] font-bold uppercase tracking-wider block ${isSelected ? 'text-slate-500' : 'text-slate-400'}`}>
                        Core Challenge:
                      </span>
                      <p className={`text-[11px] line-clamp-2 ${isSelected ? 'text-slate-700 font-medium' : 'text-slate-200'}`}>
                        {p.painPoints?.[0] || 'Care navigation support'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/20 flex items-center justify-between">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-blue-50 text-[#0F385A]' : 'bg-white/10 text-slate-200'
                    }`}>
                      {p.statutoryPrograms?.[0] || 'Community Care Program'}
                    </span>
                    <button
                      className={`text-xs font-bold inline-flex items-center gap-1 ${
                        isSelected ? 'text-[#0F385A]' : 'text-amber-400'
                      }`}
                    >
                      {isSelected ? 'Simulating' : 'Switch'} <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Highlight Banner of Currently Selected Persona's Focus */}
        <div className="mt-2.5 pt-2 border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-300 gap-2">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-white">{activePersona.name}'s Recommended Focus: </strong>
              {activePersona.statutoryPrograms?.slice(0, 3).join(' • ') || 'Community Care Program'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-amber-200/80">
              Statutory Basis: {activePersona.statutoryPrograms?.length || 0} Entitlements Available
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
