import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
} from "react-native";
import { theme } from "../styles/theme";
import { BreakCard } from "../components/BreakCard";
import { BreakActivity } from "../types";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "mindfulness", label: "Mindfulness" },
  { id: "stretch", label: "Stretch" },
  { id: "focus", label: "Focus" },
];

export const BreaksScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activities, setActivities] = useState<BreakActivity[]>([]);
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Timer modal state
  const [timerVisible, setTimerVisible] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<BreakActivity | null>(
    null
  );
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    setLoading(true);

    const mockActivities: BreakActivity[] = [
      {
        id: "1",
        title: "Mindful Breathing",
        description: "Focus on your breath to calm your mind.",
        duration: 2,
        category: "mindfulness",
        icon: "🧘",
        color: theme.colors.primary,
      },
      {
        id: "2",
        title: "Quick Desk Stretch",
        description: "Release tension with simple stretches.",
        duration: 5,
        category: "physical",
        icon: "🤸",
        color: theme.colors.success,
      },
      {
        id: "3",
        title: "Listen to Calming Music",
        description: "Relax your mind with a peaceful melody.",
        duration: 5,
        category: "creative",
        icon: "🎵",
        color: "#9333EA",
      },
      {
        id: "4",
        title: "Gratitude Jot Down",
        description: "Write down three things you're grateful for.",
        duration: 3,
        category: "mindfulness",
        icon: "✍️",
        color: theme.colors.warning,
      },
    ];

    setActivities(mockActivities);
    setLoading(false);
  };

  const filteredActivities =
    selectedFilter === "all"
      ? activities
      : activities.filter((a) => a.category === selectedFilter);

  // TIMER LOGIC
  useEffect(() => {
    if (!timerVisible || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [timerVisible, secondsLeft]);

  const openTimer = (activity: BreakActivity) => {
    setCurrentActivity(activity);
    setSecondsLeft(activity.duration * 60);
    setTimerVisible(true);
  };

  const closeTimer = () => {
    setTimerVisible(false);
    setCurrentActivity(null);
    setSecondsLeft(0);
  };

  if (loading)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Take a Break</Text>

        <View style={{ width: 40 }} />
      </View>

      {/* BANNER */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Refresh & Recharge</Text>
        <Text style={styles.bannerSubtitle}>
          Choose a short activity to clear your mind and boost your energy.
        </Text>
      </View>

      {/* FILTER TABS */}
      <View style={styles.tabsContainer}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f.id}
            onPress={() => setSelectedFilter(f.id)}
            style={[
              styles.tab,
              selectedFilter === f.id && styles.tabActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                selectedFilter === f.id && styles.tabTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <ScrollView
        style={styles.activitiesList}
        showsVerticalScrollIndicator={false}
      >
        {filteredActivities.map((activity) => (
          <BreakCard
            key={activity.id}
            activity={activity}
            onStart={() => openTimer(activity)}
          />
        ))}
      </ScrollView>

      {/* TIMER MODAL */}
      <Modal animationType="slide" transparent visible={timerVisible}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {currentActivity && (
              <>
                <Text style={styles.modalTitle}>{currentActivity.title}</Text>

                <Text style={styles.timerText}>
                  {formatTime(secondsLeft)}
                </Text>

                <TouchableOpacity
                  style={styles.stopButton}
                  onPress={closeTimer}
                >
                  <Text style={styles.stopText}>Stop</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

/* STYLE */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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

  banner: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.lg,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
  },
  bannerTitle: {
    ...theme.typography.h2,
    color: theme.colors.white,
    marginBottom: 2,
  },
  bannerSubtitle: {
    ...theme.typography.body,
    color: theme.colors.white,
    opacity: 0.9,
  },

  tabsContainer: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#E5EAF1",
    marginRight: 10,
  },
  tabActive: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
  },
  tabTextActive: {
    color: theme.colors.white,
  },

  activitiesList: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },

  /* MODAL */
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: theme.colors.white,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    alignItems: "center",
  },
  modalTitle: {
    ...theme.typography.h2,
    marginBottom: 20,
    textAlign: "center",
  },
  timerText: {
    fontSize: 64,
    color: theme.colors.primaryDark,
    fontWeight: "700",
    marginBottom: 40,
  },
  stopButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: theme.borderRadius.lg,
  },
  stopText: {
    color: theme.colors.white,
    fontWeight: "600",
    fontSize: 18,
  },
});
