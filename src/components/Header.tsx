'use client';

import { useEffect, useState } from 'react';
import { useDayStore } from '@/store/dayStore';
import { useThemeStore } from '@/store/themeStore';
import Logo from './Logo';

export default function Header() {
  const { currentDay, devMode, setCurrentDay, toggleDevMode, loadFromStorage } = useDayStore();
  const { theme, setTheme, initialize: initTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleThemeToggle = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    }, 150); // Swap exactly halfway through the 300ms animation
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <header className="sticky top-0 z-50 md:hidden border-b border-blue-200 dark:border-white/10 bg-white/80 dark:bg-[#111827]/80 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex max-w-lg items-center justify-between px-5 py-3">
        {/* Logo / Title */}
        <div className="flex items-center gap-2.5">
          <Logo className="h-8 w-8" />
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-500">
            HemmApp <span className="font-light text-slate-400 dark:text-slate-500">همة</span>
          </h1>
        </div>

        {/* Dev Mode Toggle */}
        <button
          onClick={toggleDevMode}
          className={`rounded-lg p-2 transition-colors ${
            devMode
              ? 'bg-blue-100 text-blue-700'
              : 'text-slate-400 hover:bg-blue-50 hover:text-slate-600'
          }`}
          title="Toggle Dev Mode"
          aria-label="Toggle Developer Mode"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
        </button>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Theme Toggle */}
          <button
            onClick={handleThemeToggle}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-[#1e293b]/80 dark:text-slate-400 dark:hover:bg-slate-700"
            title="Toggle Dark Mode"
            aria-label="Toggle Dark Mode"
          >
            <div
              className={`transition-all duration-300 transform ${
                isAnimating ? 'rotate-180 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
              }`}
            >
              {theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2Z" />
                  <path fillRule="evenodd" d="M10 15a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 15Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-4.5 3a.75.75 0 0 1-.75.75h-1.5a.75.75 0 0 1 0-1.5h1.5A.75.75 0 0 1 5.5 10Zm9 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 14.5 10Zm-9.843-4.596a.75.75 0 1 1 1.06-1.06l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06Zm10.606 10.606a.75.75 0 1 1 1.06-1.06l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06Zm-10.606 0a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06ZM15.657 4.344a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06Z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          </button>
        </div>

      {/* Dev Mode Slider */}
      {devMode && (
        <div className="border-t border-blue-100 bg-blue-50 px-5 py-3">
          <div className="mx-auto max-w-lg">
            <div className="flex items-center justify-between text-xs font-medium text-blue-700 mb-2">
              <span>Dev Mode</span>
              <span className="rounded-full bg-blue-200 px-2.5 py-0.5 font-semibold tabular-nums">
                Day {currentDay} / 180
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={180}
              value={currentDay}
              onChange={(e) => setCurrentDay(Number(e.target.value))}
              className="w-full cursor-pointer accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[10px] text-blue-400">
              <span>Day 1</span>
              <span>Day 30</span>
              <span>Day 60</span>
              <span>Day 90</span>
              <span>Day 180</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
