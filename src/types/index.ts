export type MoodType = 'happy' | 'calm' | 'sad' | 'anxious' | 'tired' | 'energetic';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  level: number;
  totalPoints: number;
}

export interface DailyProgress {
  steps: number;
  stepsGoal: number;
  focusTime: number; // em minutos
  focusTimeGoal: number;
  hydration: number; // copos de água
  hydrationGoal: number;
  tasksCompleted: number;
  tasksTotal: number;
}

export interface MoodEntry {
  id: string;
  mood: MoodType;
  note?: string;
  timestamp: string;
}

export interface FocusSession {
  id: string;
  title: string;
  duration: number; // em minutos
  remaining: number;
  isActive: boolean;
  type: 'work' | 'study' | 'meditation';
}

export interface BreakActivity {
  id: string;
  title: string;
  description: string;
  duration: number; // em minutos
  category: 'mindfulness' | 'physical' | 'creative';
  icon: string;
  color: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number; // 0-100
  goal: string;
  reward: number; // pontos
  deadline: string;
  status: 'in-progress' | 'completed' | 'new';
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress?: number;
}

export interface Activity {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  image: string;
  category: string;
}
