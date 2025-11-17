import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { theme } from '../styles/theme';
import { MoodSelector } from '../components/MoodSelector';
import { ActivityCard } from '../components/ActivityCard';
import { MoodType, Activity } from '../types';
import { moodService } from '../services/moodService';

export const MoodCheckInScreen: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<MoodType>();
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestedActivities: Activity[] = [
    {
      id: '1',
      title: '5-min Meditation',
      subtitle: 'Clear your mind',
      duration: '5 min',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773',
      category: 'mindfulness',
    },
    {
      id: '2',
      title: 'Go for a walk',
      subtitle: 'Get some fresh air',
      duration: '10 min',
      image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e',
      category: 'physical',
    },
    {
      id: '3',
      title: 'Listen to Music',
      subtitle: 'Relaxing sounds',
      duration: '15 min',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      category: 'creative',
    },
  ];

  const handleLogMood = async () => {
    if (!selectedMood) {
      Alert.alert('Select a mood', 'Please select how you are feeling');
      return;
    }

    try {
      setLoading(true);
      await moodService.logMood(selectedMood, note);
      Alert.alert('Success!', 'Mood logged successfully');
      setSelectedMood(undefined);
      setNote('');
    } catch (error) {
      Alert.alert('Error', 'Failed to log mood');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      <MoodSelector selectedMood={selectedMood} onSelect={setSelectedMood} />

      {selectedMood && (
        <View style={styles.noteSection}>
          <Text style={styles.noteLabel}>What's on your mind?</Text>
          <TextInput
            style={styles.noteInput}
            placeholder="Tell us more..."
            placeholderTextColor={theme.colors.textSecondary}
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>
      )}

      <View style={styles.activitiesSection}>
        <Text style={styles.sectionTitle}>Try one of these activities</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {suggestedActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onPress={() => console.log('Activity pressed')}
            />
          ))}
        </ScrollView>
      </View>

      {selectedMood && (
        <TouchableOpacity
          style={[styles.logButton, loading && styles.logButtonDisabled]}
          onPress={handleLogMood}
          disabled={loading}
        >
          <Text style={styles.logButtonText}>
            {loading ? 'Logging...' : 'Log Mood'}
          </Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.text,
  },
  closeIcon: {
    fontSize: 24,
    color: theme.colors.text,
    padding: theme.spacing.sm,
  },
  noteSection: {
    padding: theme.spacing.lg,
  },
  noteLabel: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.md,
  },
  noteInput: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    ...theme.typography.body,
    color: theme.colors.text,
    minHeight: 100,
    ...theme.shadows.sm,
  },
  activitiesSection: {
    paddingVertical: theme.spacing.lg,
    paddingLeft: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h3,
    marginBottom: theme.spacing.md,
  },
  logButton: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.md,
  },
  logButtonDisabled: {
    opacity: 0.6,
  },
  logButtonText: {
    ...theme.typography.body,
    color: theme.colors.white,
    fontWeight: '700',
  },
});