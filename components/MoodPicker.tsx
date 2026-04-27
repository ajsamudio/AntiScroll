import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Mood } from '../types';
import { colors } from '../constants/colors';

interface MoodOption {
  value: Mood;
  emoji: string;
  label: string;
}

const MOODS: MoodOption[] = [
  { value: 'foggy', emoji: '🌫️', label: 'Foggy / Low energy' },
  { value: 'anxious', emoji: '😤', label: 'Anxious / Restless' },
  { value: 'tired', emoji: '😴', label: 'Tired / Can\'t move' },
  { value: 'numb', emoji: '😶', label: 'Numb / Disconnected' },
];

interface Props {
  onSelect: (mood: Mood) => void;
}

export function MoodPicker({ onSelect }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>How are you feeling?</Text>
      <Text style={styles.subheading}>Pick the closest one.</Text>
      <View style={styles.grid}>
        {MOODS.map((mood) => (
          <TouchableOpacity
            key={mood.value}
            style={styles.card}
            onPress={() => onSelect(mood.value)}
            activeOpacity={0.7}
          >
            <Text style={styles.emoji}>{mood.emoji}</Text>
            <Text style={styles.label}>{mood.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  heading: {
    fontFamily: 'DMSerif',
    fontSize: 34,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subheading: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 40,
  },
  grid: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 20,
    paddingHorizontal: 20,
    gap: 16,
  },
  emoji: {
    fontSize: 28,
  },
  label: {
    fontFamily: 'DMSans',
    fontSize: 17,
    color: colors.textPrimary,
    flex: 1,
  },
});
