import React, { useEffect, useRef, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { JournalEntry } from '../types';
import { Button } from './ui/Button';
import { colors } from '../constants/colors';

interface Props {
  entry: JournalEntry;
  onUpdate: (updated: JournalEntry) => void;
  onDone: () => void;
}

export function JournalPrompt({ entry, onUpdate, onDone }: Props) {
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = useCallback(
    (text: string) => {
      const updated = { ...entry, response: text };
      onUpdate(updated);
      // Debounce auto-save
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        onUpdate(updated);
      }, 300);
    },
    [entry, onUpdate],
  );

  useEffect(() => {
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={80}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.prompt}>{entry.prompt}</Text>
        <TextInput
          style={styles.input}
          multiline
          placeholder="Start writing…"
          placeholderTextColor={colors.textMuted}
          value={entry.response}
          onChangeText={handleChange}
          textAlignVertical="top"
          autoFocus
        />
        <Button label="Done" onPress={onDone} style={styles.doneButton} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 32,
  },
  prompt: {
    fontFamily: 'DMSerif',
    fontSize: 28,
    color: colors.textPrimary,
    lineHeight: 38,
    marginBottom: 32,
    textAlign: 'center',
  },
  input: {
    flex: 1,
    minHeight: 200,
    fontFamily: 'DMSans',
    fontSize: 17,
    color: colors.textPrimary,
    lineHeight: 26,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 24,
  },
  doneButton: {
    width: '100%',
  },
});
