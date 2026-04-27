import { Mood, TimeOfDay, ActivityType } from '../types';

export const activityTable: Record<Mood, Record<TimeOfDay, ActivityType>> = {
  foggy: {
    morning: 'breathwork',
    afternoon: 'physical',
    evening: 'breathwork',
    night: 'journal',
  },
  anxious: {
    morning: 'physical',
    afternoon: 'physical',
    evening: 'breathwork',
    night: 'breathwork',
  },
  tired: {
    morning: 'breathwork',
    afternoon: 'journal',
    evening: 'physical',
    night: 'journal',
  },
  numb: {
    morning: 'journal',
    afternoon: 'breathwork',
    evening: 'journal',
    night: 'breathwork',
  },
};
