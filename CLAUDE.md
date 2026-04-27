# CLAUDE.md — Stillpoint

## What This App Is

**Stillpoint** is an anti-scroll / anti-bed-rot mobile app built with React Native + Expo.

When a user feels the urge to doom-scroll or rot in bed, they open Stillpoint. Based on their current **mood** and **time of day**, the app surfaces one activity to do right now — breathwork, a quick physical challenge, or a journaling prompt. No infinite feed. No decisions. Just one thing.

---

## Core Philosophy

- **Friction-free entry** — open the app, get an activity in under 3 seconds
- **One thing at a time** — never show a list of options upfront
- **No accounts, no cloud, no judgment** — everything lives locally on device
- **Designed to be closed** — success is the user putting the phone down, not staying in the app

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React Native + Expo (SDK 51+) | Mobile-first, easy OTA updates, future web support |
| Navigation | Expo Router (file-based) | Clean, scalable, supports web later |
| Storage | AsyncStorage | Local journal entries, no backend needed |
| State | Zustand | Lightweight, no boilerplate |
| Styling | NativeWind (Tailwind for RN) | Consistent design system |
| Animations | React Native Reanimated 3 | Smooth breathwork animations |
| Notifications | Expo Notifications | Optional gentle nudges |
| Deployment | Expo EAS Build | iOS/Android builds + OTA updates |

---

## App Name

**Stillpoint** — calm, grounding, minimal.

---

## Screens & Navigation Structure

```
app/
├── index.tsx              # Mood selector (entry screen)
├── activity.tsx           # The chosen activity (breathwork / challenge / journal)
├── journal/
│   ├── index.tsx          # Journal entry list
│   └── [id].tsx           # Single entry view
├── settings.tsx           # Minimal settings (notifications, theme)
└── _layout.tsx            # Root layout, bottom tab nav
```

---

## Feature Specs

### 1. Mood + Time Picker (Home Screen)

**Mood options (tap one):**
- 🌫️ Foggy / Low energy
- 😤 Anxious / Restless
- 😴 Tired / Can't move
- 😶 Numb / Disconnected

**Time of day is auto-detected** (no user input needed):
- Morning: 5am–11am
- Afternoon: 11am–5pm
- Evening: 5pm–9pm
- Night: 9pm–5am

**Activity routing logic:**

| Mood | Morning | Afternoon | Evening | Night |
|---|---|---|---|---|
| Foggy | Breathwork | Physical | Breathwork | Journal |
| Anxious | Physical | Physical | Breathwork | Breathwork |
| Tired | Breathwork | Journal | Physical | Journal |
| Numb | Journal | Breathwork | Journal | Breathwork |

On tap → animate to activity screen. No loading, no confirmation.

---

### 2. Activity Screen

Three activity types, each rendered in the same screen component with different content:

#### A. Breathwork
- Animated expanding/contracting circle (Reanimated)
- Pattern displayed: e.g. "Inhale 4 · Hold 4 · Exhale 6"
- Available patterns: Box Breathing, 4-7-8, Physiological Sigh
- Auto-selected based on mood (anxious → physiological sigh, foggy → box)
- Timer counts up, user taps "Done" when ready
- Soft haptic pulse on each phase transition

#### B. Physical Challenge
- One clear instruction: e.g. "Do 10 pushups" or "Walk outside for 5 minutes"
- Large readable text, minimal UI
- Simple countdown timer (user-set: 2 / 5 / 10 min options for walk)
- Rep-based challenges have a tap counter
- "Mark Done" button → brief celebration animation → return to home

**Challenge pool:**
- 10 pushups
- 20 jumping jacks
- 5-minute walk (timer)
- 15 squats
- 2-minute plank
- Stretch for 3 minutes (timer)
- Walk to get water and drink it
- Step outside for 60 seconds

#### C. Journal Prompt
- One prompt displayed large, centered
- Text input below (multiline, no character limit)
- Auto-save to AsyncStorage on every keystroke (no save button)
- Entry saved with: timestamp, mood, prompt text, response text
- "Done" button returns to home

**Prompt pool (20+ prompts, mood-weighted):**
- "What's one thing your body needs right now?"
- "If you weren't scrolling, what would you actually want to do?"
- "Name three things you can see from where you're sitting."
- "What are you avoiding? It's okay to write it."
- "What would feel good to accomplish in the next 30 minutes?"
- (add more in `/data/prompts.ts`)

---

### 3. Journal History

- Reverse-chronological list of saved entries
- Each card shows: date, mood emoji, prompt snippet, first line of response
- Tap to expand full entry (read-only)
- No delete (for now) — entries are small, storage is cheap
- Empty state: encouraging message, not guilt-inducing

