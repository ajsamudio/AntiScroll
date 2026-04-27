import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { MoodPicker } from '../components/MoodPicker';
import { useTimeOfDay } from '../hooks/useTimeOfDay';
import { useAppStore } from '../store/useAppStore';
import { routeActivity } from '../utils/activityRouter';
import { Mood } from '../types';
import { colors } from '../constants/colors';

export default function HomeScreen() {
  const timeOfDay = useTimeOfDay();
  const setCurrentSession = useAppStore((s) => s.setCurrentSession);

  const handleMoodSelect = (mood: Mood) => {
    const activity = routeActivity(mood, timeOfDay);
    setCurrentSession(mood, timeOfDay, activity);
    router.push('/activity');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <MoodPicker onSelect={handleMoodSelect} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    flex: 1,
  },
});
