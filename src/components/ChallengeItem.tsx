import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../styles/theme';
import { Challenge } from '../types';

interface ChallengeItemProps {
  challenge: Challenge;
}

export const ChallengeItem: React.FC<ChallengeItemProps> = ({ challenge }) => {
  const isCompleted = challenge.status === 'completed';

  const isNew = challenge.status === 'new';
  return (
    <View style={styles.card}>
      {/* ICON */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{challenge.icon}</Text>
      </View>

      {/* TITLE + DESCRIPTION */}
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{challenge.title}</Text>
        <Text style={styles.description}>{challenge.description}</Text>

        {/* PROGRESS + REWARD */}
        <View style={styles.row}>
          <Text style={styles.progressText}>{challenge.goal}</Text>

          <View style={styles.rewardRow}>
            <Text style={styles.rewardIcon}>💡</Text>
            <Text style={styles.rewardValue}>{challenge.reward}</Text>
          </View>
        </View>

        {/* BAR */}
        {!isNew && (
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${challenge.progress}%` },
              ]}
            />
          </View>
        )}
      </View>

      {/* JOIN BUTTON */}
      {isNew && (
        <TouchableOpacity style={styles.joinButton}>
          <Text style={styles.joinButtonText}>Join Challenge</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E6F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },

  icon: {
    fontSize: 26,
  },

  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E4FA3',
  },

  description: {
    fontSize: 14,
    color: '#7A869A',
    marginTop: 2,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  progressText: {
    color: '#1E4FA3',
    fontWeight: '600',
    fontSize: 14,
  },

  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },

  rewardIcon: {
    fontSize: 16,
  },

  rewardValue: {
    fontWeight: '700',
    fontSize: 14,
    color: '#F2C94C',
  },

  progressBarBackground: {
    width: '100%',
    height: 8,
    backgroundColor: '#E6E6E6',
    marginTop: 8,
    borderRadius: 10,
  },

  progressBarFill: {
    height: 8,
    backgroundColor: '#7ED957',
    borderRadius: 10,
  },

  joinButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    alignSelf: 'center',
    marginLeft: 10,
  },

  joinButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});
