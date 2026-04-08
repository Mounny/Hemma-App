'use client';

import { create } from 'zustand';

export interface ChecklistDay {
  date: string; // YYYY-MM-DD
  fasted14h: boolean;
  avoidedFlour: boolean;
  avoidedDairy: boolean;
  keptMealsSimple: boolean;
}

interface ChecklistState {
  today: ChecklistDay;
  loadFromStorage: () => void;
  toggle: (key: keyof Omit<ChecklistDay, 'date'>) => void;
  setFastingChecked: (value: boolean) => void;
  isAllChecked: () => boolean;
  getHistory: () => ChecklistDay[];
}

const STORAGE_KEY = 'factory-reset-checklist';

function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

function emptyDay(date: string): ChecklistDay {
  return {
    date,
    fasted14h: false,
    avoidedFlour: false,
    avoidedDairy: false,
    keptMealsSimple: false,
  };
}

function saveToStorage(day: ChecklistDay) {
  try {
    const key = STORAGE_KEY;
    const existing: ChecklistDay[] = JSON.parse(localStorage.getItem(key) || '[]');
    const idx = existing.findIndex((d) => d.date === day.date);
    if (idx >= 0) {
      existing[idx] = day;
    } else {
      existing.push(day);
    }
    localStorage.setItem(key, JSON.stringify(existing));
  } catch {
    // localStorage unavailable
  }
}

export const useChecklistStore = create<ChecklistState>((set, get) => ({
  today: emptyDay(getTodayKey()),

  loadFromStorage: () => {
    try {
      const todayKey = getTodayKey();
      const existing: ChecklistDay[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
      const todayEntry = existing.find((d) => d.date === todayKey);

      if (todayEntry) {
        set({ today: todayEntry });
      } else {
        // New day — reset checklist
        set({ today: emptyDay(todayKey) });
      }
    } catch {
      // localStorage unavailable
    }
  },

  toggle: (key) => {
    set((state) => {
      const updated = { ...state.today, [key]: !state.today[key] };
      saveToStorage(updated);
      return { today: updated };
    });
  },

  setFastingChecked: (value: boolean) => {
    set((state) => {
      const updated = { ...state.today, fasted14h: value };
      saveToStorage(updated);
      return { today: updated };
    });
  },

  isAllChecked: () => {
    const { today } = get();
    return (
      today.fasted14h &&
      today.avoidedFlour &&
      today.avoidedDairy &&
      today.keptMealsSimple
    );
  },

  getHistory: (): ChecklistDay[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  },
}));
