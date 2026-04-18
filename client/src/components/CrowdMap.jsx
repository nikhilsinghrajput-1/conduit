import React, { useState } from 'react';

const ZONES = [
  { id: 'north', name: 'North Stand', occupancy: 85, wait: '18 min', recommendation: 'North Stand is nearing capacity. Consider West Stand for 4x less congestion and better sightlines from Sections 25-28.' },
  { id: 'south', name: 'South Stand', occupancy: 40, wait: '6 min', recommendation: 'South Stand has excellent availability. Quick entry through Gate B with minimal wait. Great choice!' },
  { id: 'east', name: 'East Stand', occupancy: 92, wait: '24 min', recommendation: 'Avoid East Stand — at 92% capacity with long queues. Redirect to West Stand for 4x faster entry and open seating.' },
  { id: 'west', name: 'West Stand', occupancy: 28, wait: '3 min', recommendation: 'West Stand is the best option right now! Only 28% full with virtually no wait. Enter via the West Concourse.' },
  { id: 'foodA', name: 'Food Court A', occupancy: 65, wait: '11 min', recommendation: 'Food Court A has moderate wait times. For faster service, try the snack kiosks near Section 18 — typically 3 min wait.' },
  { id: 'foodB', name: 'Food Court B', occupancy: 78, wait: '16 min', recommendation: 'Food Court B is getting crowded. Food Court A is 13% less congested, or try the mobile ordering kiosks to skip the line.' },
];

function getZoneClass(occupancy) {
  if (occupancy >= 80) return 'zone-high';
  if (occupancy >= 40) return 'zone-moderate';
  return 'zone-low';
}

function getZoneColor(occupancy) {
  if (occupancy >= 80) return { bg: 'bg-red-500/20', text: 'text-red-400', label: 'High', dot: 'bg-red-500' };
  if (occupancy >= 40) return { bg: 'bg-amber-500/20', text: 'text-amber-400', label: 'Moderate', dot: 'bg-amber-500' };
  return { bg: 'bg-emerald-500/20', text: 'text-emerald-400', label: 'Low', dot: 'bg-emerald-500' };
}

