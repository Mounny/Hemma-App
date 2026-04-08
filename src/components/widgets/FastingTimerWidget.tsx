'use client';

import { useEffect, useState, useRef } from 'react';
import { useFastingStore } from '@/store/fastingStore';

function TimerRing({
  progress,
  isFasting,
  size = 320,
  strokeWidth = 4,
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
      width="100%"
      height="100%"
      viewBox={`0 0 ${size} ${size}`}
      className="drop-shadow-sm w-full h-full max-w-sm mx-auto"
      style={{ minHeight: '300px' }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--color-blue-100)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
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
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={isFasting ? 'url(#blue-gradient-widget)' : 'var(--color-blue-200)'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        className={`transition-all duration-1000 ease-linear ${isFasting ? 'drop-shadow-[0_0_8px_rgba(37,99,235,0.4)] dark:drop-shadow-[0_0_15px_rgba(37,99,235,0.6)]' : ''}`}
      />
      <defs>
        <linearGradient id="blue-gradient-widget" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-blue-400)" />
          <stop offset="100%" stopColor="var(--color-blue-600)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function FastingTimerWidget() {
  const {
    isFasting,
    fastingHours,
    startFast,
    endFast,
    getTimeRemaining,
    loadFromStorage,
  } = useFastingStore();

  const [, setTick] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (isFasting) {
      intervalRef.current = setInterval(() => {
        setTick((t) => t + 1);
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

  const handleToggleFast = () => {
    if (isFasting) {
      endFast(remaining.progress > 0.5);
    } else {
      startFast();
    }
  };

  return (
    <div className="relative flex flex-col h-full w-full items-center justify-center p-6 md:p-10">
      <div className="relative flex w-full flex-1 items-center justify-center mb-6 min-h-[300px]">
        <TimerRing progress={remaining.progress} isFasting={isFasting} />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {isFasting ? (
            <div className="flex flex-col items-center mt-2">
              <span className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter text-slate-800 dark:text-slate-100 tabular-nums">
                {String(remaining.hours).padStart(2, '0')}:{String(remaining.minutes).padStart(2, '0')}:{String(remaining.seconds).padStart(2, '0')}
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-blue-400">
                Fasting
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center mt-4">
              <span className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter text-slate-800 dark:text-slate-100 tabular-nums">
                {String(fastingHours).padStart(2, '0')}:00:00
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                Ready to fast
              </p>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleToggleFast}
        className={`relative w-[80%] max-w-xs overflow-hidden rounded-full px-8 py-4 text-base font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 ${
          isFasting
            ? 'bg-slate-800 shadow-slate-800/20 hover:shadow-xl hover:shadow-slate-800/30'
            : 'bg-blue-600 shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30'
        }`}
      >
        <span className="relative tracking-wide">{isFasting ? 'End Fast' : 'Start Fast'}</span>
      </button>
    </div>
  );
}
