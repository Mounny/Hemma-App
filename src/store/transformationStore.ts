'use client';

import { create } from 'zustand';

export interface SizeLog {
  date: string; // YYYY-MM-DD
  size: string;
}

interface TransformationState {
  logs: SizeLog[];
  loadFromStorage: () => void;
  logSize: (date: string, size: string) => void;
  getLatestSize: () => string | null;
}

const STORAGE_KEY = 'factory-reset-transformation';

function saveToStorage(logs: SizeLog[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  } catch {
    // localStorage unavailable
  }
}

export const useTransformationStore = create<TransformationState>((set, get) => ({
  logs: [],

  loadFromStorage: () => {
    try {
      const existing: SizeLog[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      );
      set({ logs: existing });
    } catch {
      // localStorage unavailable
    }
  },

  logSize: (date: string, size: string) => {
    set((state) => {
      const logs = [...state.logs];
      const idx = logs.findIndex((l) => l.date === date);
      if (idx >= 0) {
        logs[idx] = { date, size };
      } else {
        logs.push({ date, size });
      }
      // sort by date descending
      logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      saveToStorage(logs);
      return { logs };
    });
  },

  getLatestSize: () => {
    const { logs } = get();
    if (logs.length === 0) return null;
    return logs[0].size;
  },
}));
