// src/types/index.ts

export interface Habit {
  id: string;
  name: string;
  type: 'good' | 'bad';
  category: 'prayer' | 'dhikr' | 'general' | 'bad';
  weight: number;
  completedDates: string[];
  icon: string;
}

export interface DailyStats {
  date: string;
  goodScore: number;
  badScore: number;
  completedHabits: string[];
}

export type TabType = 'home' | 'good' | 'bad' | 'stats';

export interface TreeProps {
  goodScore: number;
  badScore: number;
}
