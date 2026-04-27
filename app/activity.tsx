import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { BreathworkCircle } from '../components/BreathworkCircle';
import { PhysicalChallenge } from '../components/PhysicalChallenge';
import { JournalPrompt } from '../components/JournalPrompt';
import { useAppStore } from '../store/useAppStore';
import { useJournal } from '../hooks/useJournal';
import { useTimeOfDay } from '../hooks/useTimeOfDay';
import { generateId } from '../utils/generateId';
import { JournalEntry } from '../types';
import { colors } from '../constants/colors';

export default function ActivityScreen() {
  const currentMood = useAppStore((s) => s.currentMood);
  const currentActivity = useAppStore((s) => s.currentActivity);
  const timeOfDay = useTimeOfDay();
  const { saveEntry } = useJournal();

  const [journalEntry, setJournalEntry] = useState<JournalEntry>(() => ({
    id: generateId(),
    createdAt: new Date().toISOString(),
    mood: currentMood ?? 'foggy',
    timeOfDay,
    activityType: 'journal',
    prompt: currentActivity?.prompt ?? '',
    response: '',
  }));

  const handleJournalUpdate = useCallback(
    (updated: JournalEntry) => {
      setJournalEntry(updated);
      saveEntry(updated);
    },
    [saveEntry],
  );

  const handleDone = useCallback(() => {
    router.replace('/');
  }, []);

  if (!currentActivity) {
    router.replace('/');
    return null;
  }

  const activityLabel =
    currentActivity.type === 'breathwork'
      ? 'Breathwork'
      : currentActivity.type === 'physical'
      ? 'Move'
      : 'Journal';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.activityType}>{activityLabel}</Text>
      </View>

      <View style={styles.content}>
        {currentActivity.type === 'breathwork' && currentActivity.breathworkPattern && (
          <BreathworkCircle pattern={currentActivity.breathworkPattern} />
        )}
        {currentActivity.type === 'physical' && currentActivity.challenge && (
          <PhysicalChallenge challenge={currentActivity.challenge} onDone={handleDone} />
        )}
        {currentActivity.type === 'journal' && (
          <JournalPrompt
            entry={journalEntry}
            onUpdate={handleJournalUpdate}
            onDone={handleDone}
          />
        )}
      </View>

      {currentActivity.type === 'breathwork' && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.doneBtn} onPress={handleDone} activeOpacity={0.7}>
            <Text style={styles.doneBtnText}>Done</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  back: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
  },
  activityType: {
    fontFamily: 'DMSans',
    fontSize: 14,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  content: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  doneBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  doneBtnText: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
  },
});
