import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../styles/theme';
import { ProgressCircle } from '../components/ProgressCircle';
import { DailyProgress } from '../types';
import { formatTime } from '../utils/helpers';

export const DashboardScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState<DailyProgress | null>(null);

  // CRONÔMETRO (24:16 do Figma)
  const [timer, setTimer] = useState(24 * 60 + 16);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Inicia o cronômetro
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const formatTimer = (t: number) => {
    const m = Math.floor(t / 60);
    const s = t % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      setLoading(true);

      // MOCK (substituir por API)
      const mockProgress: DailyProgress = {
        steps: 8450,
        stepsGoal: 10000,
        focusTime: 85,
        focusTimeGoal: 120,
        hydration: 4,
        hydrationGoal: 8,
        tasksCompleted: 2,
        tasksTotal: 5,
      };

      setProgress(mockProgress);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !progress) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  const overallProgress = Math.round(
    ((progress.steps / progress.stepsGoal +
      progress.focusTime / progress.focusTimeGoal +
      progress.hydration / progress.hydrationGoal +
      progress.tasksCompleted / progress.tasksTotal) /
      4) *
      100
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* TOP HEADER */}
      <View style={styles.topHeader}>
        <Text style={styles.topHeaderTitle}>Dashboard</Text>
        <TouchableOpacity style={styles.topHeaderAvatar}>
          <Text style={{ fontSize: 20 }}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* TÍTULO */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good Morning, Alex</Text>
        <Text style={styles.subtitle}>
          Your focus for today is wellness. Stay hydrated and mindful.
        </Text>
      </View>

      {/* CÍRCULO DE PROGRESSO */}
      <View style={styles.progressSection}>
        <ProgressCircle
          progress={overallProgress}
          label="Today's Progress"
        />
      </View>

      {/* GRID: PASSOS / FOCUS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>👣</Text>
          <Text style={styles.statValue}>
            {progress.steps.toLocaleString()}
          </Text>
          <Text style={styles.statLabel}>Steps</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⏱️</Text>
          <Text style={styles.statValue}>{formatTime(progress.focusTime)}</Text>
          <Text style={styles.statLabel}>Focus Time</Text>
        </View>
      </View>

      {/* GRID: HIDRATAÇÃO / TASKS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💧</Text>
          <Text style={styles.statValue}>
            {progress.hydration}/{progress.hydrationGoal}
          </Text>
          <Text style={styles.statLabel}>Hydration</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>✓</Text>
          <Text style={styles.statValue}>
            {progress.tasksCompleted}/{progress.tasksTotal}
          </Text>
          <Text style={styles.statLabel}>Tasks Done</Text>
        </View>
      </View>

      {/* CURRENT FOCUS */}
      <View style={styles.currentFocus}>
        <View style={styles.currentFocusHeader}>
          <Text style={styles.currentFocusLabel}>Current Focus</Text>
          <Text style={styles.currentFocusTime}>{formatTimer(timer)}</Text>
        </View>

        <Text style={styles.currentFocusTitle}>Design Landing Page</Text>

        <TouchableOpacity style={styles.completeButton}>
          <Text style={styles.completeButtonText}>Mark as Complete</Text>
        </TouchableOpacity>
      </View>

      {/* NEW ACTIVITY */}
      <Text style={styles.sectionTitle}>Start a New Activity</Text>

      <View style={styles.activityRow}>
        <TouchableOpacity style={styles.activityButton}>
          <Text style={styles.activityIcon}>📝</Text>
          <Text style={styles.activityText}>New Task</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.activityButton}>
          <Text style={styles.activityIcon}>⏰</Text>
          <Text style={styles.activityText}>Start Focus</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.activityButton}>
          <Text style={styles.activityIcon}>💧</Text>
          <Text style={styles.activityText}>Log Water</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

/* ============================================================
   ESTILOS — EXATO COMO SEU FIGMA E USANDO SEU TEMA
   ============================================================ */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  /* HEADER SUPERIOR */
  topHeader: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topHeaderTitle: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: '600',
  },
  topHeaderAvatar: {
    width: 36,
    height: 36,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },

  /* Texto inicial */
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  greeting: {
    ...theme.typography.h2,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.caption,
    maxWidth: '90%',
  },

  /* Progress */
  progressSection: {
    alignItems: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },

  /* GRID */
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },

  statCard: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },

  statIcon: {
    fontSize: 26,
    marginBottom: theme.spacing.xs,
  },

  statValue: {
    ...theme.typography.h3,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },

  statLabel: {
    ...theme.typography.caption,
  },

  /* CURRENT FOCUS */
  currentFocus: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
  },

  currentFocusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },

  currentFocusLabel: {
    ...theme.typography.caption,
  },

  currentFocusTime: {
    ...theme.typography.body,
    fontWeight: '600',
  },

  currentFocusTitle: {
    ...theme.typography.h3,
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },

  completeButton: {
    backgroundColor: theme.colors.success,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },

  completeButtonText: {
    color: theme.colors.white,
    fontWeight: '700',
    fontSize: 16,
  },

  /* NEW ACTIVITY */
  sectionTitle: {
    ...theme.typography.h3,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },

  activityRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },

  activityButton: {
    flex: 1,
    backgroundColor: theme.colors.white,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },

  activityIcon: {
    fontSize: 26,
    marginBottom: theme.spacing.xs,
  },

  activityText: {
    ...theme.typography.small,
    fontWeight: '600',
  },

  /* Loading */
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
});
