'use client';

import { create } from 'zustand';

export interface FastingLog {
  date: string; // YYYY-MM-DD
  success: boolean;
}

interface FastingState {
  // Timer config
  fastingHours: number;
  eatingHours: number;

  // Timer state
  isFasting: boolean;
  fastStartTime: number | null; // timestamp ms
  fastEndTime: number | null; // timestamp ms (when fast was ended/completed)

  // Actions
  startFast: () => void;
  endFast: (success: boolean) => void;
  emergencyBreak: () => void;
  getTimeRemaining: () => { hours: number; minutes: number; seconds: number; totalMs: number; progress: number };
  getElapsed: () => { hours: number; minutes: number; seconds: number };
  loadFromStorage: () => void;
  getDailyLog: () => FastingLog[];
}

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

function saveFastingLog(success: boolean) {
  try {
    const key = 'factory-reset-fasting-log';
    const existing = JSON.parse(localStorage.getItem(key) || '[]') as FastingLog[];
    const todayKey = getTodayKey();
    const idx = existing.findIndex((l) => l.date === todayKey);
    if (idx >= 0) {
      existing[idx].success = success;
    } else {
      existing.push({ date: todayKey, success });
    }
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // localStorage unavailable
  }
}

function saveTimerState(state: { isFasting: boolean; fastStartTime: number | null }) {
  try {
    localStorage.setItem('factory-reset-fasting-timer', JSON.stringify(state));
  } catch {
    // localStorage unavailable
  }
}

export const useFastingStore = create<FastingState>((set, get) => ({
  fastingHours: 16,
  eatingHours: 8,
  isFasting: false,
  fastStartTime: null,
  fastEndTime: null,

  startFast: () => {
    const now = Date.now();
    set({ isFasting: true, fastStartTime: now, fastEndTime: null });
    saveTimerState({ isFasting: true, fastStartTime: now });
  },

  endFast: (success: boolean) => {
    const now = Date.now();
    set({ isFasting: false, fastStartTime: null, fastEndTime: now });
    saveTimerState({ isFasting: false, fastStartTime: null });
    saveFastingLog(success);
  },

  emergencyBreak: () => {
    const now = Date.now();
    set({ isFasting: false, fastStartTime: null, fastEndTime: now });
    saveTimerState({ isFasting: false, fastStartTime: null });
    saveFastingLog(false);
  },

  getTimeRemaining: () => {
    const { fastStartTime, fastingHours, isFasting } = get();
    if (!isFasting || !fastStartTime) {
      return { hours: 0, minutes: 0, seconds: 0, totalMs: 0, progress: 0 };
    }

    const totalDuration = fastingHours * 60 * 60 * 1000;
    const elapsed = Date.now() - fastStartTime;
    const remaining = Math.max(0, totalDuration - elapsed);
    const progress = Math.min(1, elapsed / totalDuration);

    const totalSec = Math.floor(remaining / 1000);
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    return { hours, minutes, seconds, totalMs: remaining, progress };
  },

  getElapsed: () => {
    const { fastStartTime, isFasting } = get();
    if (!isFasting || !fastStartTime) {
      return { hours: 0, minutes: 0, seconds: 0 };
    }
    const elapsed = Date.now() - fastStartTime;
    const totalSec = Math.floor(elapsed / 1000);
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    return { hours, minutes, seconds };
  },

  loadFromStorage: () => {
    try {
      const saved = localStorage.getItem('factory-reset-fasting-timer');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.isFasting && parsed.fastStartTime) {
          // Check if the fast has expired while the app was closed
          const { fastingHours } = get();
          const totalDuration = fastingHours * 60 * 60 * 1000;
          const elapsed = Date.now() - parsed.fastStartTime;

          if (elapsed >= totalDuration) {
            // Fast completed while away — mark success
            set({ isFasting: false, fastStartTime: null, fastEndTime: Date.now() });
            saveTimerState({ isFasting: false, fastStartTime: null });
            saveFastingLog(true);
          } else {
            set({ isFasting: true, fastStartTime: parsed.fastStartTime });
          }
        }
      }
    } catch {
      // localStorage unavailable
    }
  },

  getDailyLog: (): FastingLog[] => {
    try {
      return JSON.parse(localStorage.getItem('factory-reset-fasting-log') || '[]');
    } catch {
      return [];
    }
  },
}));
