import { api } from './api';
import { MoodEntry, MoodType } from '../types';

export const moodService = {
  logMood: async (mood: MoodType, note?: string): Promise<MoodEntry> => {
    const { data } = await api.post('/api/mood/log', { mood, note });
    return data;
  },

  getMoodHistory: async (days: number = 7): Promise<MoodEntry[]> => {
    const { data } = await api.get('/api/mood/history', {
      params: { days },
    });
    return data;
  },

  getMoodInsights: async (): Promise<any> => {
    const { data } = await api.get('/api/mood/insights');
    return data;
  },
};