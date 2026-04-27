import { Mood } from '../types';

export interface PromptEntry {
  text: string;
  moods: Mood[];
}

export const prompts: PromptEntry[] = [
  { text: "What's one thing your body needs right now?", moods: ['tired', 'numb'] },
  { text: "If you weren't scrolling, what would you actually want to do?", moods: ['foggy', 'numb'] },
  { text: "Name three things you can see from where you're sitting.", moods: ['anxious', 'numb'] },
  { text: "What are you avoiding? It's okay to write it.", moods: ['foggy', 'anxious', 'numb'] },
  { text: "What would feel good to accomplish in the next 30 minutes?", moods: ['foggy', 'tired'] },
  { text: "How does your body feel right now? Start from your feet.", moods: ['anxious', 'numb', 'tired'] },
  { text: "What's one small thing that went okay today?", moods: ['foggy', 'numb', 'tired'] },
  { text: "What would rest actually look like for you right now?", moods: ['tired', 'numb'] },
  { text: "What's making it hard to start anything?", moods: ['foggy', 'numb'] },
  { text: "Write about what you'd do if you had two free hours and no phone.", moods: ['foggy', 'anxious', 'tired', 'numb'] },
  { text: "What's one thing you're grateful for that you haven't thought about in a while?", moods: ['numb', 'foggy'] },
  { text: "What do you need to hear right now?", moods: ['anxious', 'numb'] },
  { text: "Describe where you are right now in detail. Just the physical space.", moods: ['anxious', 'numb'] },
  { text: "What's been on your mind lately that you haven't said out loud?", moods: ['foggy', 'anxious', 'numb'] },
  { text: "What would a calmer version of you do right now?", moods: ['anxious', 'foggy'] },
  { text: "Is there something you're waiting for that you could just do now?", moods: ['foggy', 'tired'] },
  { text: "What's one thing you're looking forward to, even slightly?", moods: ['numb', 'tired'] },
  { text: "How long have you been lying here? What would it feel like to move?", moods: ['tired', 'numb'] },
  { text: "If a friend described how you seem today, what would they say?", moods: ['foggy', 'numb', 'anxious'] },
  { text: "What's the smallest version of something you've been putting off?", moods: ['foggy', 'tired', 'anxious'] },
];
