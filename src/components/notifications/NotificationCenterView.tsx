import React, { useState } from 'react';
import { 
  Bell, 
  Clock, 
  AlertTriangle, 
  ThermometerSnowflake, 
  DollarSign, 
  CheckCircle2, 
  FileText, 
  Phone, 
  Smartphone, 
  Sparkles, 
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';
import { Persona, ProactiveAlert } from '../../types';
import { PROACTIVE_ALERTS } from '../../data/proactiveAlertsData';

interface NotificationCenterViewProps {
  activePersona: Persona;
  onNavigateTab: (tabId: string) => void;
  alerts: ProactiveAlert[];
  onMarkAsRead: (alertId: string) => void;
  onDismissAlert: (alertId: string) => void;
}

export const NotificationCenterView: React.FC<NotificationCenterViewProps> = ({
  activePersona,
  onNavigateTab,
  alerts,
  onMarkAsRead,
  onDismissAlert
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSmsPreview, setActiveSmsPreview] = useState<ProactiveAlert | null>(alerts[0] || null);

  const filteredAlerts = alerts.filter(a => {
    if (selectedCategory === 'all') return true;
    return a.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#0F385A] via-slate-900 to-[#0F385A] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/30">
            <Bell className="w-3.5 h-3.5" />
            <span>Autonomous Proactive Engagement Engine • 320 ILCS 70/25-35</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Proactive Alert & Churn Prevention Center
          </h1>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-4">
            Older adults and caregivers frequently lose benefits due to missed redetermination deadlines or sudden weather emergencies. COMPASS continuously monitors state registries to push <strong>early warnings, weather safety alerts, and grant reminders</strong> before crises occur.
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>30-Day Churn Prevention Clock</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <ThermometerSnowflake className="w-4 h-4 text-blue-300" />
              <span>Severe Weather Freeze Protocols</span>
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl">
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span>Multi-Channel SMS & Voice Dispatch</span>
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Alerts Stream & Phone SMS Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Alerts Stream */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-700">Filter By Category:</span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
              {['all', 'redetermination', 'weather', 'grant', 'clinical'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition capitalize ${
                    selectedCategory === cat
                      ? 'bg-[#0F385A] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Alerts List */}
          <div className="space-y-3.5">
            {filteredAlerts.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 text-slate-500">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="font-bold text-sm text-slate-700">No active alerts in this category.</p>
                <p className="text-xs text-slate-500">All statutory compliance requirements are currently up to date.</p>
              </div>
            ) : (
              filteredAlerts.map((alert) => {
                const isUrgent = alert.urgency === 'Urgent';
                const isSelectedForSms = activeSmsPreview?.id === alert.id;

                return (
                  <div
                    key={alert.id}
                    className={`bg-white rounded-2xl p-5 border transition-all shadow-sm ${
                      isSelectedForSms
                        ? 'border-[#0F385A] ring-2 ring-[#0F385A]/15'
                        : alert.isRead
                        ? 'border-slate-200 opacity-80'
                        : isUrgent
                        ? 'border-rose-200 bg-rose-50/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isUrgent ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                        }`}>
                          {alert.urgency}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 capitalize">
                          {alert.category}
                        </span>
                        {alert.daysRemaining !== undefined && (
                          <span className="text-[11px] font-bold text-rose-600 flex items-center gap-1 font-mono">
                            <Clock className="w-3 h-3" /> {alert.daysRemaining} days left
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setActiveSmsPreview(alert)}
                          className="text-xs font-semibold text-slate-500 hover:text-[#0F385A] transition flex items-center gap-1"
                          title="Preview as Mobile SMS"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline text-[11px]">Preview SMS</span>
                        </button>
                        {!alert.isRead && (
                          <button
                            onClick={() => onMarkAsRead(alert.id)}
                            className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 mb-1">
                      {alert.title}
                    </h4>

                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                      {alert.description}
                    </p>

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        Target Persona: <strong className="text-slate-700 capitalize">{alert.targetPersonaId}</strong>
                      </span>

                      {alert.actionLink && (
                        <button
                          onClick={() => {
                            if (alert.actionLink?.includes('senior')) onNavigateTab('senior');
                            else if (alert.actionLink?.includes('caregiver')) onNavigateTab('caregiver');
                            else if (alert.actionLink?.includes('dashboard')) onNavigateTab('dashboard');
                            else window.alert(`Triggered proactive action: ${alert.actionText}`);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-[#0F385A] hover:bg-[#1E5B8C] text-white text-xs font-bold flex items-center gap-1.5 transition shadow-2xs"
                        >
                          <span>{alert.actionText || 'Take Action'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Col: Interactive Mobile SMS Notification Simulator */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col items-center">
          <div className="w-full text-center mb-4">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 inline-block mb-1">
              Multi-Channel Dispatch
            </span>
            <h3 className="text-base font-black text-slate-900">
              Cell Phone SMS Simulator
            </h3>
            <p className="text-[11px] text-slate-500">
              How older adults and caregivers receive COMPASS alerts without internet
            </p>
          </div>

          {/* Realistic iPhone mockup */}
          <div className="w-64 bg-slate-900 rounded-[40px] p-3 shadow-2xl border-4 border-slate-800 relative">
            {/* Notch */}
            <div className="w-24 h-4 bg-slate-900 rounded-b-xl mx-auto mb-2 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-800" />
            </div>

            {/* Screen */}
            <div className="bg-slate-100 rounded-[30px] p-3 h-96 flex flex-col justify-between overflow-hidden text-slate-900">
              
              {/* Messages Header */}
              <div className="border-b border-slate-200 pb-2 text-center">
                <span className="text-[10px] text-slate-400 block font-semibold">Today 2:14 PM</span>
                <span className="text-xs font-bold text-slate-800 block">State of Illinois (46362)</span>
                <span className="text-[9px] text-slate-500">IDoA COMPASS Verified</span>
              </div>

              {/* Message Bubble */}
              <div className="space-y-2 overflow-y-auto">
                <div className="bg-emerald-600 text-white p-3 rounded-2xl rounded-tl-xs text-xs shadow-xs">
                  <div className="font-bold text-[11px] mb-0.5 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" /> COMPASS ALERT
                  </div>
                  <p className="text-[11px] leading-snug">
                    {activeSmsPreview
                      ? `${activeSmsPreview.title}: ${activeSmsPreview.description.slice(0, 110)}... Reply 'HELP' or call 1-800-252-8966.`
                      : 'No alert selected. Tap "Preview SMS" on any notification to preview message delivery.'}
                  </p>
                </div>

                <div className="bg-slate-200 text-slate-800 p-2 rounded-xl text-[10px] w-28 ml-auto text-right font-medium">
                  Read 2:15 PM ✓✓
                </div>
              </div>

              {/* Input simulator */}
              <div className="bg-white border border-slate-300 rounded-full px-3 py-1.5 flex items-center justify-between text-[11px] text-slate-400">
                <span>iMessage</span>
                <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]">
                  ↑
                </div>
              </div>

            </div>

            {/* Bottom Bar */}
            <div className="w-20 h-1 bg-slate-700 rounded-full mx-auto mt-2" />
          </div>

          <div className="mt-4 text-center">
            <span className="text-[11px] font-bold text-slate-600 block">
              Automated Twilio/State Gateway
            </span>
            <span className="text-[10px] text-slate-400">
              Zero-rated toll-free data for Illinois residents
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
