import { MoodType } from "../types";

export const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };
  
  export const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  export const getMoodEmoji = (mood: MoodType): string => {
    const moodEmojis = {
      happy: '😊',
      calm: '😌',
      sad: '😢',
      anxious: '😰',
      tired: '😴',
      energetic: '🤩',
    };
    return moodEmojis[mood];
  };
  
  export const getMoodColor = (mood: MoodType): string => {
    const moodColors = {
      happy: '#FDE047',
      calm: '#4A90E2',
      sad: '#94A3B8',
      anxious: '#F59E0B',
      tired: '#6B7280',
      energetic: '#6EE7B7',
    };
    return moodColors[mood];
  };
  
  export const calculateProgress = (current: number, goal: number): number => {
    return Math.min(Math.round((current / goal) * 100), 100);
  };