import { create } from 'zustand';

export interface Phase {
  number: number;
  name: string;
  description: string;
  startDay: number;
  endDay: number;
}

const PHASES: Phase[] = [
  {
    number: 1,
    name: 'Elimination',
    description: 'Remove inflammatory triggers and reset your system.',
    startDay: 1,
    endDay: 30,
  },
  {
    number: 2,
    name: 'Deep Healing',
    description: 'Support gut repair and reduce systemic inflammation.',
    startDay: 31,
    endDay: 60,
  },
  {
    number: 3,
    name: 'Reintroduction',
    description: 'Carefully test foods and identify personal triggers.',
    startDay: 61,
    endDay: 90,
  },
  {
    number: 4,
    name: 'Maintenance',
    description: 'Build your personalized long-term protocol.',
    startDay: 91,
    endDay: 180,
  },
];

interface DayState {
  currentDay: number;
  devMode: boolean;
  setCurrentDay: (day: number) => void;
  toggleDevMode: () => void;
  getPhase: () => Phase;
  loadFromStorage: () => void;
}

const STORAGE_KEY = 'factory-reset-current-day';

export const useDayStore = create<DayState>((set, get) => ({
  currentDay: 1,
  devMode: false,

  setCurrentDay: (day: number) => {
    const clamped = Math.max(1, Math.min(180, Math.round(day)));
    set({ currentDay: clamped });
    try {
      localStorage.setItem(STORAGE_KEY, clamped.toString());
    } catch {}
  },

  loadFromStorage: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        set({ currentDay: parseInt(saved, 10) });
      }
    } catch {}
  },

  toggleDevMode: () => {
    set((state) => ({ devMode: !state.devMode }));
  },

  getPhase: (): Phase => {
    const { currentDay } = get();
    return PHASES.find(
      (p) => currentDay >= p.startDay && currentDay <= p.endDay
    ) || PHASES[0];
  },
}));
