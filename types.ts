export type Mood = 'foggy' | 'anxious' | 'tired' | 'numb';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
export type ActivityType = 'breathwork' | 'physical' | 'journal';

export interface BreathworkPattern {
  name: string;
  inhale: number;
  hold: number;
  exhale: number;
  holdAfterExhale?: number;
}

export interface PhysicalChallenge {
  id: string;
  instruction: string;
  type: 'reps' | 'timer';
  reps?: number;
  durationSeconds?: number;
  timerOptions?: number[];
}

export interface ActivityConfig {
  type: ActivityType;
  breathworkPattern?: BreathworkPattern;
  challenge?: PhysicalChallenge;
  prompt?: string;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  mood: Mood;
  timeOfDay: TimeOfDay;
  activityType: ActivityType;
  prompt: string;
  response: string;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  notificationsEnabled: boolean;
  notificationTime: string;
}
