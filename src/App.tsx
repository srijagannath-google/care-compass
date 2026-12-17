import React, { useState } from 'react';
import { StatutoryTopBanner } from './components/layout/StatutoryTopBanner';
import { DemoGuideBar, DEMO_PRESETS, DemoPreset } from './components/layout/DemoGuideBar';
import { CompassHeader } from './components/layout/CompassHeader';
import { NavigationTabs, PortalMode } from './components/layout/NavigationTabs';
import { CompassChatbot } from './components/ai/CompassChatbot';
import { VoiceAssistantModal } from './components/ai/VoiceAssistantModal';
import { CaregiverHubView } from './components/caregiver/CaregiverHubView';
import { SeniorBenefitsView } from './components/senior/SeniorBenefitsView';
import { VeteransAidView } from './components/veterans/VeteransAidView';
import { DocumentProcessorView } from './components/documents/DocumentProcessorView';
import { DocumentProcessorModal } from './components/documents/DocumentProcessorModal';
import { AgencyStaffDashboard } from './components/dashboard/AgencyStaffDashboard';
import { NotificationCenterView } from './components/notifications/NotificationCenterView';
import { NotificationDrawer } from './components/notifications/NotificationDrawer';
import { StatutesAct4509View } from './components/statutes/StatutesAct4509View';
import { StatutesDrawer } from './components/statutes/StatutesDrawer';
import { CommunityHubView } from './components/community/CommunityHubView';
import { ErrorBoundary } from './components/common/ErrorBoundary';

import { PERSONAS } from './data/personasData';
import { PROACTIVE_ALERTS } from './data/proactiveAlertsData';
import { Persona, ProactiveAlert, DocumentExtractionResult } from './types';
import { Compass, Scale, PhoneCall, ShieldCheck, HeartHandshake } from 'lucide-react';

