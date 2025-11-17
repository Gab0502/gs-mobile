import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { theme } from '../styles/theme';
import { formatDuration } from '../utils/helpers';

export const FocusModeScreen: React.FC = () => {
  const totalDuration = 25 * 60;

  const [timeRemaining, setTimeRemaining] = useState(24 * 60 + 17);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // SVG CIRCLE SETTINGS
  const size = 260;
  const strokeWidth = 16;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = 1 - timeRemaining / totalDuration;
  const strokeDashoffset = circumference * progress;

  // TIMER
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && !isPaused && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            Alert.alert('Well done!', 'Your focus session is complete.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, isPaused, timeRemaining]);

  const handlePlayPause = () => {
    if (!isRunning) {
      setIsRunning(true);
      setIsPaused(false);
    } else {
      setIsPaused((prev) => !prev);
    }
  };

  const handleReset = () => {
    setTimeRemaining(totalDuration);
    setIsRunning(false);
    setIsPaused(false);
  };

  const handleSkip = () => {
    Alert.alert(
      'Skip Session',
      'Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip',
          onPress: () => {
            setIsRunning(false);
            setTimeRemaining(totalDuration);
          },
        },
      ]
    );
  };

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


      {/* TASK TITLE */}
      <Text style={styles.taskTitle}>Write Project Proposal</Text>

      {/* TIMER RING */}
      <View style={styles.timerWrapper}>
        <Svg width={size} height={size}>
          {/* Background circle */}
          <Circle
            stroke="#E5EBF5"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />

          {/* Progress Ring */}
          <Circle
            stroke={theme.colors.primary}
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>

        {/* TIME */}
        <View style={styles.timerCenter}>
          <Text style={styles.timerText}>{formatDuration(timeRemaining)}</Text>
          <Text style={styles.remainingLabel}>remaining</Text>
        </View>
      </View>

      {/* CONTROLS */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.smallControl} onPress={handleReset}>
          <Text style={styles.iconSmall}>↻</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.playControl} onPress={handlePlayPause}>
          <Text style={styles.iconPlay}>{isPaused || !isRunning ? '▶' : '⏸'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.smallControl} onPress={handleSkip}>
          <Text style={styles.iconSmall}>⏭</Text>
        </TouchableOpacity>
      </View>

      {/* SOUND OPTION */}
      <TouchableOpacity style={styles.soundButton}>
        <Text style={styles.soundIcon}>≋</Text>
        <Text style={styles.soundLabel}>Rain</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing.lg,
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

  headerTitle: {
    ...theme.typography.h3,
  },

  taskTitle: {
    ...theme.typography.h2,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },

  timerWrapper: {
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  timerCenter: {
    position: 'absolute',
    alignItems: 'center',
  },

  timerText: {
    fontSize: 56,
    fontWeight: '700',
    color: theme.colors.primaryDark,
  },

  remainingLabel: {
    ...theme.typography.caption,
    marginTop: 6,
  },

  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.xl,
    marginTop: 40,
  },

  smallControl: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },

  iconSmall: {
    fontSize: 26,
    color: theme.colors.text,
  },

  playControl: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: theme.colors.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.md,
  },

  iconPlay: {
    fontSize: 32,
    color: theme.colors.white,
  },

  soundButton: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 40,
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    gap: 10,
    ...theme.shadows.sm,
  },

  soundIcon: {
    fontSize: 20,
    color: theme.colors.primaryDark,
  },

  soundLabel: {
    ...theme.typography.body,
    fontWeight: '600',
  },
});
