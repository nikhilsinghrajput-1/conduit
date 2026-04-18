import React, { useState } from 'react';

const FROM_LOCATIONS = [
  { id: 'gateA', label: 'Gate A (North)' },
  { id: 'gateB', label: 'Gate B (South)' },
  { id: 'gateC', label: 'Gate C (East)' },
  { id: 'parking', label: 'Parking Area' },
  { id: 'mainEntrance', label: 'Main Entrance' },
];

const TO_LOCATIONS = [
  { id: 'seat', label: 'My Seat (Section 16, Row H)' },
  { id: 'foodCourt', label: 'Food Court 1' },
  { id: 'restroom', label: 'Restroom' },
  { id: 'firstAid', label: 'First Aid' },
  { id: 'exit', label: 'Exit' },
];

const ROUTES = {
  'gateA-seat': {
    steps: [
      { icon: '➡️', instruction: 'Enter through Gate A, proceed straight past the security checkpoint', time: '2 min' },
      { icon: '⬆️', instruction: 'Walk along the North Concourse toward Section 16', time: '3 min' },
      { icon: '⬇️', instruction: 'Take the stairs down to Row H — your seat is mid-row on the left', time: '1 min' },
    ],
    total: '~6 min walk',
    warning: null,
  },
  'gateA-foodCourt': {
    steps: [
      { icon: '➡️', instruction: 'Enter Gate A, turn right toward the East Concourse', time: '1 min' },
      { icon: '⬆️', instruction: 'Walk along the concourse past Sections 10-14', time: '4 min' },
      { icon: '📍', instruction: 'Food Court 1 is on your right, just past the merchandise stall', time: '1 min' },
    ],
    total: '~6 min walk',
    warning: 'Route passes near East Stand (92% congested). Consider using Food Court 2 via the West Concourse for less crowding.',
  },
  'gateC-foodCourt': {
    steps: [
      { icon: '➡️', instruction: 'Enter through Gate C, turn right', time: '1 min' },
      { icon: '⬆️', instruction: 'Walk along East Concourse past Section 12', time: '3 min' },
      { icon: '📍', instruction: 'Food Court 1 is on your left, past the merchandise stall', time: '1 min' },
    ],
    total: '~5 min walk',
    warning: 'Gate C area is heavily congested (580 people). Consider entering via Gate B (5 min wait) and walking across.',
  },
  'gateC-seat': {
    steps: [
      { icon: '➡️', instruction: 'Enter through Gate C after the security check', time: '2 min' },
      { icon: '⬅️', instruction: 'Turn left along the East Concourse toward Section 16', time: '4 min' },
      { icon: '⬇️', instruction: 'Take the stairs down to Row H — your seat is in the center block', time: '1 min' },
    ],
    total: '~7 min walk',
    warning: 'East Stand is at 92% capacity. Expect slow foot traffic along the concourse.',
  },
  'gateB-seat': {
    steps: [
      { icon: '➡️', instruction: 'Enter through Gate B — shortest wait time!', time: '1 min' },
      { icon: '⬆️', instruction: 'Walk along the South Concourse and turn right at Section 20', time: '4 min' },
      { icon: '⬇️', instruction: 'Continue to Section 16, take stairs down to Row H', time: '2 min' },
    ],
    total: '~7 min walk',
    warning: null,
  },
  'parking-exit': {
    steps: [
      { icon: '🚗', instruction: 'Head to Parking Exit P2 on the south side (P1 has 22 min backup)', time: '2 min' },
      { icon: '➡️', instruction: 'Follow signs for South Exit via Gate B concourse', time: '3 min' },
      { icon: '📍', instruction: 'P2 exit connects to the main road — turn left for highway access', time: '2 min' },
    ],
    total: '~7 min walk',
    warning: 'Avoid Parking Exit P1 — major backup of 510 vehicles. P2 (south) is clear.',
  },
  'mainEntrance-restroom': {
    steps: [
      { icon: '➡️', instruction: 'From the Main Entrance, proceed past the ticket counters', time: '1 min' },
      { icon: '⬅️', instruction: 'Turn left at the first corridor — follow restroom signs', time: '1 min' },
      { icon: '📍', instruction: 'Restrooms Block A is at the end of the corridor on your right', time: '1 min' },
    ],
    total: '~3 min walk',
    warning: null,
  },
  'mainEntrance-firstAid': {
    steps: [
      { icon: '➡️', instruction: 'From Main Entrance, head toward the North Concourse', time: '2 min' },
      { icon: '⬆️', instruction: 'Walk past Section 12 to Section 14', time: '3 min' },
      { icon: '📍', instruction: 'First Aid post is at Section 14, Row F — look for the red cross sign', time: '1 min' },
    ],
    total: '~6 min walk',
    warning: null,
  },
};

