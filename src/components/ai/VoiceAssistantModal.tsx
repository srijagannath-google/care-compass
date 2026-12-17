import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  X, 
  PhoneCall, 
  Sparkles, 
  HelpCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Persona } from '../../types';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  activePersona,
  onNavigateTab
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [assistantSpokenText, setAssistantSpokenText] = useState(
    `Hello! I'm COMPASS, your Illinois Aging and Caregiver Voice Navigator. How can I assist you with state programs, respite grants, or services today?`
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (isOpen) {
      speakMessage(assistantSpokenText);
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setIsListening(false);
    }
  }, [isOpen]);

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const handleVoiceCommand = (commandText: string) => {
    setTranscript(commandText);
    setIsListening(false);

    const lower = commandText.toLowerCase();
    let reply = "";

    if (lower.includes('respite') || lower.includes('voucher') || lower.includes('1500')) {
      reply = `Under 320 ILCS 70, you are eligible for the Illinois Emergency Respite Grant of up to 1,500 dollars. I am taking you to the Caregiver Hub right now.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
      setTimeout(() => {
        onNavigateTab('caregiver');
        onClose();
      }, 3500);
    } else if (lower.includes('meals') || lower.includes('food') || lower.includes('don')) {
      reply = `Through the Illinois Community Care Program, home-delivered meals and chore services are covered if your DON-R score is 29 points or higher. Navigating to Senior Benefits.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
      setTimeout(() => {
        onNavigateTab('senior');
        onClose();
      }, 3500);
    } else if (lower.includes('ramp') || lower.includes('veteran') || lower.includes('permit')) {
      reply = `Under Illinois Public Act 103-0621, all municipal building permit fees for wheelchair ramps are 100 percent waived for disabled veterans. Opening Veterans Aid.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
      setTimeout(() => {
        onNavigateTab('veterans');
        onClose();
      }, 3500);
    } else if (lower.includes('document') || lower.includes('upload') || lower.includes('paper')) {
      reply = `You can take a photo of your hospital discharge summary or bank statement. Our document intelligence extracts your DON score and checks asset eligibility automatically.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
      setTimeout(() => {
        onNavigateTab('documents');
        onClose();
      }, 3500);
    } else if (lower.includes('specialist') || lower.includes('human') || lower.includes('helpline')) {
      reply = `Connecting you to the Illinois Senior HelpLine at 1-800-252-8966. Free, confidential support is available 24/7.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
    } else {
      reply = `I heard: "${commandText}". As an Illinois caregiver or older adult, you can check your Medicaid asset threshold of 17,500 dollars or apply for home care services.`;
      setAssistantSpokenText(reply);
      speakMessage(reply);
    }
  };

  const simulateMicListening = () => {
    setIsListening(true);
    setTranscript('Listening... Speak now or tap a quick question below');
    setTimeout(() => {
      // Simulate recognized audio input
      const samples = [
        "How do I claim the $1,500 emergency respite voucher?",
        "Can the state pay for home delivered meals and chore help?",
        "How does the wheelchair ramp permit fee waiver work?",
        "Connect me to the Senior HelpLine specialist"
      ];
      const randomSample = samples[Math.floor(Math.random() * samples.length)];
      handleVoiceCommand(randomSample);
    }, 2800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border-4 border-[#0F385A] overflow-hidden flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="COMPASS Voice Navigation Assistant"
      >
        {/* Top Civic Header */}
        <div className="bg-[#0F385A] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white">
                Illinois COMPASS Voice Guide
              </h2>
              <p className="text-xs text-amber-200 font-medium">
                High-Contrast Audio Navigation for Older Adults & Low-Vision Users
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition border border-white/20"
            aria-label="Close voice guide"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Central Display & Audio Wave */}
        <div className="p-6 sm:p-8 flex flex-col items-center text-center bg-slate-50">
          
          {/* Animated Avatar / Sound Orb */}
          <div className="relative my-4">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl ${
              isSpeaking
                ? 'bg-gradient-to-br from-amber-400 to-amber-600 scale-105 ring-8 ring-amber-400/30'
                : isListening
                ? 'bg-gradient-to-br from-emerald-500 to-teal-700 scale-105 ring-8 ring-emerald-500/30 animate-pulse'
                : 'bg-gradient-to-br from-[#0F385A] to-[#1E5B8C] ring-4 ring-[#0F385A]/10'
            }`}>
              {isSpeaking ? (
                <Volume2 className="w-14 h-14 text-slate-950 animate-bounce" />
              ) : isListening ? (
                <Mic className="w-14 h-14 text-white animate-pulse" />
              ) : (
                <Sparkles className="w-14 h-14 text-amber-300" />
              )}
            </div>

            {/* Audio Wave Bars when speaking */}
            {isSpeaking && (
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white px-3 py-1 rounded-full shadow-md border border-amber-300">
                <span className="w-1 h-3 bg-amber-600 rounded-full animate-[bounce_0.6s_ease-in-out_infinite]" />
                <span className="w-1 h-5 bg-amber-600 rounded-full animate-[bounce_0.4s_ease-in-out_infinite]" />
                <span className="w-1 h-7 bg-amber-600 rounded-full animate-[bounce_0.5s_ease-in-out_infinite]" />
                <span className="w-1 h-4 bg-amber-600 rounded-full animate-[bounce_0.3s_ease-in-out_infinite]" />
                <span className="text-[10px] font-bold text-amber-900 ml-1">Speaking</span>
              </div>
            )}
          </div>

          {/* Transcript / Assistant Speech Box */}
          <div className="w-full bg-white border-2 border-slate-200 rounded-2xl p-5 shadow-inner mt-4 min-h-[100px] flex items-center justify-center">
            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed max-w-xl">
              "{assistantSpokenText}"
            </p>
          </div>

          {/* Live Transcript Feedback */}
          {transcript && (
            <p className="text-xs font-semibold text-emerald-700 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Heard: {transcript}
            </p>
          )}

          {/* Big Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mt-6 w-full max-w-md">
            <button
              onClick={simulateMicListening}
              disabled={isListening}
              className={`flex-1 min-h-[56px] px-6 py-3 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all ${
                isListening
                  ? 'bg-emerald-600 text-white cursor-wait animate-pulse'
                  : 'bg-[#0F385A] hover:bg-[#1E5B8C] text-white hover:scale-102'
              }`}
            >
              <Mic className="w-5 h-5 text-amber-300" />
              <span>{isListening ? 'Listening...' : 'Tap & Speak Now'}</span>
            </button>

            {isSpeaking ? (
              <button
                onClick={stopSpeaking}
                className="min-h-[56px] px-5 py-3 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-900 font-bold text-sm flex items-center gap-2 border border-rose-300 transition"
              >
                <VolumeX className="w-5 h-5" />
                <span>Mute</span>
              </button>
            ) : (
              <button
                onClick={() => speakMessage(assistantSpokenText)}
                className="min-h-[56px] px-5 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-bold text-sm flex items-center gap-2 border border-amber-300 transition"
              >
                <Volume2 className="w-5 h-5" />
                <span>Repeat</span>
              </button>
            )}
          </div>

        </div>

        {/* Quick Voice Presets */}
        <div className="bg-white p-5 border-t border-slate-200">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
            Or Tap Any Voice Command To Execute:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              {
                text: "How do I claim the $1,500 emergency respite voucher?",
                label: "Claim $1,500 Respite Grant"
              },
              {
                text: "Can the state pay for home delivered meals and chore help?",
                label: "Check Home Care & Meals (CCP)"
              },
              {
                text: "How does the wheelchair ramp permit fee waiver work?",
                label: "Veteran Wheelchair Ramp Waiver"
              },
              {
                text: "Connect me to the Senior HelpLine specialist",
                label: "Call Senior HelpLine (1-800-252-8966)"
              }
            ].map((cmd, i) => (
              <button
                key={i}
                onClick={() => handleVoiceCommand(cmd.text)}
                className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-[#0F385A] hover:text-white border border-slate-200 text-left text-xs font-semibold text-slate-800 transition group flex items-center justify-between"
              >
                <span>{cmd.label}</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500 group-hover:text-amber-300" />
              </button>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-medium">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
              Direct HelpLine: 1-800-252-8966
            </span>
            <span className="font-semibold text-[#0F385A]">
              Illinois Department on Aging
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
