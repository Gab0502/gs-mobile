import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { MoodType } from '../types';
import { getMoodEmoji, getMoodColor } from '../utils/helpers';

interface MoodSelectorProps {
  selectedMood?: MoodType;
  onSelect: (mood: MoodType) => void;
}

const moods: Array<{ type: MoodType; label: string }> = [
  { type: 'happy', label: 'Happy' },
  { type: 'calm', label: 'Calm' },
  { type: 'sad', label: 'Sad' },
  { type: 'anxious', label: 'Anxious' },
  { type: 'tired', label: 'Tired' },
  { type: 'energetic', label: 'Energetic' },
];

export const MoodSelector: React.FC<MoodSelectorProps> = ({
  selectedMood,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you feeling?</Text>
      <View style={styles.moodGrid}>
        {moods.map((mood) => {
          const isSelected = selectedMood === mood.type;
          return (
            <TouchableOpacity
              key={mood.type}
              style={[
                styles.moodButton,
                isSelected && {
                  backgroundColor: getMoodColor(mood.type),
                  borderColor: getMoodColor(mood.type),
                },
              ]}
              onPress={() => onSelect(mood.type)}
              activeOpacity={0.7}
            >
              <Text style={styles.moodEmoji}>{getMoodEmoji(mood.type)}</Text>
              <Text
                style={[
                  styles.moodLabel,
                  isSelected && styles.moodLabelSelected,
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.md,
  },
  title: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: theme.spacing.md,
  },
  moodButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  moodEmoji: {
    fontSize: 36,
    marginBottom: theme.spacing.xs,
  },
  moodLabel: {
    ...theme.typography.caption,
    fontWeight: '600',
  },
  moodLabelSelected: {
    color: theme.colors.white,
  },
});