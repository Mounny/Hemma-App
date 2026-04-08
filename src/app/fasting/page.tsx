'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { useFastingStore } from '@/store/fastingStore';

/* ------------------------------------------------------------------ */
/*  Emergency Modal                                                    */
/* ------------------------------------------------------------------ */
function EmergencyModal({ onClose, onAcknowledge }: { onClose: () => void; onAcknowledge: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-sm animate-modal-in rounded-3xl bg-white p-8 shadow-2xl">
        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7 text-amber-500">
            <path
              fillRule="evenodd"
              d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
              clipRule="evenodd"
            />
          </svg>
        </div>

        <h3 className="mt-5 text-center text-lg font-bold text-slate-800">
          Healing is a process
        </h3>

        <p className="mt-3 text-center text-sm leading-relaxed text-slate-500">
          If you are dizzy, break your fast with{' '}
          <span className="font-semibold text-blue-700">3 dates</span> and a glass of water with{' '}
          <span className="font-semibold text-blue-700">1 spoon of honey</span>.
          Resume protocol tomorrow.
        </p>

        <button
          id="emergency-acknowledge-btn"
          onClick={onAcknowledge}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98]"
        >
          Acknowledge
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Circular Timer Ring (SVG)                                          */
/* ------------------------------------------------------------------ */
function TimerRing({
  progress,
  isFasting,
  size = 320,
  strokeWidth = 3,
}: {
  progress: number;
  isFasting: boolean;
  size?: number;
  strokeWidth?: number;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="drop-shadow-sm"
    >
      {/* Background track */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--color-blue-100)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />

      {/* Glowing background for active state */}
      {isFasting && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-blue-300)"
          strokeWidth={strokeWidth * 4}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          opacity={0.15}
          className="transition-all duration-1000 ease-out"
        />
      )}

      {/* Progress arc with drop shadow for active */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={isFasting ? 'url(#blue-gradient)' : 'var(--color-blue-200)'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        className={`transition-all duration-1000 ease-linear ${isFasting ? 'drop-shadow-[0_0_8px_rgba(37,99,235,0.4)] dark:drop-shadow-[0_0_15px_rgba(37,99,235,0.6)]' : ''}`}
      />

      {/* Gradient definition */}
      <defs>
        <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-blue-400)" />
          <stop offset="100%" stopColor="var(--color-blue-600)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* Removed TimeSegment */

/* ------------------------------------------------------------------ */
/*  Weekly Streak Dots                                                 */
/* ------------------------------------------------------------------ */
function WeeklyStreak() {
  const getDailyLog = useFastingStore((s) => s.getDailyLog);
  const [log, setLog] = useState<{ date: string; success: boolean }[]>([]);

  useEffect(() => {
    setLog(getDailyLog());
  }, [getDailyLog]);

  // Last 7 days
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().split('T')[0];
    const entry = log.find((l) => l.date === key);
    const dayLabel = d.toLocaleDateString('en', { weekday: 'narrow' });
    return { key, dayLabel, success: entry?.success ?? null };
  });

  return (
    <div className="flex items-center justify-center gap-3">
      {days.map((d) => (
        <div key={d.key} className="flex flex-col items-center gap-1.5">
          <div
            className={`h-3.5 w-3.5 rounded-full transition-colors ${
              d.success === true
                ? 'bg-blue-500 shadow-sm shadow-blue-500/40'
                : d.success === false
                ? 'bg-red-300'
                : 'bg-blue-100'
            }`}
          />
          <span className="text-[10px] font-medium text-slate-400">{d.dayLabel}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */
export default function FastingPage() {
  const {
    isFasting,
    fastingHours,
    eatingHours,
    startFast,
    endFast,
    emergencyBreak,
    getTimeRemaining,
    getElapsed,
    loadFromStorage,
  } = useFastingStore();

  const [showModal, setShowModal] = useState(false);
  const [, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load persisted timer state
  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  // Tick every second while fasting
  useEffect(() => {
    if (isFasting) {
      intervalRef.current = setInterval(() => {
        setTick((t) => t + 1);

        // Auto-complete fast when time is up
        const { totalMs } = getTimeRemaining();
        if (totalMs <= 0) {
          endFast(true);
        }
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isFasting, endFast, getTimeRemaining]);

  const remaining = getTimeRemaining();
  const elapsed = getElapsed();

  const handleToggleFast = () => {
    if (isFasting) {
      // End fast early — counts as success if > 50% done
      endFast(remaining.progress > 0.5);
    } else {
      startFast();
    }
  };

  const handleEmergencyAcknowledge = () => {
    emergencyBreak();
    setShowModal(false);
  };

  return (
    <>
      <div className="flex flex-col items-center gap-6 pt-2">
        {/* Title */}
        <div className="text-center">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
            HemmApp Fasting
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {fastingHours}:{eatingHours} Protocol
          </p>
        </div>

        {/* Timer Circle */}
        <div className="relative flex w-full items-center justify-center py-6">
          <TimerRing progress={remaining.progress} isFasting={isFasting} />

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {isFasting ? (
              <div className="flex flex-col items-center mt-2">
                {/* Massive Thin Countdown */}
                <span className="text-6xl font-light tracking-tighter text-slate-800 dark:text-slate-100 tabular-nums">
                  {String(remaining.hours).padStart(2, '0')}:{String(remaining.minutes).padStart(2, '0')}:{String(remaining.seconds).padStart(2, '0')}
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-blue-400">
                  Fasting
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-500 shadow-sm dark:bg-[#1e293b] dark:text-blue-400">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-6xl font-light tracking-tighter text-slate-800 dark:text-slate-100 tabular-nums">
                  {String(fastingHours).padStart(2, '0')}:00:00
                </span>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  Ready to fast
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Button */}
        <button
          id="fasting-toggle-btn"
          onClick={handleToggleFast}
          className={`relative w-[80%] max-w-sm overflow-hidden rounded-full px-8 py-5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 ${
            isFasting
              ? 'bg-slate-800 shadow-slate-800/20 hover:shadow-xl hover:shadow-slate-800/30'
              : 'bg-blue-600 shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30'
          }`}
        >
          <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <span className="relative tracking-wide">{isFasting ? 'End Fast' : 'Start Fast'}</span>
        </button>

        {/* Elapsed / Info Row */}
        {isFasting && (
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-xs font-medium text-slate-400">Elapsed</p>
              <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-700 dark:text-slate-200">
                {String(elapsed.hours).padStart(2, '0')}:{String(elapsed.minutes).padStart(2, '0')}:{String(elapsed.seconds).padStart(2, '0')}
              </p>
            </div>
            <div className="h-8 w-px bg-blue-200 dark:bg-slate-700" />
            <div className="text-center">
              <p className="text-xs font-medium text-slate-400">Target</p>
              <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-700 dark:text-slate-200">
                {fastingHours}:00:00
              </p>
            </div>
            <div className="h-8 w-px bg-blue-200 dark:bg-slate-700" />
            <div className="text-center">
              <p className="text-xs font-medium text-slate-400">Progress</p>
              <p className="mt-0.5 text-sm font-bold tabular-nums text-blue-600 dark:text-blue-400">
                {Math.round(remaining.progress * 100)}%
              </p>
            </div>
          </div>
        )}

        {/* Emergency break button */}
        {isFasting && (
          <button
            id="emergency-break-btn"
            onClick={() => setShowModal(true)}
            className="text-sm font-medium text-red-400 transition-colors hover:text-red-500"
          >
            Emergency Break Fast
          </button>
        )}

        {/* Weekly Streak */}
        <div className="w-full rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6">
          <h3 className="mb-4 text-center text-sm font-semibold text-slate-900 dark:text-white">
            This Week
          </h3>
          <WeeklyStreak />
        </div>

        {/* Fasting Window Info Card */}
        <div className="w-full rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-blue-50 dark:bg-slate-800/80 p-4 text-center">
              <div className="flex items-center justify-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-blue-500">
                  <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.061l1.06-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.06ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.06 1.06l1.06 1.06Z" />
                </svg>
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">Fasting</span>
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">{fastingHours}h</p>
              <p className="mt-0.5 text-[10px] text-slate-400">No food intake</p>
            </div>
            <div className="rounded-xl bg-blue-50 dark:bg-slate-800/80 p-4 text-center">
              <div className="flex items-center justify-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-blue-500">
                  <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15ZM10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM15.657 5.404a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.061l1.06-1.06ZM6.464 14.596a.75.75 0 1 0-1.06-1.06l-1.06 1.06a.75.75 0 0 0 1.06 1.06l1.06-1.06ZM18 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 18 10ZM5 10a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5 10ZM14.596 15.657a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 1 0-1.06 1.06l1.06 1.06ZM5.404 6.464a.75.75 0 0 0 1.06-1.06l-1.06-1.06a.75.75 0 1 0-1.06 1.06l1.06 1.06Z" />
                </svg>
                <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">Eating</span>
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">{eatingHours}h</p>
              <p className="mt-0.5 text-[10px] text-slate-400">Eating window</p>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Modal */}
      {showModal && (
        <EmergencyModal
          onClose={() => setShowModal(false)}
          onAcknowledge={handleEmergencyAcknowledge}
        />
      )}
    </>
  );
}
