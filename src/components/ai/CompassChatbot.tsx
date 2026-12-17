import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  X, 
  Minimize2, 
  Maximize2, 
  ChevronRight, 
  ChevronDown,
  ShieldCheck, 
  ExternalLink, 
  HelpCircle,
  Cpu,
  Layers,
  Scale,
  ArrowRight,
  User,
  Check,
  Search,
  MapPin
} from 'lucide-react';
import { ChatMessage, Persona } from '../../types';
import { agentService } from '../../services/agentService';
import { PERSONAS } from '../../data/personasData';

interface CompassChatbotProps {
  activePersona: Persona;
  activeTab?: string;
  onSelectPersona?: (persona: Persona) => void;
  onNavigateTab: (tabId: string) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export const CompassChatbot: React.FC<CompassChatbotProps> = ({
  activePersona,
  activeTab = 'caregiver',
  onSelectPersona,
  onNavigateTab,
  isOpen,
  onToggleOpen
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPlainLanguage, setIsPlainLanguage] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [isPersonaMenuOpen, setIsPersonaMenuOpen] = useState(false);
  const [activePromptCategory, setActivePromptCategory] = useState<'persona' | 'tab' | 'providers' | 'statutes'>('persona');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const personaMenuRef = useRef<HTMLDivElement>(null);

  // Initialize or reset chat on persona change
  useEffect(() => {
    agentService.setPersona(activePersona);
    setMessages(agentService.getHistory());
  }, [activePersona]);

  // Keep plain language synchronized with agentService
  useEffect(() => {
    agentService.setPlainLanguage(isPlainLanguage);
  }, [isPlainLanguage]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, activeTool, isOpen]);

