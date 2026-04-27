import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { BreathworkPattern } from '../types';
import { colors } from '../constants/colors';

type Phase = 'inhale' | 'hold' | 'exhale' | 'holdAfterExhale';

const PHASE_LABELS: Record<Phase, string> = {
  inhale: 'Inhale',
  hold: 'Hold',
  exhale: 'Exhale',
  holdAfterExhale: 'Hold',
};

function getPhaseDuration(phase: Phase, pattern: BreathworkPattern): number {
  switch (phase) {
    case 'inhale': return pattern.inhale;
    case 'hold': return pattern.hold;
    case 'exhale': return pattern.exhale;
    case 'holdAfterExhale': return pattern.holdAfterExhale ?? 0;
  }
}

function getNextPhase(phase: Phase, pattern: BreathworkPattern): Phase {
  switch (phase) {
    case 'inhale': return 'hold';
    case 'hold': return 'exhale';
    case 'exhale': return pattern.holdAfterExhale ? 'holdAfterExhale' : 'inhale';
    case 'holdAfterExhale': return 'inhale';
  }
}

interface Props {
  pattern: BreathworkPattern;
}

export function BreathworkCircle({ pattern }: Props) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.5);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [countdown, setCountdown] = useState(pattern.inhale);
  const activeTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mounted = useRef(true);

  const clearAllTimers = useCallback(() => {
    activeTimers.current.forEach(clearTimeout);
    activeTimers.current = [];
  }, []);

  const schedulePhase = useCallback(
    (currentPhase: Phase) => {
      if (!mounted.current) return;

      const duration = getPhaseDuration(currentPhase, pattern);

      // Skip zero-duration phases
      if (duration === 0) {
        const next = getNextPhase(currentPhase, pattern);
        const t = setTimeout(() => schedulePhase(next), 0);
        activeTimers.current.push(t);
        return;
      }

      setPhase(currentPhase);
      setCountdown(duration);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      if (currentPhase === 'inhale') {
        scale.value = withTiming(1.4, { duration: duration * 1000, easing: Easing.inOut(Easing.ease) });
        opacity.value = withTiming(0.85, { duration: duration * 1000 });
      } else if (currentPhase === 'exhale') {
        scale.value = withTiming(1, { duration: duration * 1000, easing: Easing.inOut(Easing.ease) });
        opacity.value = withTiming(0.45, { duration: duration * 1000 });
      }

      // Tick the countdown every second
      for (let i = 1; i < duration; i++) {
        const remaining = duration - i;
        const t = setTimeout(() => {
          if (mounted.current) setCountdown(remaining);
        }, i * 1000);
        activeTimers.current.push(t);
      }

      // Advance to next phase
      const next = getNextPhase(currentPhase, pattern);
      const t = setTimeout(() => schedulePhase(next), duration * 1000);
      activeTimers.current.push(t);
    },
    [pattern, scale, opacity],
  );

  useEffect(() => {
    mounted.current = true;
    schedulePhase('inhale');
    return () => {
      mounted.current = false;
      clearAllTimers();
    };
  }, [schedulePhase, clearAllTimers]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const desc = [
    `${pattern.inhale}s`,
    pattern.hold > 0 && `${pattern.hold}s`,
    `${pattern.exhale}s`,
    pattern.holdAfterExhale && `${pattern.holdAfterExhale}s`,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <View style={styles.container}>
      <View style={styles.circleWrapper}>
        <Animated.View style={[styles.circle, animatedStyle]} />
        <View style={styles.labelOverlay} pointerEvents="none">
          <Text style={styles.phaseLabel}>{PHASE_LABELS[phase]}</Text>
          <Text style={styles.countdown}>{countdown}</Text>
        </View>
      </View>
      <Text style={styles.patternName}>{pattern.name}</Text>
      <Text style={styles.patternDesc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  circleWrapper: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.accent,
    position: 'absolute',
  },
  labelOverlay: {
    alignItems: 'center',
  },
  phaseLabel: {
    fontFamily: 'DMSerif',
    fontSize: 24,
    color: colors.bg,
  },
  countdown: {
    fontFamily: 'DMSans',
    fontSize: 20,
    color: colors.bg,
    marginTop: 4,
    opacity: 0.8,
  },
  patternName: {
    marginTop: 48,
    fontFamily: 'DMSans',
    fontSize: 13,
    color: colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  patternDesc: {
    marginTop: 8,
    fontFamily: 'DMSans',
    fontSize: 16,
    color: colors.textPrimary,
  },
});
