import React, { useState, useEffect, useCallback } from 'react';

const INITIAL_QUEUES = [
  { id: 1, name: 'Gate A (North)', emoji: '🚪', baseWait: 18, basePeople: 420 },
  { id: 2, name: 'Gate B (South)', emoji: '🚪', baseWait: 5, basePeople: 95 },
  { id: 3, name: 'Gate C (East)', emoji: '🚪', baseWait: 24, basePeople: 580 },
  { id: 4, name: 'Food Court 1', emoji: '🍔', baseWait: 11, basePeople: 260 },
  { id: 5, name: 'Food Court 2', emoji: '🍕', baseWait: 16, basePeople: 390 },
  { id: 6, name: 'Restrooms Block A', emoji: '🚻', baseWait: 3, basePeople: 40 },
  { id: 7, name: 'Parking Exit P1', emoji: '🅿️', baseWait: 22, basePeople: 510 },
  { id: 8, name: 'Merchandise Store', emoji: '🛍️', baseWait: 7, basePeople: 120 },
];

function getWaitColor(wait) {
  if (wait < 8) return { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30', bar: 'bg-emerald-500' };
  if (wait <= 15) return { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/30', bar: 'bg-amber-500' };
  return { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', bar: 'bg-red-500' };
}

export default function QueueTracker() {
  const [queues, setQueues] = useState(
    INITIAL_QUEUES.map(q => ({ ...q, wait: q.baseWait, people: q.basePeople }))
  );
  const [sortAsc, setSortAsc] = useState(true);
  const [recommendations, setRecommendations] = useState({});
  const [loadingRec, setLoadingRec] = useState({});

  // Simulate live data fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setQueues(prev =>
        prev.map(q => {
          const waitDelta = Math.floor(Math.random() * 5) - 2;
          const peopleDelta = Math.floor(Math.random() * 40) - 20;
          return {
            ...q,
            wait: Math.max(1, q.baseWait + waitDelta),
            people: Math.max(10, q.basePeople + peopleDelta),
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const sortedQueues = [...queues].sort((a, b) =>
    sortAsc ? a.wait - b.wait : b.wait - a.wait
  );

  const fetchRecommendation = useCallback(async (queue) => {
    setLoadingRec(prev => ({ ...prev, [queue.id]: true }));
    try {
      const res = await fetch('/api/queue-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          queueName: queue.name,
          waitTime: queue.wait,
          peopleCount: queue.people,
        }),
      });
      const data = await res.json();
      setRecommendations(prev => ({
        ...prev,
        [queue.id]: data.recommendation,
      }));
    } catch {
      setRecommendations(prev => ({
        ...prev,
        [queue.id]: 'Unable to fetch recommendation. For the shortest wait, try Gate B (South) — typically under 5 minutes.',
      }));
    } finally {
      setLoadingRec(prev => ({ ...prev, [queue.id]: false }));
    }
  }, []);

  const maxWait = Math.max(...queues.map(q => q.wait), 1);

  return (
    <div className="space-y-4 page-enter">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Queue Tracker</h2>
          <p className="text-xs text-slate-400">Live wait times across the venue</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-emerald-400">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-spin-slow"></div>
            Live
          </div>
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-navy-800 border border-slate-700 rounded-lg hover:bg-navy-700 transition-colors"
          >
            Sort {sortAsc ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {sortedQueues.map((queue, index) => {
          const color = getWaitColor(queue.wait);
          const barWidth = (queue.wait / maxWait) * 100;

          return (
            <div
              key={queue.id}
              className="glass-card p-4 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{queue.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-white truncate">{queue.name}</h4>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${color.bg} ${color.text} border ${color.border}`}>
                      {queue.wait} min
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`progress-bar h-full rounded-full ${color.bar}`}
                        style={{ width: `${barWidth}%` }}
                      ></div>
                    </div>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap">
                      👤 {queue.people}
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Recommendation */}
              <div className="mt-3 flex items-start gap-2">
                <button
                  onClick={() => fetchRecommendation(queue)}
                  disabled={loadingRec[queue.id]}
                  className="text-xs font-medium text-electric-400 hover:text-electric-300 bg-electric-500/10 hover:bg-electric-500/20 px-3 py-1.5 rounded-lg transition-all disabled:opacity-50 whitespace-nowrap flex items-center gap-1.5 border border-electric-500/20"
                >
                  {loadingRec[queue.id] ? (
                    <>
                      <div className="w-3 h-3 border-2 border-electric-400 border-t-transparent rounded-full animate-spin"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>🤖 AI Advice</>
                  )}
                </button>
              </div>

              {recommendations[queue.id] && (
                <div className="mt-3 bg-electric-500/10 border border-electric-500/20 rounded-xl p-3 animate-fade-in">
                  <p className="text-xs text-slate-300 leading-relaxed">{recommendations[queue.id]}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
