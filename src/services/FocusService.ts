import { api } from './api';
import { FocusSession } from '../types';

export const focusService = {
  startSession: async (
    title: string,
    duration: number,
    type: 'work' | 'study' | 'meditation'
  ): Promise<FocusSession> => {
    const { data } = await api.post('/api/focus/start', {
      title,
      duration,
      type,
    });
    return data;
  },

  pauseSession: async (sessionId: string): Promise<void> => {
    await api.post(`/api/focus/${sessionId}/pause`);
  },

  completeSession: async (sessionId: string): Promise<void> => {
    await api.post(`/api/focus/${sessionId}/complete`);
  },

  getActiveSessions: async (): Promise<FocusSession[]> => {
    const { data } = await api.get('/api/focus/active');
    return data;
  },
};