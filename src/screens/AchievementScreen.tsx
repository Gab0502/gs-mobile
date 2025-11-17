import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../styles/theme';
import { AchievementBadge } from '../components/AchievementBadge';
import { Achievement } from '../types';

export const AchievementsScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    loadAchievements();
  }, []);

  const loadAchievements = async () => {
    try {
      setLoading(true);
      // Mock data
      const mockAchievements: Achievement[] = [
        {
          id: '1',
          title: 'Early Riser',
          description: 'Complete a task before 9 AM',
          icon: '🌅',
          color: theme.colors.warning,
          unlocked: true,
          unlockedAt: '2025-11-10',
        },
        {
          id: '2',
          title: 'Mindful Moment',
          description: 'Complete a 10-minute meditation',
          icon: '🧘',
          color: theme.colors.primary,
          unlocked: true,
          unlockedAt: '2025-11-12',
        },
        {
          id: '3',
          title: 'Consistency King',
          description: 'Maintain a 30-day streak of completing all your daily goals',
          icon: '👑',
          color: '#9333EA',
          unlocked: false,
        },
        {
          id: '4',
          title: '5-Day Streak',
          description: 'Complete goals 5 days in a row',
          icon: '🔥',
          color: '#EF4444',
          unlocked: false,
          progress: 60,
        },
        {
          id: '5',
          title: 'Task Master',
          description: 'Complete 50 tasks in one day',
          icon: '✓',
          color: theme.colors.success,
          unlocked: false,
          progress: 34,
        },
        {
          id: '6',
          title: 'Hydration Hero',
          description: 'Log 8 glasses of water daily for 7 days',
          icon: '💧',
          color: theme.colors.primary,
          unlocked: false,
        },
        {
          id: '7',
          title: 'Perfect Week',
          description: 'Complete all weekly goals',
          icon: '🏆',
          color: theme.colors.warning,
          unlocked: false,
        },
        {
          id: '8',
          title: 'Goal Getter',
          description: 'Set and achieve 10 personal goals',
          icon: '🎯',
          color: '#10B981',
          unlocked: false,
        },
      ];
      setAchievements(mockAchievements);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const progressPercentage = Math.round(
    (unlockedCount / achievements.length) * 100
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Achievements</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stats Banner */}
        <View style={styles.statsBanner}>
          <View style={styles.statsContent}>
            <Text style={styles.statsTitle}>Total Badges</Text>
            <Text style={styles.statsValue}>{achievements.length}</Text>
          </View>
          <View style={styles.statsContent}>
            <Text style={styles.statsTitle}>Points Balance</Text>
            <Text style={styles.statsValue}>1,250</Text>
          </View>
        </View>

        {/* Featured Achievement */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>FEATURED ACHIEVEMENT</Text>
          <View style={styles.featuredCard}>
            <View style={styles.featuredIcon}>
              <Text style={styles.featuredIconText}>👑</Text>
            </View>
            <Text style={styles.featuredTitle}>Consistency King</Text>
            <Text style={styles.featuredDescription}>
              Maintain a 30-day streak of completing all your daily goals
            </Text>
          </View>
        </View>

        {/* Badges Grid */}
        <View style={styles.badgesSection}>
          <Text style={styles.sectionTitle}>Badges</Text>
          <View style={styles.tabsContainer}>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Badges</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Medals</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.tab}>
              <Text style={styles.tabText}>Rewards</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.badgesGrid}>
            {achievements.map((achievement) => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.text,
  },
  title: {
    ...theme.typography.h2,
  },
  placeholder: {
    width: 40,
  },
  statsBanner: {
    flexDirection: 'row',
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  statsContent: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  statsTitle: {
    ...theme.typography.caption,
    color: theme.colors.white,
    marginBottom: theme.spacing.xs,
  },
  statsValue: {
    ...theme.typography.h2,
    color: theme.colors.white,
    fontWeight: '700',
  },
  featuredSection: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.small,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: theme.spacing.md,
  },
  featuredCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl,
    alignItems: 'center',
    ...theme.shadows.md,
  },
  featuredIcon: {
    width: 80,
    height: 80,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.warning,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  featuredIconText: {
    fontSize: 40,
  },
  featuredTitle: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.sm,
  },
  featuredDescription: {
    ...theme.typography.body,
    textAlign: 'center',
    color: theme.colors.textSecondary,
  },
  badgesSection: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  tab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.white,
  },
  tabText: {
    ...theme.typography.body,
    fontWeight: '600',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});