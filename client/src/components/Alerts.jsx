import React, { useState } from 'react';

const INITIAL_ALERTS = [
  {
    id: 1,
    type: 'Warning',
    title: 'Gate C Congestion Alert',
    description: 'Gate C (East) has 580 people in queue with an estimated wait of 24 minutes. Recommend using Gate B (South) which currently has only 5 minutes wait and 95 people in line.',
    zone: 'Gate C / East Stand',
    time: '2 min ago',
    dismissed: false,
  },
  {
    id: 2,
    type: 'Update',
    title: 'Food Court 2 Extended Hours',
    description: 'Food Court 2 will remain open until 10:30 PM tonight due to the extended match schedule. All counters operational.',
    zone: 'Food Court 2',
    time: '5 min ago',
    dismissed: false,
  },
  {
    id: 3,
    type: 'Safety',
    title: 'First Aid Post Relocation',
    description: 'The First Aid post has been temporarily moved to Section 14, Row F due to ongoing maintenance at the original location. Medical staff available on-site.',
    zone: 'Section 14',
    time: '8 min ago',
    dismissed: false,
  },
  {
    id: 4,
    type: 'Warning',
    title: 'Parking Exit P1 Backup',
    description: 'Parking Exit P1 is experiencing heavy congestion with 510 vehicles in queue (22 min estimated wait). Use P2 exit on the south side for faster departure.',
    zone: 'Parking P1',
    time: '12 min ago',
    dismissed: false,
  },
  {
    id: 5,
    type: 'Update',
    title: 'Post-Match Fireworks Schedule',
    description: 'Post-match fireworks display scheduled at 9:45 PM. Please remain seated during the display for safety. Best viewing from North and South Stands.',
    zone: 'All Zones',
    time: '15 min ago',
    dismissed: false,
  },
  {
    id: 6,
    type: 'Info',
    title: 'Free Shuttle Bus Service',
    description: 'Complimentary shuttle buses are running from Gate B every 15 minutes to Metro Station and major parking areas. Last shuttle at 11:00 PM.',
    zone: 'Gate B',
    time: '20 min ago',
    dismissed: false,
  },
];

const TABS = ['All', 'Warning', 'Update', 'Safety', 'Info'];

function getAlertStyles(type) {
  switch (type) {
    case 'Warning':
      return { dot: 'bg-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20', badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: '⚠️' };
    case 'Safety':
      return { dot: 'bg-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20', badge: 'bg-red-500/20 text-red-400 border-red-500/30', icon: '🚨' };
    case 'Update':
      return { dot: 'bg-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: '✅' };
    case 'Info':
      return { dot: 'bg-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: 'ℹ️' };
    default:
      return { dot: 'bg-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20', badge: 'bg-slate-500/20 text-slate-400 border-slate-500/30', icon: '📌' };
  }
}

export default function Alerts() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [activeTab, setActiveTab] = useState('All');

  const filteredAlerts = alerts.filter(a => {
    if (a.dismissed) return false;
    if (activeTab === 'All') return true;
    return a.type === activeTab;
  });

  const dismissAlert = (id) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, dismissed: true } : a));
  };

  const activeCount = alerts.filter(a => !a.dismissed).length;

  return (
    <div className="space-y-4 page-enter">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Alert Center</h2>
          <p className="text-xs text-slate-400">{activeCount} active alerts</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-400">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full live-dot"></div>
          Live
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {TABS.map(tab => {
          const count = tab === 'All'
            ? alerts.filter(a => !a.dismissed).length
            : alerts.filter(a => !a.dismissed && a.type === tab).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-electric-500/20 text-electric-400 border border-electric-500/30'
                  : 'bg-navy-800 text-slate-400 border border-slate-700 hover:text-slate-200'
              }`}
            >
              {tab}
              {count > 0 && (
                <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${
                  activeTab === tab ? 'bg-electric-500/30' : 'bg-slate-700'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Alert Cards */}
      <div className="space-y-2">
        {filteredAlerts.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-2xl mb-2">✨</p>
            <p className="text-sm text-slate-400">No alerts in this category</p>
          </div>
        ) : (
          filteredAlerts.map((alert, index) => {
            const styles = getAlertStyles(alert.type);
            return (
              <div
                key={alert.id}
                className={`glass-card p-4 border-l-2 ${styles.border} animate-slide-up`}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full ${styles.bg} flex items-center justify-center shrink-0`}>
                    <div className={`w-2.5 h-2.5 rounded-full ${styles.dot}`}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm">{styles.icon}</span>
                      <h4 className="text-sm font-semibold text-white">{alert.title}</h4>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed mb-2">{alert.description}</p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${styles.badge}`}>
                        {alert.type}
                      </span>
                      <span className="text-[10px] text-slate-500 bg-navy-900/60 px-2 py-0.5 rounded-full">
                        📍 {alert.zone}
                      </span>
                      <span className="text-[10px] text-slate-500">{alert.time}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-slate-500 hover:text-slate-300 text-xs transition-colors shrink-0 w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-700/50"
                    title="Dismiss"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
