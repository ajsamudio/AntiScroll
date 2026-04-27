import { useMemo } from 'react';
import { TimeOfDay } from '../types';

export function getTimeOfDay(date: Date = new Date()): TimeOfDay {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export function useTimeOfDay(): TimeOfDay {
  return useMemo(() => getTimeOfDay(), []);
}
