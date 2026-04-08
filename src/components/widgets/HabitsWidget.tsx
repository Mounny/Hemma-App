'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useHabitStore } from '@/store/habitStore';

export default function HabitsWidget() {
  const { habits, toggleHabit, loadFromStorage } = useHabitStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    loadFromStorage();
    setMounted(true);
  }, [loadFromStorage]);

  if (!mounted) return null;

  return (
    <div className="flex h-full flex-col p-6 md:p-8 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-3xl shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path fillRule="evenodd" d="M8.25 6.75a.75.75 0 0 1 .75-.75h11.25a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75ZM8.25 12a.75.75 0 0 1 .75-.75h11.25a.75.75 0 0 1 0 1.5H9A.75.75 0 0 1 8.25 12Zm.75 5.25a.75.75 0 0 0 0 1.5h11.25a.75.75 0 0 0 0-1.5H9Zm-6-12a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75v-.008Zm.75 4.5a.75.75 0 0 0-.75.75v.008c0 .414.336.75.75.75h.008a.75.75 0 0 0 .75-.75V12a.75.75 0 0 0-.75-.75H3.75Zm-.75 6.75a.75.75 0 0 1 .75-.75h.008a.75.75 0 0 1 .75.75v.008a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75v-.008Z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-white">
            My Daily Habits
          </h3>
        </div>
        <Link 
          href="/habits" 
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Manage
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto pr-1">
        {habits.length === 0 ? (
          <Link 
            href="/habits"
            className="flex flex-col items-center justify-center p-8 h-full rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-slate-700 transition-colors group"
          >
            <div className="h-12 w-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-slate-300 dark:text-slate-600">
                <path fillRule="evenodd" d="M12 3.75a.75.75 0 0 1 .75.75v6.75h6.75a.75.75 0 0 1 0 1.5h-6.75v6.75a.75.75 0 0 1-1.5 0v-6.75H4.5a.75.75 0 0 1 0-1.5h6.75V4.5a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 text-center">
              No personal habits added yet.<br />
              <span className="text-blue-500 dark:text-blue-400">Click here to add one.</span>
            </p>
          </Link>
        ) : (
          <div className="space-y-3">
            {habits.map((habit) => (
              <div 
                key={habit.id}
                className={`flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-white/5 transition-all ${
                  habit.completed ? 'opacity-60' : ''
                }`}
              >
                <button
                  onClick={() => toggleHabit(habit.id)}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-300 ${
                    habit.completed
                      ? 'bg-blue-500 border-blue-500 text-white animate-check-pop'
                      : 'border-slate-300 dark:border-slate-600 hover:border-blue-400'
                  }`}
                >
                  {habit.completed && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
                <span className={`text-sm font-semibold text-slate-700 dark:text-slate-200 transition-all ${
                  habit.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
                }`}>
                  {habit.text}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
