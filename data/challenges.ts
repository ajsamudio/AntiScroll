import { PhysicalChallenge } from '../types';

export const challenges: PhysicalChallenge[] = [
  {
    id: 'pushups',
    instruction: 'Do 10 pushups',
    type: 'reps',
    reps: 10,
  },
  {
    id: 'jumping-jacks',
    instruction: 'Do 20 jumping jacks',
    type: 'reps',
    reps: 20,
  },
  {
    id: 'walk',
    instruction: 'Walk outside for a few minutes',
    type: 'timer',
    timerOptions: [2, 5, 10],
  },
  {
    id: 'squats',
    instruction: 'Do 15 squats',
    type: 'reps',
    reps: 15,
  },
  {
    id: 'plank',
    instruction: 'Hold a plank for 2 minutes',
    type: 'timer',
    durationSeconds: 120,
  },
  {
    id: 'stretch',
    instruction: 'Stretch for 3 minutes',
    type: 'timer',
    durationSeconds: 180,
  },
  {
    id: 'water',
    instruction: 'Walk to get water and drink it',
    type: 'reps',
    reps: 1,
  },
  {
    id: 'outside',
    instruction: 'Step outside for 60 seconds',
    type: 'timer',
    durationSeconds: 60,
  },
];
