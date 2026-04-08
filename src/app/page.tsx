'use client';

import { useEffect, useState } from 'react';
import { useDayStore } from '@/store/dayStore';
import { useChecklistStore, type ChecklistDay } from '@/store/checklistStore';
import { useActivityStore } from '@/store/activityStore';
import FastingTimerWidget from '@/components/widgets/FastingTimerWidget';
import SymptomsChartWidget from '@/components/widgets/SymptomsChartWidget';
import HabitsWidget from '@/components/widgets/HabitsWidget';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/* ------------------------------------------------------------------ */
/*  Checklist Item                                                     */
/* ------------------------------------------------------------------ */
interface ChecklistItemProps {
  id: string;
  label: string;
  sublabel: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}

function ChecklistItem({ id, label, sublabel, checked, onChange, disabled }: ChecklistItemProps) {
  return (
    <button
      id={id}
      onClick={onChange}
      disabled={disabled}
      className={`group flex w-full items-start gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ${
        checked
          ? 'bg-blue-50 shadow-sm shadow-blue-100/50 scale-[0.99] dark:bg-blue-900/20 dark:shadow-blue-900/50'
          : 'bg-white/40 hover:bg-white/80 hover:shadow-sm dark:bg-slate-800/40 dark:hover:bg-slate-800/80'
      } ${disabled ? 'cursor-default opacity-80' : 'cursor-pointer active:scale-95'}`}
    >
      {/* Custom checkbox */}
      <div
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
          checked
            ? 'bg-white dark:bg-slate-800 scale-110 shadow-md shadow-blue-300/50 dark:shadow-none'
            : 'border-2 border-slate-200 bg-white/50 group-hover:border-blue-300'
        }`}
      >
        {checked && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3.5 w-3.5 text-blue-500 animate-check-pop"
          >
            <path
              fillRule="evenodd"
              d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>

      <div className="min-w-0">
        <p
          className={`text-sm font-medium leading-snug transition-colors duration-200 ${
            checked ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          {label}
        </p>
        <p className="mt-0.5 text-xs text-slate-400">{sublabel}</p>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Anti-Inflammation Checklist Card                                   */
/* ------------------------------------------------------------------ */
function AntiInflammationChecklist() {
  const { today, loadFromStorage, toggle, isAllChecked } = useChecklistStore();
  const [allDone, setAllDone] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  // Watch for all-checked state
  useEffect(() => {
    const done = isAllChecked();
    setAllDone(done);
    if (done) {
      // Small delay so the last checkbox animation plays first
      const t = setTimeout(() => setShowSuccess(true), 400);
      return () => clearTimeout(t);
    } else {
      setShowSuccess(false);
    }
  }, [today, isAllChecked]);

  const items: {
    key: keyof Omit<ChecklistDay, 'date'>;
    id: string;
    label: string;
    sublabel: string;
    disabled?: boolean;
  }[] = [
    {
      key: 'fasted14h',
      id: 'check-fasting',
      label: 'Did I fast for at least 14 hours?',
      sublabel: 'Auto-checked when your fasting timer completes',
    },
    {
      key: 'avoidedFlour',
      id: 'check-flour',
      label: 'Did I avoid all white flour?',
      sublabel: 'Bread, pasta, pastries',
    },
    {
      key: 'avoidedDairy',
      id: 'check-dairy',
      label: 'Did I avoid all white dairy?',
      sublabel: 'Milk, yogurt, white cheese',
    },
    {
      key: 'keptMealsSimple',
      id: 'check-meals',
      label: 'Did I keep my meals simple?',
      sublabel: 'Protein + Rice + Veg',
    },
  ];

  const checkedCount = [today.fasted14h, today.avoidedFlour, today.avoidedDairy, today.keptMealsSimple].filter(Boolean).length;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 transition-all duration-700 md:hover:-translate-y-1 md:hover:shadow-xl ${
        allDone
          ? 'ring-2 ring-blue-300/50 animate-success-glow'
          : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-blue-600">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Anti-Inflammation Checklist
          </h3>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-blue-600">
          {checkedCount}/4
        </span>
      </div>

      {/* Checklist items */}
      <div className="flex flex-col gap-2 px-4 py-3">
        {items.map((item) => (
          <ChecklistItem
            key={item.key}
            id={item.id}
            label={item.label}
            sublabel={item.sublabel}
            checked={today[item.key]}
            onChange={() => toggle(item.key)}
            disabled={item.disabled}
          />
        ))}
      </div>

      {/* Success message */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          showSuccess ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-5 mb-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100/60 px-4 py-3">
          <p className="text-center text-sm font-medium text-blue-700">
            🌿 Inflammation is dropping. Great job.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  DASHBOARD PAGE                                                     */
/* ------------------------------------------------------------------ */
export default function Dashboard() {
  const { currentDay, getPhase } = useDayStore();
  const phase = getPhase();

  // Activity Store
  const { today: activityToday, loadFromStorage: loadActivity, toggleWalk } = useActivityStore();
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  const handleLockedClick = () => {
    setIsShaking(false);
    setTimeout(() => setIsShaking(true), 10);
    setTimeout(() => setIsShaking(false), 400); // clear after animation ends
  };

  const phaseProgress =
    ((currentDay - phase.startDay) / (phase.endDay - phase.startDay + 1)) * 100;
  const overallProgress = (currentDay / 180) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
      {/* Greeting */}
      <div className="md:col-span-12">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
          {getGreeting()} 👋
        </h2>
        <p className="mt-1 text-sm md:text-base text-slate-500 dark:text-slate-400 transition-colors duration-500 font-medium">
          Welcome to <span className="text-blue-600 dark:text-blue-400 font-bold">HemmApp</span>. Your journey of determination starts here.
        </p>
      </div>

      {/* Row 1: Fasting Timer & Checklist */}
      <div className="md:col-span-8 flex flex-col rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-xl overflow-hidden min-h-[400px]">
        <FastingTimerWidget />
      </div>

      <div className="md:col-span-4 flex flex-col h-full">
        <AntiInflammationChecklist />
      </div>

      {/* Row 2: Symptoms Chart & Habits Widget */}
      <div className="md:col-span-4 h-full">
        <HabitsWidget />
      </div>

      <div className="md:col-span-4 flex flex-col rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 md:p-8 transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-xl">
        <h3 className="mb-6 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          7-Day Inflammation Trend
        </h3>
        <SymptomsChartWidget />
      </div>

      <div className="md:col-span-4 flex flex-col gap-6 md:gap-8">
        {/* Activity Log */}
        <div className="rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 md:p-8 transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-blue-600">
                  <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM5.94 8.756a.75.75 0 0 1 .304-1.018l2.5-1.363a.75.75 0 0 1 .808.064l1.644 1.175 2.215-1.938a.75.75 0 0 1 .982 1.127l-2.614 2.288a.75.75 0 0 1-.884.058l-1.742-1.245-1.579.86a.75.75 0 0 1-1.018-.304l-.616-1.127V8a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h.336L5.94 8.756Z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Activity Log
              </h3>
            </div>
            {currentDay >= 31 && (
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-600">
                Unlocked
              </span>
            )}
          </div>

          {currentDay < 31 ? (
            /* Locked State */
            <div
              onClick={handleLockedClick}
              className={`flex cursor-pointer select-none items-start gap-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-4 transition-colors hover:bg-slate-100/50 dark:hover:bg-slate-800/80 ${
                isShaking ? 'animate-shake' : ''
              }`}
            >
              <div className="mt-0.5 shrink-0 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
                  <path fillRule="evenodd" d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Locked in Phase 1</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Exercise is locked. Your only job right now is resting and healing your gut.
                </p>
              </div>
            </div>
          ) : (
            /* Unlocked State */
            <button
              id="activity-checkbox"
              onClick={toggleWalk}
              className={`group flex w-full items-start gap-3.5 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 ${
                activityToday.walked ? 'bg-blue-50 shadow-sm shadow-blue-100/50 scale-[0.99] dark:bg-blue-900/20' : 'bg-white/40 hover:bg-white/80 hover:shadow-sm dark:bg-slate-800/40 dark:hover:bg-slate-800/80'
              } active:scale-95`}
            >
              <div
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                  activityToday.walked
                    ? 'bg-white dark:bg-slate-800 scale-110 shadow-md shadow-blue-300/50 dark:shadow-none'
                    : 'border-2 border-slate-200 bg-white/50 group-hover:border-blue-300'
                }`}
              >
                {activityToday.walked && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-3.5 w-3.5 animate-check-pop text-blue-500"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div>
                <p
                  className={`text-sm font-medium leading-snug transition-colors duration-200 ${
                    activityToday.walked ? 'text-blue-700 dark:text-blue-400' : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Completed my gentle 15-minute walk.
                </p>
              </div>
            </button>
          )}
        </div>

        {/* Phase Card */}
        <div className="rounded-3xl bg-white/70 dark:bg-[#111827]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] dark:border dark:border-white/5 p-6 md:p-8 transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                <span className="text-lg font-bold">{phase.number}</span>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">{phase.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Phase {phase.number} of 4
                </p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {phase.description}
          </p>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mb-1.5">
              <span>Phase progress</span>
              <span className="font-medium tabular-nums text-blue-600 dark:text-blue-400">
                {Math.round(phaseProgress)}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-blue-100">
              <div
                className="h-full rounded-full bg-blue-400 transition-all duration-500 ease-out"
                style={{ width: `${phaseProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
