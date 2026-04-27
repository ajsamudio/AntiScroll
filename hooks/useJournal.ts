import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types';

const JOURNAL_KEY = 'stillpoint_journal';

async function loadEntries(): Promise<JournalEntry[]> {
  const raw = await AsyncStorage.getItem(JOURNAL_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function persistEntries(entries: JournalEntry[]): Promise<void> {
  await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
}

export function useJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  const load = useCallback(async () => {
    const loaded = await loadEntries();
    setEntries([...loaded].reverse());
  }, []);

  const saveEntry = useCallback(async (entry: JournalEntry) => {
    const existing = await loadEntries();
    const idx = existing.findIndex((e) => e.id === entry.id);
    if (idx >= 0) {
      existing[idx] = entry;
    } else {
      existing.push(entry);
    }
    await persistEntries(existing);
    setEntries([...existing].reverse());
  }, []);

  const getEntry = useCallback(async (id: string): Promise<JournalEntry | undefined> => {
    const existing = await loadEntries();
    return existing.find((e) => e.id === id);
  }, []);

  const clearAll = useCallback(async () => {
    await AsyncStorage.removeItem(JOURNAL_KEY);
    setEntries([]);
  }, []);

  return { entries, load, saveEntry, getEntry, clearAll };
}
