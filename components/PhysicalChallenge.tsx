import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { PhysicalChallenge as Challenge } from '../types';
import { Button } from './ui/Button';
import { colors } from '../constants/colors';

interface Props {
  challenge: Challenge;
  onDone: () => void;
}

export function PhysicalChallenge({ challenge, onDone }: Props) {
  const [reps, setReps] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalReps = challenge.reps ?? 1;

  useEffect(() => {
    if (challenge.type === 'timer' && !challenge.timerOptions && challenge.durationSeconds) {
      setTimerSeconds(challenge.durationSeconds);
    }
  }, [challenge]);

  const startTimer = useCallback(
    (seconds: number) => {
      setTimerSeconds(seconds);
      setTimerRunning(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    },
    [],
  );

  useEffect(() => {
    if (!timerRunning) return;
    intervalRef.current = setInterval(() => {
      setTimerSeconds((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current!);
          setTimerRunning(false);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current!);
  }, [timerRunning]);

  const handleRepTap = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setReps((r) => Math.min(r + 1, totalReps));
  }, [totalReps]);

  const handleDone = useCallback(() => {
    setDone(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(onDone, 600);
  }, [onDone]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>{challenge.instruction}</Text>

      {challenge.type === 'reps' && (
        <View style={styles.repsContainer}>
          <TouchableOpacity style={styles.repButton} onPress={handleRepTap} activeOpacity={0.7}>
            <Text style={styles.repCount}>{reps}</Text>
            <Text style={styles.repTotal}>/ {totalReps}</Text>
          </TouchableOpacity>
          <Text style={styles.repHint}>Tap to count</Text>
        </View>
      )}

      {challenge.type === 'timer' && challenge.timerOptions && !selectedMinutes && (
        <View style={styles.timerOptions}>
          <Text style={styles.timerHint}>How long?</Text>
          {challenge.timerOptions.map((min) => (
            <TouchableOpacity
              key={min}
              style={styles.timerOption}
              onPress={() => {
                setSelectedMinutes(min);
                startTimer(min * 60);
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.timerOptionText}>{min} min</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {challenge.type === 'timer' && (selectedMinutes || !challenge.timerOptions) && (
        <View style={styles.timerDisplay}>
          <Text style={styles.timerText}>{formatTime(timerSeconds)}</Text>
          {!timerRunning && timerSeconds > 0 && (
            <TouchableOpacity onPress={() => setTimerRunning(true)} style={styles.startButton}>
              <Text style={styles.startButtonText}>Start</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {done ? (
        <View style={styles.celebration}>
          <Text style={styles.celebrationText}>Done.</Text>
        </View>
      ) : (
        <Button
          label="Mark Done"
          onPress={handleDone}
          style={styles.doneButton}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  instruction: {
    fontFamily: 'DMSerif',
    fontSize: 32,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 48,
  },
  repsContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  repButton: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  repCount: {
    fontFamily: 'DMSerif',
    fontSize: 56,
    color: colors.accent,
  },
  repTotal: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
  },
  repHint: {
    marginTop: 16,
    fontFamily: 'DMSans',
    fontSize: 14,
    color: colors.textMuted,
  },
  timerOptions: {
    alignItems: 'center',
    gap: 12,
    marginBottom: 40,
  },
  timerHint: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 8,
  },
  timerOption: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  timerOptionText: {
    fontFamily: 'DMSans',
    fontSize: 18,
    color: colors.textPrimary,
  },
  timerDisplay: {
    alignItems: 'center',
    marginBottom: 40,
  },
  timerText: {
    fontFamily: 'DMSerif',
    fontSize: 64,
    color: colors.textPrimary,
  },
  startButton: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  startButtonText: {
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textMuted,
  },
  doneButton: {
    marginTop: 8,
    width: '100%',
    maxWidth: 300,
  },
  celebration: {
    marginTop: 24,
  },
  celebrationText: {
    fontFamily: 'DMSerif',
    fontSize: 28,
    color: colors.success,
  },
});