  // Close persona dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (personaMenuRef.current && !personaMenuRef.current.contains(event.target as Node)) {
        setIsPersonaMenuOpen(false);
      }
    };
    if (isPersonaMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isPersonaMenuOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isTyping) return;

    setInputText('');
    setIsTyping(true);

    // Simulate agent tool-calling step for visual intelligence
    const textLower = text.toLowerCase();
    if (textLower.includes('provider') || textLower.includes('directory') || textLower.includes('facility') || textLower.includes('day care') || textLower.includes('bed') || textLower.includes('slot')) {
      setActiveTool('Querying Illinois Respite & Adult Day Provider Registry (320 ILCS 70/25-20)...');
    } else if (textLower.includes('respite') || textLower.includes('voucher')) {
      setActiveTool('Querying 320 ILCS 70/25-20 Respite Grant Ledger...');
    } else if (textLower.includes('don') || textLower.includes('score') || textLower.includes('points')) {
      setActiveTool('Calculating Determination of Need (DON-R) Eligibility Matrix...');
    } else if (textLower.includes('asset') || textLower.includes('medicaid') || textLower.includes('17,500')) {
      setActiveTool('Verifying HFS/IDoA Liquid Asset Ceiling ($17,500 statutory cap)...');
    } else if (textLower.includes('veteran') || textLower.includes('va') || textLower.includes('ramp')) {
      setActiveTool('Cross-referencing IDVA P.A. 103-0621 & VA Aid and Attendance rules...');
    } else if (textLower.includes('caseload') || textLower.includes('ratio') || textLower.includes('triage')) {
      setActiveTool('Auditing CCU 1:35 caseload ratios and prioritization queue (320 ILCS 70/25-35)...');
    } else if (textLower.includes('equipment') || textLower.includes('dme') || textLower.includes('wheelchair')) {
      setActiveTool('Scanning Regional DME Lending Closet Inventory across Illinois...');
    } else {
      setActiveTool('Synthesizing Illinois Department on Aging statutory guidelines...');
    }

    try {
      const response = await agentService.sendMessage(text);
      setActiveTool(null);
      setMessages([...agentService.getHistory()]);
      setIsTyping(false);
    } catch (err) {
      console.error(err);
      setActiveTool(null);
      setIsTyping(false);
    }
  };

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis is not supported on this browser.');
    }
  };

  const handleReset = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    agentService.resetHistory();
    setMessages(agentService.getHistory());
  };

  // 1. Persona-specific seed questions
  const personaStarters: Record<string, string[]> = {
    elena: [
      'Find licensed adult day care and respite providers in Cook County with open slots',
      'How do I claim the $1,500 emergency respite voucher for my mom?',
      'Take the 3-minute Zarit caregiver burnout & strain screener',
      'Does our family home count against my mom’s Medicaid eligibility?',
      'Can family members get paid as caregivers under Illinois CCP?'
    ],
    brenda: [
      'What financial support does Illinois have for grandparents raising grandkids?',
      'How do I get legal guardianship assistance through IDoA Kinship Navigator?',
      'Can I get food assistance and school supplies grants in Cook County?',
      'Find after-school care and youth respite programs near me',
      'What are the eligibility guidelines under Public Act 102-0498?'
    ],
    arthur: [
      'Can the state pay to build a wheelchair ramp at my home in Pope County?',
      'Can I get hot meals delivered to my house through the Community Care Program?',
      'What is the asset limit to qualify for home care assistance?',
      'How does the Southern Illinois assistive medical equipment loan closet work?',
      'Connect me with Shawnee Health CCU for an in-home DON-R evaluation'
    ],
    marcus: [
      'Can my father get both VA Aid & Attendance and Illinois CCP?',
      'How does Public Act 103-0621 waive building permit fees for his wheelchair ramp?',
      'Are there available beds in Illinois State Veterans Homes right now?',
      'Find IDVA accredited service officers in Cook County',
      'What in-home chore assistance is covered for disabled veterans?'
    ],
    david: [
      'How can I get an expedited 24-hour CCP assessment before hospital discharge?',
      'What DON-R score is required to authorize in-home personal assistance?',
      'Can COMPASS generate a pre-filled intake packet from medical notes?',
      'Find adult day care facilities with immediate bed capacity in Chicago',
      'What are post-acute discharge protocols under 320 ILCS 70/25-35?'
    ],
    sarah: [
      'Explain the $17,500 liquid asset rule change under 320 ILCS 70.',
      'How do I log a fast DON-R scoring for a client needing urgent chore services?',
      'What are the redetermination countdown rules for CCP clients?',
      'How does the statewide caseload triage work when ratios exceed 1:35?',
      'Show pending re-assessments and auto-flagged high risk cases'
    ],
    ticarol: [
      'Show me the service desert telemetry for Southern Illinois and East St. Louis.',
      'What is the current state-wide caseworker caseload ratio versus our target?',
      'What 1-click operational interventions can we dispatch for winter freeze warnings?',
      'Analyze unmet provider capacity and adult day slot deficits statewide',
      'Review legislative compliance metrics for Public Act 103-588'
    ]
  };

  // 2. Tab/Page-specific seed questions
  const tabStarters: Record<string, string[]> = {
    dashboard: [
      'What is our current statewide caseworker caseload ratio and triage backlog?',
      'Show me the service desert telemetry for Southern Illinois and East St. Louis',
      'What emergency dispatch protocols exist for winter freeze alerts?',
      'Review Illinois Community Care Program (CCP) expenditure and DON-R stats'
    ],
    caregiver: [
      'Find licensed adult day care and respite providers with open slots',
      'How do I claim the $1,500 emergency caregiver respite voucher?',
      'Take the 3-minute Zarit caregiver burnout & strain screener',
      'Can family members get paid as caregivers under Illinois CCP?',
      'How do I verify if my loved one qualifies under the $17,500 asset limit?'
    ],
    senior: [
      'Can the state pay to build a wheelchair ramp at my home in Pope County?',
      'Can I get hot meals delivered to my house through the Community Care Program?',
      'How does the assistive medical equipment (DME) loan closet work?',
      'What DON-R score is required for in-home housekeeping and personal care?'
    ],
    community: [
      'What state support is available for grandparents raising grandchildren?',
      'How do I access legal guardianship help through the Kinship Navigator?',
      'Where are local senior nutrition centers and food delivery programs?',
      'How do I contact my local Area Agency on Aging (AAA) office?'
    ],
    veterans: [
      'How does Public Act 103-0621 waive building permit fees for veteran ramps?',
      'Can a veteran receive both VA Aid & Attendance and Illinois CCP benefits?',
      'Check bed capacity across the five Illinois State Veterans Homes',
      'Find an accredited IDVA Veterans Service Officer near me'
    ]
  };

  // 3. Provider Search Starters
  const providerStarters: string[] = [
    'Find adult day centers in Cook County with open slots',
    'Search memory care respite providers accepting Medicaid CCP',
    'Find in-home care agencies in Sangamon County',
    'Show providers with emergency 24-hour respite availability',
    'Which providers offer specialized dementia care in Southern Illinois?'
  ];

  // 4. Statutory & Regulatory Starters
  const statuteStarters: string[] = [
    'Explain 320 ILCS 70 and the Illinois Act on Aging',
    'What is the $17,500 liquid asset cap under Illinois Medicaid CCP?',
    'What is the statutory DON-R threshold for nursing home deflection?',
    'How does Public Act 103-0621 waive municipal permit fees?',
    'What does Public Act 103-588 mandate for the Caregiver Portal?'
  ];

  const getTabLabel = (tab?: string) => {
    switch (tab) {
      case 'dashboard': return 'State Agency Command';
      case 'caregiver': return 'Caregiver Portal';
      case 'senior': return 'Seniors & Independence';
      case 'community': return 'Community Hub';
      case 'veterans': return 'Veterans Care';
      default: return 'Current Page';
    }
  };

  // Determine current active starters based on category
  let currentStarters: string[] = [];
  if (activePromptCategory === 'persona') {
    currentStarters = personaStarters[activePersona.id] || personaStarters.elena;
  } else if (activePromptCategory === 'tab') {
    currentStarters = (activeTab && tabStarters[activeTab]) || tabStarters.caregiver;
  } else if (activePromptCategory === 'providers') {
    currentStarters = providerStarters;
  } else if (activePromptCategory === 'statutes') {
    currentStarters = statuteStarters;
  }

  const personaFirstName = activePersona.name.split(' ')[0];

  if (!isOpen) {
    return (
      <button
        onClick={onToggleOpen}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#0F385A] to-[#1E5B8C] text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-amber-400 group cursor-pointer"
        aria-label="Open COMPASS AI Navigator"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-amber-300 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
        </div>
        <div className="text-left">
          <div className="text-xs font-bold leading-tight flex items-center gap-1">
            <span>COMPASS AI</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-black">
              24/7
            </span>
          </div>
          <span className="text-[10px] text-slate-200">Ask statutory questions</span>
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-[94vw] sm:w-[500px] h-[670px] max-h-[88vh] bg-white rounded-3xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {/* Primary Header */}
      <div className="bg-[#0F385A] text-white px-4 py-3 flex items-center justify-between border-b border-blue-900 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-sm tracking-tight">COMPASS Intelligent Assistant</h3>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-white/15 text-amber-300">
                Act 4509
              </span>
            </div>
            <p className="text-[11px] text-slate-300 flex items-center gap-1">
              Grounded in Illinois Law (320 ILCS 70) • Available 24/7
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate-300">
          <button
            onClick={handleReset}
            className="p-1.5 hover:bg-white/10 rounded-lg transition cursor-pointer"
            title="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleOpen}
            className="p-1.5 hover:bg-white/10 rounded-lg transition cursor-pointer"
            title="Close chatbot"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Persona Context & Page Sub-Header */}
      <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center justify-between text-xs shrink-0">
        <div className="relative" ref={personaMenuRef}>
          <button
            onClick={() => setIsPersonaMenuOpen(!isPersonaMenuOpen)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-[#0F385A] bg-white border border-slate-300 rounded-lg px-2.5 py-1 shadow-2xs hover:border-[#0F385A] transition cursor-pointer"
            title="Switch demo persona context"
          >
            <User className="w-3.5 h-3.5 text-[#0F385A]" />
            <span className="truncate max-w-[140px] sm:max-w-[200px]">
              {activePersona.name} ({activePersona.roleTitle})
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {/* Persona Switcher Dropdown */}
          {isPersonaMenuOpen && onSelectPersona && (
            <div className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Switch Persona Context
              </div>
              <div className="max-h-60 overflow-y-auto">
                {PERSONAS.map((p) => {
                  const isSelected = p.id === activePersona.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectPersona(p);
                        setIsPersonaMenuOpen(false);
                        setActivePromptCategory('persona');
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-50 transition cursor-pointer ${
                        isSelected ? 'bg-blue-50/70 font-bold text-[#0F385A]' : 'text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span>{p.name}</span>
                          <span className="text-[10px] font-normal text-slate-500">({p.roleTitle})</span>
                        </div>
                        <div className="text-[10px] text-slate-600 truncate max-w-[180px]">
                          {p.location}
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#0F385A] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
          <MapPin className="w-3 h-3 text-amber-600" />
          <span className="hidden sm:inline">Page:</span>
          <span className="font-semibold text-slate-700">{getTabLabel(activeTab)}</span>
        </div>
      </div>

      {/* 6th-Grade Policy Simplifier Toggle Bar */}
      <div className="bg-amber-50 px-4 py-1.5 border-b border-amber-200/80 flex items-center justify-between text-xs shrink-0">
        <div className="flex items-center gap-1.5 text-amber-950 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Plain-Language Policy Simplifier</span>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer select-none">
          <span className="text-[11px] font-bold text-amber-900">
            {isPlainLanguage ? '6th-Grade Mode ON' : 'Standard Statutory'}
          </span>
          <div className="relative">
            <input
              type="checkbox"
              checked={isPlainLanguage}
              onChange={(e) => setIsPlainLanguage(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-8 h-4 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-600"></div>
          </div>
        </label>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm shadow-xs ${
                  isUser
                    ? 'bg-[#0F385A] text-white rounded-br-xs'
                    : 'bg-white text-slate-900 border border-slate-200 rounded-bl-xs'
                }`}
              >
                {/* Message Header for Assistant */}
                {!isUser && (
                  <div className="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    <span className="flex items-center gap-1 text-[#0F385A]">
                      <Bot className="w-3 h-3" /> State Navigator
                    </span>
                    <button
                      onClick={() => handleSpeech(msg.text)}
                      className="text-slate-500 hover:text-[#0F385A] transition flex items-center gap-0.5 cursor-pointer"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen</span>
                    </button>
                  </div>
                )}

                {/* Message Text with markdown-like linebreaks */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </div>

                {/* Tool Execution Badge if present */}
                {msg.toolExecuted && (
                  <div className="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] text-emerald-800 bg-emerald-50 px-2 py-1 rounded-lg">
                    <Cpu className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span className="font-semibold">{msg.toolExecuted.details}</span>
                  </div>
                )}

                {/* Statutory Reference Badge if present */}
                {msg.statutoryRef && (
                  <div className="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-semibold text-blue-900">
                    <Scale className="w-3.5 h-3.5 text-[#0F385A]" />
                    <span>Statutory Authority: {msg.statutoryRef}</span>
                  </div>
                )}

                {/* Interactive Suggested Action Buttons */}
                {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex flex-wrap gap-1.5">
                    {msg.suggestedActions.map((action, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => {
                          onNavigateTab(action.target);
                          if (action.label.toLowerCase().includes('directory') || action.label.toLowerCase().includes('provider')) {
                            window.dispatchEvent(new CustomEvent('compass-navigate-subtab', { detail: { subTab: 'directory' } }));
                          } else if (action.actionType === 'voucher' || action.label.toLowerCase().includes('voucher')) {
                            window.dispatchEvent(new CustomEvent('compass-navigate-subtab', { detail: { subTab: 'caregiver_relief' } }));
                            setTimeout(() => {
                              const el = document.getElementById('voucher-claim-section');
                              el?.scrollIntoView({ behavior: 'smooth' });
                            }, 150);
                          } else if (action.label.toLowerCase().includes('screener') || action.label.toLowerCase().includes('strain')) {
                            window.dispatchEvent(new CustomEvent('compass-open-screener', { detail: {} }));
                          }
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-[11px] font-bold transition shadow-xs cursor-pointer"
                      >
                        <span>{action.label}</span>
                        <ArrowRight className="w-3 h-3 text-amber-300" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-slate-500 mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          );
        })}

        {/* Dynamic Tool Calling Status */}
        {activeTool && (
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 animate-pulse">
            <Cpu className="w-4 h-4 text-[#0F385A] animate-spin" />
            <span className="font-semibold">{activeTool}</span>
          </div>
        )}

        {isTyping && !activeTool && (
          <div className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-2xl w-24">
            <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
            <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.2s]" />
            <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:0.4s]" />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Starters with Category Selectors */}
      <div className="px-3 py-2 bg-slate-100 border-t border-slate-200 shrink-0">
        
        {/* Category Pills Header */}
        <div className="flex items-center justify-between gap-1 mb-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0">
            Suggested Prompts:
          </span>
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActivePromptCategory('persona')}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition cursor-pointer shrink-0 ${
                activePromptCategory === 'persona'
                  ? 'bg-[#0F385A] text-white shadow-2xs'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              ⭐ For {personaFirstName}
            </button>
            <button
              onClick={() => setActivePromptCategory('tab')}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition cursor-pointer shrink-0 ${
                activePromptCategory === 'tab'
                  ? 'bg-[#0F385A] text-white shadow-2xs'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              📄 {getTabLabel(activeTab)}
            </button>
            <button
              onClick={() => setActivePromptCategory('providers')}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition cursor-pointer shrink-0 ${
                activePromptCategory === 'providers'
                  ? 'bg-[#0F385A] text-white shadow-2xs'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              🔍 Providers
            </button>
            <button
              onClick={() => setActivePromptCategory('statutes')}
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full transition cursor-pointer shrink-0 ${
                activePromptCategory === 'statutes'
                  ? 'bg-[#0F385A] text-white shadow-2xs'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              ⚖️ Statutes
            </button>
          </div>
        </div>

        {/* Scrollable Questions for selected category */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {currentStarters.map((starter, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(starter)}
              disabled={isTyping}
              className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-xl bg-white hover:bg-[#0F385A] hover:text-white text-slate-700 border border-slate-200 transition text-left shadow-2xs disabled:opacity-50 cursor-pointer max-w-[280px] sm:max-w-[340px] truncate"
              title={starter}
            >
              {starter}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Ask about benefits, respite vouchers, DON score, or Act 4509...`}
          disabled={isTyping}
          className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F385A] focus:border-transparent transition"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || isTyping}
          className="w-9 h-9 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white flex items-center justify-center transition disabled:opacity-40 disabled:cursor-not-allowed shadow-xs cursor-pointer"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
