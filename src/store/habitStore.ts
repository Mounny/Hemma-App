'use client';

import { create } from 'zustand';

export interface Habit {
  id: string;
  text: string;
  completed: boolean;
}

interface HabitState {
  habits: Habit[];
  addHabit: (text: string) => void;
  toggleHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  loadFromStorage: () => void;
}

const STORAGE_KEY = 'hemma-habits';

export const useHabitStore = create<HabitState>((set, get) => ({
  habits: [],

  loadFromStorage: () => {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        set({ habits: JSON.parse(stored) });
      }
    } catch (e) {
      console.error('Failed to load habits', e);
    }
  },

  addHabit: (text) => {
    const newHabit: Habit = {
      id: Math.random().toString(36).substring(2, 9),
      text,
      completed: false,
    };
    set((state) => {
      const updated = [...state.habits, newHabit];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { habits: updated };
    });
  },

  toggleHabit: (id) => {
    set((state) => {
      const updated = state.habits.map((h) =>
        h.id === id ? { ...h, completed: !h.completed } : h
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { habits: updated };
    });
  },

  deleteHabit: (id) => {
    set((state) => {
      const updated = state.habits.filter((h) => h.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { habits: updated };
    });
  },
}));
