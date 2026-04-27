import { create } from 'zustand';
import { Mood, TimeOfDay, ActivityConfig, AppSettings } from '../types';

interface AppState {
  currentMood: Mood | null;
  currentTimeOfDay: TimeOfDay | null;
  currentActivity: ActivityConfig | null;
  settings: AppSettings;
  setCurrentSession: (mood: Mood, timeOfDay: TimeOfDay, activity: ActivityConfig) => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentMood: null,
  currentTimeOfDay: null,
  currentActivity: null,
  settings: {
    theme: 'dark',
    notificationsEnabled: false,
    notificationTime: '09:00',
  },
  setCurrentSession: (mood, timeOfDay, activity) =>
    set({ currentMood: mood, currentTimeOfDay: timeOfDay, currentActivity: activity }),
  updateSettings: (updates) =>
    set((state) => ({ settings: { ...state.settings, ...updates } })),
}));