---

### 4. Settings (minimal)

- Toggle: Daily nudge notification (time picker if on)
- Toggle: Dark / Light mode (default: dark)
- App version display
- "Clear all journal data" (destructive, confirmation required)

---

## Data Models

```typescript
// Journal Entry
interface JournalEntry {
  id: string;           // uuid
  createdAt: string;    // ISO timestamp
  mood: Mood;           // 'foggy' | 'anxious' | 'tired' | 'numb'
  timeOfDay: TimeOfDay; // 'morning' | 'afternoon' | 'evening' | 'night'
  activityType: 'breathwork' | 'physical' | 'journal';
  prompt: string;       // the prompt shown
  response: string;     // user's text
}

// App Settings
interface AppSettings {
  theme: 'dark' | 'light';
  notificationsEnabled: boolean;
  notificationTime: string; // "HH:MM"
}
```

---

## Design System

**Aesthetic:** Calm, grounded, slightly warm dark mode. Think: late-night notes app meets breathing room. No neon. No gamification badges. No dopamine hijacking.

**Color palette (dark mode default):**
```
background:    #0F0E0D  (near-black, warm)
surface:       #1A1917  (card backgrounds)
border:        #2C2A27
text-primary:  #F0EDE8  (warm white)
text-muted:    #8C8680
accent:        #C4A882  (warm sand — used sparingly)
success:       #7DAE9B  (muted sage green)
```

**Typography:**
- Display / prompts: `DM Serif Display` (Google Fonts via expo-font)
- UI / labels: `DM Sans`

**Motion principles:**
- Breathwork circle: slow ease-in-out, never jarring
- Screen transitions: fade, not slide
- Celebrations: subtle scale pulse, no confetti

---

## File Structure

```
stillpoint/
├── app/                   # Expo Router screens
├── components/
│   ├── MoodPicker.tsx
│   ├── BreathworkCircle.tsx
│   ├── PhysicalChallenge.tsx
│   ├── JournalPrompt.tsx
│   └── ui/               # Shared: Button, Card, Text, etc.
├── data/
│   ├── activities.ts      # Routing table (mood × time → activity)
│   ├── prompts.ts         # Journal prompt pool
│   └── challenges.ts      # Physical challenge pool
├── store/
│   └── useAppStore.ts     # Zustand store (settings, current session)
├── hooks/
│   ├── useTimeOfDay.ts    # Auto-detect morning/afternoon/evening/night
│   └── useJournal.ts     # AsyncStorage CRUD for journal entries
├── utils/
│   └── activityRouter.ts  # Pure function: (mood, time) → activity config
└── CLAUDE.md              # This file
```

---

## Build & Run

```bash
# Install
npx create-expo-app stillpoint --template blank-typescript
cd stillpoint

# Install core deps
npx expo install expo-router react-native-reanimated zustand
npx expo install @react-native-async-storage/async-storage
npx expo install expo-haptics expo-notifications
npm install nativewind tailwindcss

# Run
npx expo start
```

---

## Development Phases

### Phase 1 — Core Loop (build this first)
- [ ] Mood picker screen
- [ ] `activityRouter.ts` logic
- [ ] Breathwork screen with animated circle
- [ ] Physical challenge screen with timer
- [ ] Journal screen with auto-save
- [ ] AsyncStorage for journal entries

### Phase 2 — Polish
- [ ] Onboarding (single screen, skippable)
- [ ] Journal history screen
- [ ] Settings screen
- [ ] Dark/light theme toggle
- [ ] Haptics

### Phase 3 — Expand
- [ ] Expo EAS build for TestFlight
- [ ] Optional notifications
- [ ] Web support via Expo Router
- [ ] User accounts + cloud sync (Supabase)
- [ ] Social / accountability features

---

## Claude Code Instructions

When building this app:

1. **Always start with `activityRouter.ts`** — it's the brain of the app. Get the logic right first, UI second.
2. **Keep screens dumb** — all logic lives in hooks and utils, screens just render.
3. **Don't add features not listed here** without asking.
4. **Reanimated for all animations** — no Animated API from core RN.
5. **NativeWind for all styling** — no StyleSheet.create unless Reanimated requires it.
6. **AsyncStorage only** — no SQLite, no Supabase, no external APIs in Phase 1.
7. **TypeScript strictly** — no `any`, export all types from a central `types.ts`.
8. **Test the routing table manually** — log every (mood × time) combination in dev to confirm correct activity types are returned.
