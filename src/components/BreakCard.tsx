import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { BreakActivity } from '../types';

interface BreakCardProps {
  activity: BreakActivity;
  onStart: () => void;
}

export const BreakCard: React.FC<BreakCardProps> = ({ activity, onStart }) => {
  return (
    <View style={[styles.container, { borderLeftColor: activity.color }]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{activity.icon}</Text>
        <View style={styles.headerText}>
          <Text style={styles.title}>{activity.title}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {activity.description}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.duration}>{activity.duration} min</Text>
        <TouchableOpacity
          style={[styles.startButton, { backgroundColor: activity.color }]}
          onPress={onStart}
        >
          <Text style={styles.startButtonText}>▶ Start</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderLeftWidth: 4,
    ...theme.shadows.sm,
  },
  header: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
    gap: theme.spacing.md,
  },
  icon: {
    fontSize: 32,
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.xs,
  },
  description: {
    ...theme.typography.caption,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  duration: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  startButton: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
  },
  startButtonText: {
    ...theme.typography.body,
    color: theme.colors.white,
    fontWeight: '600',
  },
});