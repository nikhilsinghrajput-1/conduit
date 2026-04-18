import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import CrowdMap from './components/CrowdMap.jsx';
import QueueTracker from './components/QueueTracker.jsx';
import Navigation from './components/Navigation.jsx';
import Alerts from './components/Alerts.jsx';
import AIAssistant from './components/AIAssistant.jsx';

// Toast notification component
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'warning' ? 'bg-amber-500/90' : type === 'safety' ? 'bg-red-500/90' : 'bg-electric-500/90';

  return (
    <div className={`toast-enter ${bgColor} text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm backdrop-blur-sm`}>
      <span className="text-lg">
        {type === 'warning' ? '⚠️' : type === 'safety' ? '🚨' : 'ℹ️'}
      </span>
      <p className="text-sm font-medium flex-1">{message}</p>
      <button onClick={onClose} className="text-white/80 hover:text-white text-lg leading-none">&times;</button>
    </div>
  );
}

// Page transition wrapper
function PageWrapper({ children }) {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      {children}
    </div>
  );
}

function AppContent() {
  const [toasts, setToasts] = useState([]);
  const location = useLocation();

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev.slice(-2), { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Simulate periodic new alerts as toast notifications
  useEffect(() => {
    const alertMessages = [
      { msg: 'Gate C congestion increasing — consider Gate B', type: 'warning' },
      { msg: 'Food Court 2 wait time dropped to 12 min', type: 'info' },
      { msg: 'Parking Exit P1 backup clearing', type: 'info' },
      { msg: 'East Stand at 94% capacity', type: 'warning' },
      { msg: 'Free shuttle from Gate B in 5 minutes', type: 'info' },
    ];
    let idx = 0;
    const interval = setInterval(() => {
      const alert = alertMessages[idx % alertMessages.length];
      addToast(alert.msg, alert.type);
      idx++;
    }, 25000);
    return () => clearInterval(interval);
  }, [addToast]);

  const navItems = [
    { path: '/', icon: '🏠', label: 'Home' },
    { path: '/crowd', icon: '🗺️', label: 'Map' },
    { path: '/queues', icon: '⏱️', label: 'Queues' },
    { path: '/navigate', icon: '🧭', label: 'Navigate' },
    { path: '/alerts', icon: '🔔', label: 'Alerts' },
    { path: '/assistant', icon: '🤖', label: 'AI' },
  ];

  return (
    <div className="min-h-screen bg-navy-900 text-slate-100 pb-20 md:pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-navy-900/90 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-electric-500/25">
              AQ
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">
                Arena<span className="text-electric-500">IQ</span>
              </h1>
              <p className="text-[10px] text-slate-400 -mt-0.5">Wankhede Stadium, Mumbai</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-medium">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full live-dot"></div>
              LIVE
            </div>
            <div className="text-xs text-slate-400 font-mono hidden sm:block">
              {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </header>

      {/* Toast Notifications */}
      <div className="fixed top-16 right-4 z-50 flex flex-col gap-2">
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => removeToast(toast.id)} />
        ))}
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-4">
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/crowd" element={<CrowdMap />} />
            <Route path="/queues" element={<QueueTracker />} />
            <Route path="/navigate" element={<Navigation />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/assistant" element={<AIAssistant />} />
          </Routes>
        </PageWrapper>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-navy-800/95 backdrop-blur-xl border-t border-slate-700/50 pb-safe">
        <div className="max-w-4xl mx-auto px-2 py-1">
          <div className="flex items-center justify-around">
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `nav-item flex flex-col items-center py-2 px-3 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'active text-electric-500'
                      : 'text-slate-400 hover:text-slate-200'
                  }`
                }
              >
                <span className="text-lg mb-0.5">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