export default function CrowdMap() {
  const [selectedZone, setSelectedZone] = useState(null);

  const selected = ZONES.find(z => z.id === selectedZone);

  return (
    <div className="space-y-4 page-enter">
      <div>
        <h2 className="text-lg font-bold">Crowd Density Map</h2>
        <p className="text-xs text-slate-400">Tap any zone for details • Live data</p>
      </div>

      <div className="relative">
        {/* SVG Stadium Map */}
        <div className="glass-card p-4 overflow-hidden">
          <svg viewBox="0 0 500 380" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
            {/* Stadium outline */}
            <ellipse cx="250" cy="190" rx="230" ry="170" fill="none" stroke="#334155" strokeWidth="3" />

            {/* Pitch */}
            <ellipse cx="250" cy="190" rx="90" ry="55" className="zone-pitch" opacity="0.7" />
            <ellipse cx="250" cy="190" rx="90" ry="55" fill="none" stroke="#15803d" strokeWidth="1.5" />
            {/* Pitch markings */}
            <line x1="250" y1="135" x2="250" y2="245" stroke="#15803d" strokeWidth="1" opacity="0.6" />
            <circle cx="250" cy="190" r="15" fill="none" stroke="#15803d" strokeWidth="1" opacity="0.6" />

            {/* North Stand (top) */}
            <path
              d="M 100 60 Q 250 10 400 60 L 380 110 Q 250 70 120 110 Z"
              className={getZoneClass(85)}
              onClick={() => setSelectedZone('north')}
              opacity="0.75"
            />
            <text x="250" y="78" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" className="pointer-events-none">
              North Stand
            </text>
            <text x="250" y="93" textAnchor="middle" fill="white" fontSize="9" opacity="0.8" className="pointer-events-none">
              85%
            </text>

            {/* South Stand (bottom) */}
            <path
              d="M 120 270 Q 250 310 380 270 L 400 320 Q 250 370 100 320 Z"
              className={getZoneClass(40)}
              onClick={() => setSelectedZone('south')}
              opacity="0.75"
            />
            <text x="250" y="300" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" className="pointer-events-none">
              South Stand
            </text>
            <text x="250" y="315" textAnchor="middle" fill="white" fontSize="9" opacity="0.8" className="pointer-events-none">
              40%
            </text>

            {/* East Stand (right) */}
            <path
              d="M 380 110 Q 430 190 380 270 L 440 290 Q 490 190 440 90 Z"
              className={getZoneClass(92)}
              onClick={() => setSelectedZone('east')}
              opacity="0.75"
            />
            <text x="425" y="186" textAnchor="middle" fill="white" fontSize="10" fontWeight="600" className="pointer-events-none" transform="rotate(90, 425, 186)">
              East Stand
            </text>
            <text x="425" y="200" textAnchor="middle" fill="white" fontSize="9" opacity="0.8" className="pointer-events-none" transform="rotate(90, 425, 200)">
              92%
            </text>

            {/* West Stand (left) */}
            <path
              d="M 120 110 Q 70 190 120 270 L 60 290 Q 10 190 60 90 Z"
              className={getZoneClass(28)}
              onClick={() => setSelectedZone('west')}
              opacity="0.75"
            />
            <text x="75" y="186" textAnchor="middle" fill="white" fontSize="10" fontWeight="600" className="pointer-events-none" transform="rotate(-90, 75, 186)">
              West Stand
            </text>
            <text x="75" y="200" textAnchor="middle" fill="white" fontSize="9" opacity="0.8" className="pointer-events-none" transform="rotate(-90, 75, 200)">
              28%
            </text>

            {/* Food Court A (top-right) */}
            <rect
              x="390" y="40" width="65" height="35" rx="6"
              className={getZoneClass(65)}
              onClick={() => setSelectedZone('foodA')}
              opacity="0.75"
            />
            <text x="422" y="55" textAnchor="middle" fill="white" fontSize="8" fontWeight="500" className="pointer-events-none">
              Food A
            </text>
            <text x="422" y="67" textAnchor="middle" fill="white" fontSize="8" opacity="0.8" className="pointer-events-none">
              65%
            </text>

            {/* Food Court B (top-left) */}
            <rect
              x="45" y="40" width="65" height="35" rx="6"
              className={getZoneClass(78)}
              onClick={() => setSelectedZone('foodB')}
              opacity="0.75"
            />
            <text x="77" y="55" textAnchor="middle" fill="white" fontSize="8" fontWeight="500" className="pointer-events-none">
              Food B
            </text>
            <text x="77" y="67" textAnchor="middle" fill="white" fontSize="8" opacity="0.8" className="pointer-events-none">
              78%
            </text>

            {/* Gate markers */}
            <circle cx="250" cy="22" r="10" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            <text x="250" y="26" textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="700">A</text>

            <circle cx="250" cy="358" r="10" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            <text x="250" y="362" textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="700">B</text>

            <circle cx="478" cy="190" r="10" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            <text x="478" y="194" textAnchor="middle" fill="#60a5fa" fontSize="8" fontWeight="700">C</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-red-500"></div>
            <span className="text-[11px] text-slate-400">High (&gt;80%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-amber-500"></div>
            <span className="text-[11px] text-slate-400">Moderate (40-80%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm bg-emerald-500"></div>
            <span className="text-[11px] text-slate-400">Low (&lt;40%)</span>
          </div>
        </div>
      </div>

      {/* Side Panel — Zone Details */}
      {selected && (
        <div className="glass-card p-5 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${getZoneColor(selected.occupancy).dot}`}></div>
              <h3 className="font-bold text-white">{selected.name}</h3>
            </div>
            <button
              onClick={() => setSelectedZone(null)}
              className="text-slate-400 hover:text-white text-sm transition-colors w-7 h-7 flex items-center justify-center rounded-lg hover:bg-slate-700"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-navy-900/60 rounded-xl p-3">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Occupancy</p>
              <p className="text-lg font-bold">{selected.occupancy}%</p>
              <div className="mt-2 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`progress-bar h-full rounded-full ${
                    selected.occupancy >= 80 ? 'bg-red-500' : selected.occupancy >= 40 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${selected.occupancy}%` }}
                ></div>
              </div>
            </div>
            <div className="bg-navy-900/60 rounded-xl p-3">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Est. Entry Wait</p>
              <p className="text-lg font-bold">{selected.wait}</p>
              <p className={`text-xs mt-1 ${getZoneColor(selected.occupancy).text}`}>
                {getZoneColor(selected.occupancy).label} density
              </p>
            </div>
          </div>

          <div className="bg-electric-500/10 border border-electric-500/20 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm">🤖</span>
              <p className="text-xs font-semibold text-electric-400">AI Recommendation</p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{selected.recommendation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
