import React, { useState, useEffect } from 'react';
import { 
  X, 
  Bell, 
  Clock, 
  AlertTriangle, 
  ThermometerSnowflake, 
  DollarSign, 
  FileText, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight,
  Filter,
  ExternalLink,
  ShieldAlert,
  Send
} from 'lucide-react';
import { Persona, ProactiveAlert } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activePersona: Persona;
  alerts: ProactiveAlert[];
  onMarkAsRead: (alertId: string) => void;
  onDismissAlert: (alertId: string) => void;
  onNavigateTab: (tabId: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  activePersona,
  alerts,
  onMarkAsRead,
  onDismissAlert,
  onNavigateTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAlert, setSelectedAlert] = useState<ProactiveAlert | null>(alerts[0] || null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (alerts.length > 0 && !selectedAlert) {
      setSelectedAlert(alerts[0]);
    }
  }, [alerts, selectedAlert]);

  if (!isOpen) return null;

  const filteredAlerts = alerts.filter(a => {
    if (selectedCategory === 'all') return true;
    return a.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const unreadCount = alerts.filter(a => !a.isRead).length;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'redetermination':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'weather':
        return <ThermometerSnowflake className="w-4 h-4 text-blue-500" />;
      case 'grant':
        return <DollarSign className="w-4 h-4 text-emerald-500" />;
      default:
        return <FileText className="w-4 h-4 text-purple-500" />;
    }
  };

  const getUrgencyBadge = (urgency?: string, severity?: string) => {
    const level = (urgency || severity || 'info').toLowerCase();
    switch (level) {
      case 'urgent':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-700 uppercase">Urgent</span>;
      case 'warning':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">Warning</span>;
      default:
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 text-blue-700">Notice</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-in fade-in duration-200">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="relative z-10 w-full max-w-2xl bg-slate-50 h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="bg-[#0F385A] text-white p-5 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/30 flex items-center justify-center text-amber-300 relative">
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-xs font-black flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight text-white">Proactive Alert Engine</h2>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                  320 ILCS 70/25-35
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Autonomous churn prevention & emergency severe weather protocols
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition"
            aria-label="Close notification drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Bar */}
        <div className="bg-white border-b border-slate-200 p-3 px-5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
            {['all', 'redetermination', 'weather', 'grant', 'clinical'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition capitalize whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0F385A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-medium text-slate-500 shrink-0">
            {filteredAlerts.length} alert{filteredAlerts.length === 1 ? '' : 's'}
          </span>
        </div>

        {/* Drawer Body - Split into Alerts List and Preview */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          
          {/* Quick Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-800">
              <span className="font-bold">Automated State Outreach:</span> COMPASS checks DHS Medicaid rolls, DON-R assessment calendars, and National Weather Service feeds hourly to trigger outreach before coverage expires.
            </div>
          </div>

          {/* Alert Cards */}
          <div className="space-y-3">
            {filteredAlerts.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
                No alerts found matching this filter.
              </div>
            ) : (
              filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => {
                    setSelectedAlert(alert);
                    if (!alert.isRead) onMarkAsRead(alert.id);
                  }}
                  className={`p-4 rounded-2xl border transition cursor-pointer text-left ${
                    selectedAlert?.id === alert.id
                      ? 'bg-blue-50/70 border-[#0F385A] ring-2 ring-[#0F385A]/10 shadow-xs'
                      : alert.isRead
                      ? 'bg-white border-slate-200 hover:border-slate-300'
                      : 'bg-amber-50/40 border-amber-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white shadow-xs border border-slate-100">
                        {getCategoryIcon(alert.category)}
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm">{alert.title}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {getUrgencyBadge(alert.urgency, alert.severity)}
                      {!alert.isRead && (
                        <span className="w-2 h-2 rounded-full bg-amber-500" title="Unread" />
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mb-2 leading-relaxed">
                    {alert.description}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </span>
                    <span className="text-slate-500 font-medium">
                      Recipient: <strong className="text-slate-700">{alert.targetPersonaId || alert.personaId || 'All Clients'}</strong>
                    </span>
                  </div>

                  {/* Expanded actions if selected */}
                  {selectedAlert?.id === alert.id && (
                    <div className="mt-3 pt-3 border-t border-slate-200/80 space-y-3">
                      {/* SMS Dispatch Simulation Preview */}
                      <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-xs">
                        <div className="flex items-center justify-between mb-1.5 text-xs">
                          <span className="font-bold text-slate-700 flex items-center gap-1.5">
                            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                            Live Simulated Multi-Channel Message
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">SMS / Automated IVR</span>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-2.5 text-xs font-mono text-slate-800 leading-relaxed border border-slate-200/60">
                          {alert.description}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        {alert.actionLink && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onClose();
                              onNavigateTab(alert.actionLink!);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F385A] text-white text-xs font-bold hover:bg-[#0c2c47] transition shadow-xs"
                          >
                            <span>Open Related Service</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDismissAlert(alert.id);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition"
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-slate-200 p-3 px-5 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>State of Illinois Proactive Safety Net</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
