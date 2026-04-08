'use client';

import { create } from 'zustand';

export interface ActivityDay {
  date: string; // YYYY-MM-DD
  walked: boolean;
}

interface ActivityState {
  today: ActivityDay;
  loadFromStorage: () => void;
  toggleWalk: () => void;
  getHistory: () => ActivityDay[];
}

const STORAGE_KEY = 'factory-reset-activity';

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

function saveToStorage(day: ActivityDay) {
  try {
    const existing: ActivityDay[] = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    );
    const idx = existing.findIndex((d) => d.date === day.date);
    if (idx >= 0) {
      existing[idx] = day;
    } else {
      existing.push(day);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // localStorage unavailable
  }
}

export const useActivityStore = create<ActivityState>((set) => ({
  today: { date: getTodayKey(), walked: false },

  loadFromStorage: () => {
    try {
      const todayKey = getTodayKey();
      const existing: ActivityDay[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
      const todayEntry = existing.find((d) => d.date === todayKey);

      if (todayEntry) {
        set({ today: todayEntry });
      } else {
        set({ today: { date: todayKey, walked: false } });
      }
    } catch {
      // localStorage unavailable
    }
  },

  toggleWalk: () => {
    set((state) => {
      const updated = { ...state.today, walked: !state.today.walked };
      saveToStorage(updated);
      return { today: updated };
    });
  },

  getHistory: (): ActivityDay[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  },
}));
