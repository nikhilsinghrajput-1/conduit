import React, { useState, useEffect } from 'react';

// Skeleton loader component
function Skeleton({ className }) {
  return <div className={`skeleton ${className}`}></div>;
}

function StatCard({ icon, label, value, subtext, color, progress, loading }) {
  if (loading) {
    return (
      <div className="glass-card p-4">
        <Skeleton className="w-8 h-8 mb-3" />
        <Skeleton className="w-20 h-4 mb-2" />
        <Skeleton className="w-16 h-6 mb-1" />
        <Skeleton className="w-24 h-3" />
      </div>
    );
  }

  return (
    <div className="glass-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        {color && (
          <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
        )}
      </div>
      <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
      {subtext && <p className="text-xs text-slate-400 mt-0.5">{subtext}</p>}
      {progress !== undefined && (
        <div className="mt-3 h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="progress-bar h-full rounded-full bg-gradient-to-r from-electric-500 to-electric-400"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}

function AlertFeedItem({ alert, index }) {
  const badgeColors = {
    Warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    Info: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    Update: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    Safety: 'bg-red-500/20 text-red-400 border border-red-500/30',
  };

  const icons = {
    Warning: '⚠️',
    Info: 'ℹ️',
    Update: '✅',
    Safety: '🚨',
  };

  return (
    <div
      className="glass-card p-4 flex items-start gap-3 animate-slide-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <span className="text-lg mt-0.5">{icons[alert.type]}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badgeColors[alert.type]}`}>
            {alert.type}
          </span>
          <span className="text-[10px] text-slate-500">{alert.time}</span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">{alert.message}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const alerts = [
    { type: 'Warning', message: 'Gate C congestion: 580 people waiting. Use Gate B (5 min wait)', time: '2 min ago' },
    { type: 'Update', message: 'Food Court 2 extended hours until 10:30 PM', time: '5 min ago' },
    { type: 'Safety', message: 'First Aid post moved to Section 14, Row F', time: '8 min ago' },
    { type: 'Warning', message: 'Parking Exit P1 backup — use P2 exit on south side', time: '12 min ago' },
    { type: 'Update', message: 'Post-match fireworks at 9:45 PM — stay seated', time: '15 min ago' },
    { type: 'Info', message: 'Free shuttle buses from Gate B every 15 minutes', time: '20 min ago' },
  ];

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/status');
      const data = await res.json();
      setStats(data);
      setLoading(false);
    } catch (err) {
      // Fallback simulated data
      setStats({
        attendance: 38400 + Math.floor(Math.random() * 800 - 400),
        maxCapacity: 45000,
        avgWait: 14 + Math.floor(Math.random() * 6 - 3),
        alertCount: 3 + Math.floor(Math.random() * 4),
        gatesOpen: [3, 4, 5][Math.floor(Math.random() * 3)],
        totalGates: 5,
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 4000);
    return () => clearInterval(interval);
  }, []);

  const gateColor = stats
    ? stats.gatesOpen <= 2
      ? 'bg-red-500'
      : stats.gatesOpen <= 3
      ? 'bg-amber-500'
      : 'bg-emerald-500'
    : '';

  const alertBadgeColor = stats && stats.alertCount > 3 ? 'bg-red-500' : 'bg-amber-500';

  return (
    <div className="space-y-4">
      {/* Section title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Live Dashboard</h2>
          <p className="text-xs text-slate-400">Real-time venue overview</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full live-dot"></div>
          Updated just now
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          icon="👥"
          label="Attendance"
          value={loading ? '' : `${(stats.attendance / 1000).toFixed(1)}K`}
          subtext={loading ? '' : `/ ${(stats.maxCapacity / 1000).toFixed(0)}K capacity`}
          progress={loading ? undefined : (stats.attendance / stats.maxCapacity) * 100}
          loading={loading}
        />
        <StatCard
          icon="⏱️"
          label="Avg Wait"
          value={loading ? '' : `${stats.avgWait} min`}
          subtext="across all queues"
          loading={loading}
        />
        <StatCard
          icon="🔔"
          label="Active Alerts"
          value={loading ? '' : stats.alertCount}
          color={loading ? '' : alertBadgeColor}
          subtext={loading ? '' : stats.alertCount > 3 ? 'Requires attention' : 'Normal'}
          loading={loading}
        />
        <StatCard
          icon="🚪"
          label="Open Gates"
          value={loading ? '' : `${stats.gatesOpen} / ${stats.totalGates}`}
          color={loading ? '' : gateColor}
          subtext={loading ? '' : stats.gatesOpen >= 4 ? 'Good flow' : 'Limited access'}
          loading={loading}
        />
      </div>

      {/* Alert Feed */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-300">Recent Alerts</h3>
          <a href="/alerts" className="text-xs text-electric-500 hover:text-electric-400 font-medium">
            View all →
          </a>
        </div>
        <div className="space-y-2">
          {alerts.map((alert, i) => (
            <AlertFeedItem key={i} alert={alert} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
