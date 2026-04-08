'use client';

import { create } from 'zustand';

export interface SymptomDay {
  date: string;
  bloating: number;
  jointPain: number;
  waterRetention: number;
  fatigue: number;
  sugarCravings: number;
}

interface SymptomState {
  today: SymptomDay;
  loadFromStorage: () => void;
  setSymptom: (key: keyof Omit<SymptomDay, 'date'>, value: number) => void;
  getHistory: () => SymptomDay[]; // Returns the log array
}

const STORAGE_KEY = 'factory-reset-symptoms';

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

function emptyDay(date: string): SymptomDay {
  return {
    date,
    bloating: 1,
    jointPain: 1,
    waterRetention: 1,
    fatigue: 1,
    sugarCravings: 1,
  };
}

function saveToStorage(day: SymptomDay) {
  try {
    const existing: SymptomDay[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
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

export const useSymptomStore = create<SymptomState>((set, get) => ({
  today: emptyDay(getTodayKey()),

  loadFromStorage: () => {
    try {
      const todayKey = getTodayKey();
      const existing: SymptomDay[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
      const todayEntry = existing.find((d) => d.date === todayKey);

      if (todayEntry) {
        set({ today: todayEntry });
      } else {
        set({ today: emptyDay(todayKey) });
      }
    } catch {
      // localStorage unavailable
    }
  },

  setSymptom: (key, value) => {
    set((state) => {
      const updated = { ...state.today, [key]: value };
      saveToStorage(updated);
      return { today: updated };
    });
  },

  getHistory: (): SymptomDay[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  },
}));
