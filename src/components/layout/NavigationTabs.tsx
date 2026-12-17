import React from 'react';
import { 
  Building2,
  HeartHandshake, 
  Sparkles, 
  Users, 
  Bell
} from 'lucide-react';

export type PortalMode = 'agency' | 'caregiver' | 'senior_veteran';

interface NavigationTabsProps {
  portalMode: PortalMode;
  onPortalModeChange?: (mode: PortalMode) => void;
  activeTab: string;
  onTabChange: (tabId: string) => void;
  unreadAlertCount: number;
  onOpenDocAi?: () => void;
  onOpenStatutes?: () => void;
  onOpenNotifications?: () => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  portalMode,
  onPortalModeChange,
  activeTab,
  onTabChange,
  unreadAlertCount,
  onOpenDocAi,
  onOpenStatutes,
  onOpenNotifications
}) => {
  const tabs = [
    {
      id: 'dashboard',
      label: 'State Agency Command',
      shortLabel: 'Agency Command',
      icon: <Building2 className="w-4 h-4" />,
      colorActive: 'bg-purple-900 text-white shadow-xs',
      badge: 'Director Telemetry',
      portal: 'agency' as PortalMode
    },
    {
      id: 'caregiver',
      label: 'Caregiver & Family Portal',
      shortLabel: 'Caregivers',
      icon: <HeartHandshake className="w-4 h-4" />,
      colorActive: 'bg-emerald-900 text-white shadow-xs',
      badge: 'Elena & Brenda',
      portal: 'caregiver' as PortalMode
    },
    {
      id: 'senior',
      label: 'Seniors & Independence',
      shortLabel: 'Seniors & Veterans',
      icon: <Sparkles className="w-4 h-4" />,
      colorActive: 'bg-[#0F385A] text-white shadow-xs',
      badge: 'Arthur & Marcus',
      portal: 'senior_veteran' as PortalMode
    },
    {
      id: 'community',
      label: 'Community & Lending Hub',
      shortLabel: 'Community & Lending',
      icon: <Users className="w-4 h-4" />,
      colorActive: 'bg-slate-900 text-white shadow-xs',
      badge: 'Forum & DME Loan',
      portal: 'caregiver' as PortalMode
    }
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-14 sm:top-16 z-20 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-11 sm:h-12 gap-2">
          
          {/* Left: 4 Primary Core Demo Hubs */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none py-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 ${
                    isActive
                      ? `${tab.colorActive} ring-2 ring-slate-900/10 scale-[1.02]`
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className={isActive ? 'text-amber-300' : 'text-slate-500'}>
                    {tab.icon}
                  </span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="inline sm:hidden">{tab.shortLabel}</span>
                  {isActive && (
                    <span className="hidden lg:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 rounded-full bg-white/20 text-white">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Quick Proactive Alerts Drawer Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            {/* Quick Proactive Alerts Drawer Trigger */}
            <button
              onClick={onOpenNotifications ? onOpenNotifications : () => onTabChange('notifications')}
              className="relative px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 border border-slate-200 cursor-pointer"
              title="Proactive Safety Net Radar & Churn Prevention Alerts"
            >
              <Bell className="w-3.5 h-3.5 text-rose-600" />
              <span className="hidden md:inline">Alerts</span>
              {unreadAlertCount > 0 && (
                <span className="bg-rose-600 text-white font-black text-[10px] min-w-[16px] h-4 rounded-full flex items-center justify-center px-1 shadow-xs animate-pulse">
                  {unreadAlertCount}
                </span>
              )}
            </button>

          </div>

        </div>
      </div>
    </nav>
  );
};
