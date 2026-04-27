import { Mood, TimeOfDay, ActivityType, ActivityConfig, BreathworkPattern, PhysicalChallenge } from '../types';
import { activityTable } from '../data/activities';
import { challenges } from '../data/challenges';
import { prompts } from '../data/prompts';

const breathworkPatterns: Record<string, BreathworkPattern> = {
  box: { name: 'Box Breathing', inhale: 4, hold: 4, exhale: 4, holdAfterExhale: 4 },
  '4-7-8': { name: '4-7-8', inhale: 4, hold: 7, exhale: 8 },
  physiologicalSigh: { name: 'Physiological Sigh', inhale: 5, hold: 0, exhale: 8 },
};

function pickBreathworkPattern(mood: Mood): BreathworkPattern {
  if (mood === 'anxious') return breathworkPatterns['physiologicalSigh'];
  if (mood === 'foggy') return breathworkPatterns['box'];
  return breathworkPatterns['4-7-8'];
}

function pickChallenge(mood: Mood): PhysicalChallenge {
  const filtered =
    mood === 'tired'
      ? challenges.filter((c) => c.id !== 'pushups' && c.id !== 'plank')
      : challenges;
  return filtered[Math.floor(Math.random() * filtered.length)];
}

function pickPrompt(mood: Mood): string {
  const weighted = prompts.filter((p) => p.moods.includes(mood));
  const pool = weighted.length > 0 ? weighted : prompts;
  return pool[Math.floor(Math.random() * pool.length)].text;
}

export function routeActivity(mood: Mood, timeOfDay: TimeOfDay): ActivityConfig {
  const activityType: ActivityType = activityTable[mood][timeOfDay];

  switch (activityType) {
    case 'breathwork':
      return { type: 'breathwork', breathworkPattern: pickBreathworkPattern(mood) };
    case 'physical':
      return { type: 'physical', challenge: pickChallenge(mood) };
    case 'journal':
      return { type: 'journal', prompt: pickPrompt(mood) };
  }
}

// Dev helper: log every (mood × time) combination
export function debugRoutingTable(): void {
  const moods: Mood[] = ['foggy', 'anxious', 'tired', 'numb'];
  const times: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'night'];
  for (const mood of moods) {
    for (const time of times) {
      const config = routeActivity(mood, time);
      console.log(`[${mood} × ${time}] → ${config.type}`);
    }
  }
}
