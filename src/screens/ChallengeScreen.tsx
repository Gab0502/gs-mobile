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
import { ChallengeItem } from '../components/ChallengeItem';
import { Challenge } from '../types';

export const ChallengesScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [tab, setTab] = useState<'new' | 'in-progress' | 'completed'>('in-progress');

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    try {
      setLoading(true);
      const mockChallenges: Challenge[] = [
        {
          id: '1',
          title: '7-Day Meditation Streak',
          description: 'Meditate for 5+ minutes daily.',
          progress: 45,
          goal: '3/7 Days',
          reward: 50,
          deadline: '2025-11-22',
          status: 'in-progress',
          icon: '🧘',
        },
        {
          id: '2',
          title: 'Walk 10,000 Steps',
          description: 'Hit your daily step goal today.',
          progress: 65,
          goal: '6,500/10,000 Steps',
          reward: 100,
          deadline: '2025-11-15',
          status: 'in-progress',
          icon: '🚶',
        },
        {
          id: '3',
          title: 'Read for 20 Minutes',
          description: 'Unwind with a book every day.',
          progress: 0,
          goal: '0/20 Minutes',
          reward: 75,
          deadline: '2025-11-20',
          status: 'new',
          icon: '📚',
        },
        {
          id: '4',
          title: 'No Sugar for a Week',
          description: 'Avoid sugary foods for 7 days.',
          progress: 100,
          goal: '7/7 Days',
          reward: 200,
          deadline: '2025-10-10',
          status: 'completed',
          icon: '🍎',
        },
      ];

      setChallenges(mockChallenges);
    } finally {
      setLoading(false);
    }
  };

  const filteredChallenges = challenges.filter((challenge) => {
    if (tab === 'new') return challenge.status === 'new';
    if (tab === 'in-progress') return challenge.status === 'in-progress';
    if (tab === 'completed') return challenge.status === 'completed';
    return true;
  });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
     <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}></Text>
        </TouchableOpacity>

        <Text style={styles.title}>Focus Session</Text>

        <View style={{ width: 40 }} />
      </View>


      {/* TABS */}
      <View style={styles.tabsContainer}>
        {['new', 'in-progress', 'completed'].map((item) => (
          <TouchableOpacity key={item} onPress={() => setTab(item as any)} style={styles.tabWrapper}>
            <Text style={[styles.tabText, tab === item && styles.tabTextActive]}>
              {item === 'new'
                ? 'New'
                : item === 'in-progress'
                ? 'In Progress'
                : 'Completed'}
            </Text>
            {tab === item && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* LIST */}
      <ScrollView style={styles.list}>
        {filteredChallenges.length === 0 && (
          <Text style={styles.emptyText}>No challenges here.</Text>
        )}

        {filteredChallenges.map((challenge) => (
          <ChallengeItem key={challenge.id} challenge={challenge} />
        ))}
      </ScrollView>
    </View>
  );
};

/* STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF1F6',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.lg,
  },
  
  placeholder: {
    width: 28, // mesmo tamanho do ícone → centralização perfeita
  },
  
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E4FA3',
    textAlign: 'center',
    flex: 1,
  },
  
  headerIcon: {
    fontSize: 22,
    color: '#1E4FA3',
  },
  
  
  filterIcon: {
    fontSize: 24,
    color: '#1E4FA3',
  },
  
  backButton: {
    padding: 8,
  },
  title: {
    ...theme.typography.h2,
  },
  backIcon: {
    fontSize: 28,
    color: theme.colors.text,
  },
  menuIcon: {
    fontSize: 22,
  },

  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },

  tabWrapper: {
    alignItems: 'center',
    paddingBottom: 8,
  },

  tabText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '600',
  },

  tabTextActive: {
    color: '#4A90E2',
  },

  tabIndicator: {
    marginTop: 6,
    width: 60,
    height: 3,
    borderRadius: 50,
    backgroundColor: '#4A90E2',
  },

  list: {
    paddingHorizontal: 18,
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#999',
  },
});