// Accessible route alternatives
const ACCESSIBLE_ROUTES = {
  'gateA-seat': {
    steps: [
      { icon: '♿', instruction: 'Enter through Gate A accessible entrance (left side)', time: '2 min' },
      { icon: '➡️', instruction: 'Take the ramp to the North Concourse main level', time: '2 min' },
      { icon: '⬆️', instruction: 'Follow the accessible path to Section 16 — elevators available', time: '4 min' },
      { icon: '📍', instruction: 'Take the elevator to Row H level — accessible seating on the right', time: '2 min' },
    ],
    total: '~10 min walk',
    warning: null,
  },
};

function getRouteKey(from, to) {
  return `${from}-${to}`;
}

// Generate a default route
function generateDefaultRoute(from, to) {
  const fromLabel = FROM_LOCATIONS.find(l => l.id === from)?.label || from;
  const toLabel = TO_LOCATIONS.find(l => l.id === to)?.label || to;
  return {
    steps: [
      { icon: '➡️', instruction: `Exit ${fromLabel} and proceed to the main concourse`, time: '2 min' },
      { icon: '⬆️', instruction: `Follow directional signs toward ${toLabel}`, time: '4 min' },
      { icon: '📍', instruction: `${toLabel} is on this level — ask a steward if needed`, time: '1 min' },
    ],
    total: '~7 min walk',
    warning: null,
  };
}

export default function Navigation() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [accessible, setAccessible] = useState(false);
  const [route, setRoute] = useState(null);
  const [showRoute, setShowRoute] = useState(false);

  const findRoute = () => {
    if (!from || !to) return;
    const key = getRouteKey(from, to);

    if (accessible && ACCESSIBLE_ROUTES[key]) {
      setRoute(ACCESSIBLE_ROUTES[key]);
    } else if (ROUTES[key]) {
      setRoute(ROUTES[key]);
    } else {
      setRoute(generateDefaultRoute(from, to));
    }
    setShowRoute(true);
  };

  return (
    <div className="space-y-4 page-enter">
      <div>
        <h2 className="text-lg font-bold">Smart Navigation</h2>
        <p className="text-xs text-slate-400">AI-powered wayfinding in the venue</p>
      </div>

      {/* Route Input */}
      <div className="glass-card p-5 space-y-4">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">From</label>
            <select
              value={from}
              onChange={(e) => { setFrom(e.target.value); setShowRoute(false); }}
              className="w-full bg-navy-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/50 transition-colors appearance-none"
            >
              <option value="">Select starting point</option>
              {FROM_LOCATIONS.map(loc => (
                <option key={loc.id} value={loc.id}>{loc.label}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-navy-900 border border-slate-700 flex items-center justify-center text-slate-400">
              ↓
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5 block">To</label>
            <select
              value={to}
              onChange={(e) => { setTo(e.target.value); setShowRoute(false); }}
              className="w-full bg-navy-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:border-electric-500 focus:outline-none focus:ring-1 focus:ring-electric-500/50 transition-colors appearance-none"
            >
              <option value="">Select destination</option>
              {TO_LOCATIONS.map(loc => (
                <option key={loc.id} value={loc.id}>{loc.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Accessible route toggle */}
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className={`w-10 h-5 rounded-full transition-colors relative ${accessible ? 'bg-electric-500' : 'bg-slate-600'}`}>
            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform shadow-sm ${accessible ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
          </div>
          <span className="text-sm text-slate-300 group-hover:text-white transition-colors">
            ♿ Need accessible route (avoid stairs)
          </span>
        </label>

        <button
          onClick={findRoute}
          disabled={!from || !to}
          className="w-full py-3 bg-gradient-to-r from-electric-500 to-electric-600 text-white font-semibold rounded-xl hover:from-electric-600 hover:to-electric-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-electric-500/25 active:scale-[0.98]"
        >
          🧭 Find Route
        </button>
      </div>

      {/* Route Results */}
      {showRoute && route && (
        <div className="space-y-3 animate-slide-up">
          {/* Warning */}
          {route.warning && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
              <span className="text-lg">⚠️</span>
              <p className="text-sm text-amber-300 leading-relaxed">{route.warning}</p>
            </div>
          )}

          {/* Steps */}
          <div className="space-y-2">
            {route.steps.map((step, i) => (
              <div
                key={i}
                className="glass-card p-4 flex items-start gap-3 animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-8 h-8 rounded-full bg-electric-500/20 flex items-center justify-center text-sm font-bold text-electric-400 shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{step.icon}</span>
                    <p className="text-sm text-slate-200 leading-relaxed">{step.instruction}</p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 bg-navy-900/60 px-2 py-1 rounded-lg whitespace-nowrap">
                  {step.time}
                </span>
              </div>
            ))}
          </div>

          {/* Total Time */}
          <div className="glass-card p-4 text-center">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Total Estimated Time</p>
            <p className="text-xl font-bold text-electric-400">{route.total}</p>
            {accessible && (
              <p className="text-xs text-slate-400 mt-1">♿ Accessible route — elevator and ramp access</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