export function App() {
  // Global Application State - Defaults to State Agency Staff on Landing Dashboard
  const defaultAgencyPersona = PERSONAS.find(p => p.id === 'ticarol') || PERSONAS[PERSONAS.length - 1];
  const [activePersona, setActivePersona] = useState<Persona>(defaultAgencyPersona);
  const [portalMode, setPortalMode] = useState<PortalMode>('agency');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [textScale, setTextScale] = useState<'normal' | 'large' | 'extra-large'>('normal');
  const [currentLanguage, setCurrentLanguage] = useState<string>('en');
  const [alerts, setAlerts] = useState<ProactiveAlert[]>(PROACTIVE_ALERTS);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState<boolean>(false);
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState<boolean>(false);
  const [lastExtractionResult, setLastExtractionResult] = useState<DocumentExtractionResult | null>(null);

  // Quick-Access Modal & Slide-Over Drawers State (Statutes, Doc AI, Alerts)
  const [isDocAiModalOpen, setIsDocAiModalOpen] = useState<boolean>(false);
  const [selectedDocAiSampleId, setSelectedDocAiSampleId] = useState<string>('sample-1');
  const [isStatutesDrawerOpen, setIsStatutesDrawerOpen] = useState<boolean>(false);
  const [isAlertsDrawerOpen, setIsAlertsDrawerOpen] = useState<boolean>(false);

  // Unread Alert Count
  const unreadAlertCount = alerts.filter(a => !a.isRead).length;

  const handleMarkAlertAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, isRead: true } : a));
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  // Overlay Openers
  const handleOpenDocAi = (sampleId?: string) => {
    if (sampleId) {
      setSelectedDocAiSampleId(sampleId);
    }
    setIsDocAiModalOpen(true);
  };

  const handleOpenStatutes = () => {
    setIsStatutesDrawerOpen(true);
  };

  const handleOpenNotifications = () => {
    setIsAlertsDrawerOpen(true);
  };

  // Harmonized Tab Navigation Handler (Intercepts legacy tabs to open overlays seamlessly)
  const handleNavigateTab = (tabId: string) => {
    if (tabId === 'documents') {
      handleOpenDocAi();
      return;
    }
    if (tabId === 'statutes') {
      handleOpenStatutes();
      return;
    }
    if (tabId === 'notifications') {
      handleOpenNotifications();
      return;
    }
    if (tabId === 'veterans') {
      const marcusPersona = PERSONAS.find(p => p.id === 'marcus');
      if (marcusPersona) {
        setActivePersona(marcusPersona);
      }
      setPortalMode('senior_veteran');
      setActiveTab('senior');
      return;
    }
    if (tabId === 'dashboard') {
      setPortalMode('agency');
      // If currently not on an agency persona, auto-switch to Director Ticarol
      if (activePersona.id !== 'ticarol' && activePersona.id !== 'david' && activePersona.id !== 'sarah') {
        const ticarol = PERSONAS.find(p => p.id === 'ticarol');
        if (ticarol) setActivePersona(ticarol);
      }
    } else if (tabId === 'caregiver') {
      setPortalMode('caregiver');
      // If currently not on a caregiver persona, auto-switch to Elena Morales
      if (activePersona.id !== 'elena' && activePersona.id !== 'brenda') {
        const elena = PERSONAS.find(p => p.id === 'elena');
        if (elena) setActivePersona(elena);
      }
    } else if (tabId === 'community') {
      setPortalMode('caregiver');
      // If currently on an agency persona, switch to a community/caregiver persona
      if (activePersona.id === 'ticarol' || activePersona.id === 'david' || activePersona.id === 'sarah') {
        const elena = PERSONAS.find(p => p.id === 'elena');
        if (elena) setActivePersona(elena);
      }
    } else if (tabId === 'senior') {
      setPortalMode('senior_veteran');
      // If currently not on a senior/veteran persona, auto-switch to Arthur Jenkins
      if (activePersona.id !== 'arthur' && activePersona.id !== 'marcus') {
        const arthur = PERSONAS.find(p => p.id === 'arthur');
        if (arthur) setActivePersona(arthur);
      }
    }
    setActiveTab(tabId);
  };

  // Synchronized Persona Handler
  const handlePersonaChange = (newPersona: Persona) => {
    setActivePersona(newPersona);
    
    // Automatically harmonize portal mode & primary landing view
    if (newPersona.id === 'elena' || newPersona.id === 'brenda') {
      setPortalMode('caregiver');
      setActiveTab('caregiver');
    } else if (newPersona.id === 'arthur') {
      setPortalMode('senior_veteran');
      setActiveTab('senior');
    } else if (newPersona.id === 'marcus') {
      setPortalMode('senior_veteran');
      setActiveTab('senior');
    } else if (newPersona.id === 'david') {
      setPortalMode('agency');
      setActiveTab('dashboard');
    } else if (newPersona.id === 'ticarol' || newPersona.id === 'sarah') {
      setPortalMode('agency');
      setActiveTab('dashboard');
    }
  };

  // Synchronized 1-Click Customer Demo Preset Handler
  const handleSelectDemoPreset = (preset: DemoPreset) => {
    const matchedPersona = PERSONAS.find(p => p.id === preset.personaId);
    if (matchedPersona) {
      setActivePersona(matchedPersona);
    }

    if (preset.id === 'hospital_discharge' || preset.id === 'document_ai') {
      setPortalMode('agency');
      setActiveTab('dashboard');
      return;
    }
    
    if (preset.targetTab === 'veterans') {
      setPortalMode('senior_veteran');
      setActiveTab('senior');
      return;
    }

    setActiveTab(preset.targetTab);

    if (preset.id === 'agency_staff') {
      setPortalMode('agency');
    } else if (preset.id === 'family_caregiver' || preset.id === 'kinship_grandparent') {
      setPortalMode('caregiver');
    } else if (preset.id === 'veteran_dual' || preset.id === 'senior_independence') {
      setPortalMode('senior_veteran');
    }
  };

  // Synchronized Portal Mode Switcher Handler
  const handlePortalModeChange = (mode: PortalMode) => {
    setPortalMode(mode);
    if (mode === 'agency') {
      setActiveTab('dashboard');
      if (activePersona.id !== 'ticarol' && activePersona.id !== 'sarah' && activePersona.id !== 'david') {
        const agencyP = PERSONAS.find(p => p.id === 'ticarol') || defaultAgencyPersona;
        setActivePersona(agencyP);
      }
    } else if (mode === 'caregiver') {
      if (activeTab !== 'caregiver' && activeTab !== 'community') {
        setActiveTab('caregiver');
      }
      if (activePersona.id !== 'elena' && activePersona.id !== 'brenda') {
        const caregiverP = PERSONAS.find(p => p.id === 'elena') || PERSONAS[0];
        setActivePersona(caregiverP);
      }
    } else if (mode === 'senior_veteran') {
      setActiveTab('senior');
      if (activePersona.id !== 'arthur' && activePersona.id !== 'marcus') {
        const seniorP = PERSONAS.find(p => p.id === 'arthur') || PERSONAS[1];
        setActivePersona(seniorP);
      }
    }
  };

  const textScaleClass = 
    textScale === 'large' ? 'text-lg' :
    textScale === 'extra-large' ? 'text-xl' :
    'text-base';

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col ${isHighContrast ? 'high-contrast' : ''} ${textScaleClass}`}>
      
      {/* Statutory Header with Accessibility Controls, Statute Opener & Demo Guide Toggle */}
      <StatutoryTopBanner
        isHighContrast={isHighContrast}
        onToggleHighContrast={() => setIsHighContrast(!isHighContrast)}
        textScale={textScale}
        onChangeTextScale={setTextScale}
        currentLanguage={currentLanguage}
        onChangeLanguage={setCurrentLanguage}
        onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
        onOpenStatutes={handleOpenStatutes}
        isDemoGuideOpen={isDemoGuideOpen}
        onToggleDemoGuide={() => setIsDemoGuideOpen(!isDemoGuideOpen)}
      />

      {/* On-Demand Customer Demo Guide Presenter Drawer */}
      <DemoGuideBar
        isOpen={isDemoGuideOpen}
        onClose={() => setIsDemoGuideOpen(false)}
        activePersona={activePersona}
        activeTab={activeTab}
        onSelectPreset={handleSelectDemoPreset}
        onNavigateTab={handleNavigateTab}
        onOpenDocAi={handleOpenDocAi}
        onOpenStatutes={handleOpenStatutes}
      />

      {/* Unified COMPASS Header: Logo, 3 Portals, Hotlines, Quick Doc AI & Statute Openers, Persona Popover */}
      <CompassHeader
        activePersona={activePersona}
        onSelectPersona={handlePersonaChange}
        portalMode={portalMode}
        onPortalModeChange={handlePortalModeChange}
        unreadAlertCount={unreadAlertCount}
        onOpenNotifications={handleOpenNotifications}
        onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
        onOpenDocAi={() => handleOpenDocAi('sample-1')}
        onOpenStatutes={handleOpenStatutes}
        onToggleDemoGuide={() => setIsDemoGuideOpen(true)}
      />

      {/* Streamlined Single-Tier Navigation with 4 Core Hubs + Quick Modal Triggers */}
      <NavigationTabs
        portalMode={portalMode}
        onPortalModeChange={handlePortalModeChange}
        activeTab={activeTab}
        onTabChange={handleNavigateTab}
        unreadAlertCount={unreadAlertCount}
        onOpenDocAi={() => handleOpenDocAi('sample-1')}
        onOpenStatutes={handleOpenStatutes}
        onOpenNotifications={handleOpenNotifications}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorBoundary fallbackTitle="COMPASS Module Notice">
          {activeTab === 'caregiver' && (
            <CaregiverHubView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              onOpenDocAi={handleOpenDocAi}
              onSelectPersona={handlePersonaChange}
            />
          )}

          {activeTab === 'senior' && (
            <SeniorBenefitsView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              onOpenDocAi={handleOpenDocAi}
              onSelectPersona={handlePersonaChange}
            />
          )}

          {activeTab === 'veterans' && (
            <VeteransAidView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              onOpenDocAi={handleOpenDocAi}
            />
          )}

          {activeTab === 'dashboard' && (
            <AgencyStaffDashboard
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              onOpenDocAi={handleOpenDocAi}
              onOpenStatutes={handleOpenStatutes}
            />
          )}

          {activeTab === 'community' && (
            <CommunityHubView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
            />
          )}

          {/* Legacy fallback tabs in case directly addressed */}
          {activeTab === 'documents' && (
            <DocumentProcessorView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              onExtractionComplete={setLastExtractionResult}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationCenterView
              activePersona={activePersona}
              onNavigateTab={handleNavigateTab}
              alerts={alerts}
              onMarkAsRead={handleMarkAlertAsRead}
              onDismissAlert={handleDismissAlert}
            />
          )}

          {activeTab === 'statutes' && (
            <StatutesAct4509View />
          )}
        </ErrorBoundary>
      </main>

      {/* Fast On-Demand Multi-Modal Document AI Scanner Modal */}
      <DocumentProcessorModal
        isOpen={isDocAiModalOpen}
        onClose={() => setIsDocAiModalOpen(false)}
        activePersona={activePersona}
        onNavigateTab={handleNavigateTab}
        initialSampleId={selectedDocAiSampleId}
        onExtractionComplete={setLastExtractionResult}
      />

      {/* Slide-Over Act 4509 Legislation & Crosswalk Drawer */}
      <StatutesDrawer
        isOpen={isStatutesDrawerOpen}
        onClose={() => setIsStatutesDrawerOpen(false)}
      />

      {/* Slide-Over Proactive Notifications & Severe Weather Drawer */}
      <NotificationDrawer
        isOpen={isAlertsDrawerOpen}
        onClose={() => setIsAlertsDrawerOpen(false)}
        activePersona={activePersona}
        alerts={alerts}
        onMarkAsRead={handleMarkAlertAsRead}
        onDismissAlert={handleDismissAlert}
        onNavigateTab={handleNavigateTab}
      />

      {/* Intelligent Chatbot (Floating or Docked) */}
      <CompassChatbot
        activePersona={activePersona}
        activeTab={activeTab}
        onSelectPersona={handlePersonaChange}
        onNavigateTab={handleNavigateTab}
        isOpen={isChatbotOpen}
        onToggleOpen={() => setIsChatbotOpen(!isChatbotOpen)}
      />

      {/* Accessible Voice Assistant Modal */}
      <VoiceAssistantModal
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
        activePersona={activePersona}
        onNavigateTab={handleNavigateTab}
      />

      {/* Civic Footer */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tight text-white">COMPASS</span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  Act 4509
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-md leading-relaxed">
                State of Illinois Caregiver & Older Adult Management, Provisioning & Access Statutory System. Enacted under <strong>320 ILCS 70 / Public Act 103-588</strong> to unify caregiver respite, Community Care Program benefits, and inter-agency coordination across IDoA, HFS, IDPH, and IDVA.
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-300 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>WCAG 2.1 AA Compliant • State Privacy Protected</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                Crisis Lines (24/7 Toll-Free)
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <a href="tel:18002528966" className="hover:text-amber-300 transition flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Senior HelpLine: 1-800-252-8966</span>
                  </a>
                </li>
                <li>
                  <a href="tel:18668001409" className="hover:text-amber-300 transition flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-rose-400" />
                    <span>Adult Protective Services: 1-866-800-1409</span>
                  </a>
                </li>
                <li>
                  <a href="tel:988" className="hover:text-amber-300 transition flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
                    <span>Suicide & Crisis Lifeline: 988</span>
                  </a>
                </li>
                <li>
                  <a href="tel:211" className="hover:text-amber-300 transition flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5 text-slate-400" />
                    <span>Illinois 2-1-1 Resource Directory</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
                Statutory Authorities
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li>• 320 ILCS 70 / Act 4509</li>
                <li>• Public Act 103-588 (Caregiver Portal)</li>
                <li>• Public Act 103-0621 (Ramp Permit Waiver)</li>
                <li>• Public Act 102-0498 (Kinship Navigator)</li>
                <li>• Illinois Community Care Program (CCP)</li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-4">
            <p>
              © 2026 State of Illinois Department on Aging. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span>English • Español • Polski • 中文 • العربية • Tagalog • 한국어</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
