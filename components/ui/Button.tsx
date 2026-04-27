import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../constants/colors';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost';
  style?: ViewStyle;
}

export function Button({ label, onPress, variant = 'primary', style }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.base, variant === 'ghost' ? styles.ghost : styles.primary, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, variant === 'ghost' && styles.ghostLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
  } as ViewStyle,
  primary: {
    backgroundColor: colors.accent,
  } as ViewStyle,
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  } as ViewStyle,
  label: {
    fontFamily: 'DMSans',
    fontSize: 16,
    fontWeight: '600',
    color: colors.bg,
  } as TextStyle,
  ghostLabel: {
    color: colors.textMuted,
  } as TextStyle,
});
