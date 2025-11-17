import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';
import { Achievement } from '../types';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  achievement,
}) => {
  return (
    <View
      style={[
        styles.container,
        !achievement.unlocked && styles.containerLocked,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: achievement.color },
          !achievement.unlocked && styles.iconContainerLocked,
        ]}
      >
        <Text style={styles.icon}>{achievement.icon}</Text>
      </View>
      <Text
        style={[styles.title, !achievement.unlocked && styles.titleLocked]}
        numberOfLines={2}
      >
        {achievement.title}
      </Text>
      <Text style={styles.description} numberOfLines={2}>
        {achievement.description}
      </Text>
      {achievement.progress !== undefined && !achievement.unlocked && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${achievement.progress}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>{achievement.progress}%</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  containerLocked: {
    opacity: 0.5,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  iconContainerLocked: {
    backgroundColor: theme.colors.border,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    ...theme.typography.body,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  titleLocked: {
    color: theme.colors.textSecondary,
  },
  description: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    marginTop: theme.spacing.sm,
    gap: theme.spacing.xs,
  },
  progressBar: {
    height: 4,
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
  },
  progressText: {
    ...theme.typography.small,
    textAlign: 'center',
    color: theme.colors.textSecondary,
  },
});