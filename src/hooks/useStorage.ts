// src/hooks/useStorage.ts

import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit, DailyStats } from '../types';
import { STORAGE_KEYS, DEFAULT_HABITS } from '../constants';

export const useStorage = () => {
  const [habits, setHabits] = useState<Habit[]>(DEFAULT_HABITS);
  const [stats, setStats] = useState<DailyStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [savedHabits, savedStats] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.habits),
        AsyncStorage.getItem(STORAGE_KEYS.stats),
      ]);

      if (savedHabits) {
        setHabits(JSON.parse(savedHabits));
      }
      if (savedStats) {
        setStats(JSON.parse(savedStats));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveHabits = useCallback(async (newHabits: Habit[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(newHabits));
      setHabits(newHabits);
    } catch (error) {
      console.error('Error saving habits:', error);
    }
  }, []);

  const saveStats = useCallback(async (newStats: DailyStats[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(newStats));
      setStats(newStats);
    } catch (error) {
      console.error('Error saving stats:', error);
    }
  }, []);

  const toggleHabit = useCallback(async (habitId: string, date: string) => {
    const newHabits = habits.map(habit => {
      if (habit.id !== habitId) return habit;

      const isCompleted = habit.completedDates.includes(date);
      const newCompletedDates = isCompleted
        ? habit.completedDates.filter(d => d !== date)
        : [...habit.completedDates, date];

      return { ...habit, completedDates: newCompletedDates };
    });

    await saveHabits(newHabits);

    // Update stats
    const todayStats = calculateDayStats(newHabits, date);
    const filteredStats = stats.filter(s => s.date !== date);
    const newStats = [...filteredStats, todayStats];
    await saveStats(newStats);
  }, [habits, stats, saveHabits, saveStats]);

  const addHabit = useCallback(async (habit: Omit<Habit, 'id' | 'completedDates'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      completedDates: [],
    };
    const newHabits = [...habits, newHabit];
    await saveHabits(newHabits);
  }, [habits, saveHabits]);

  const deleteHabit = useCallback(async (habitId: string) => {
    const newHabits = habits.filter(h => h.id !== habitId);
    await saveHabits(newHabits);
  }, [habits, saveHabits]);

  const resetAllData = useCallback(async () => {
    try {
      await AsyncStorage.multiRemove([STORAGE_KEYS.habits, STORAGE_KEYS.stats]);
      setHabits(DEFAULT_HABITS);
      setStats([]);
    } catch (error) {
      console.error('Error resetting data:', error);
    }
  }, []);

  return {
    habits,
    stats,
    isLoading,
    toggleHabit,
    addHabit,
    deleteHabit,
    resetAllData,
  };
};

// Helper function
const calculateDayStats = (habits: Habit[], date: string): DailyStats => {
  let goodScore = 0;
  let badScore = 0;
  const completedHabits: string[] = [];

  habits.forEach(habit => {
    if (habit.completedDates.includes(date)) {
      completedHabits.push(habit.id);
      if (habit.type === 'good') {
        goodScore += habit.weight;
      } else {
        badScore += habit.weight;
      }
    }
  });

  return { date, goodScore, badScore, completedHabits };
};

export default useStorage;
