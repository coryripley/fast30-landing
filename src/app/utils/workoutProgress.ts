export interface WorkoutProgress {
  difficultyLevel: 'entry' | 'intermediate' | 'expert';
  completedDays: number[];
  startDate: string;
}

import { getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '../../config/app-config';
import { EXERCISE_KEYS } from './storage';

// Use namespaced storage key from the centralized storage system
const getStorageKey = () => EXERCISE_KEYS.WORKOUT_PROGRESS;

// Helper: Get current day from completedDays
export const getCurrentDay = (progress: WorkoutProgress, totalDays: number = 30): number => {
  // Demo override for testing/demo purposes
  if (APP_CONFIG.enableDemoOverride && APP_CONFIG.demoDayOverride) {
    return APP_CONFIG.demoDayOverride;
  }
  
  // Otherwise, return the first uncompleted day
  for (let day = 1; day <= totalDays; day++) {
    if (!progress.completedDays.includes(day)) {
      return day;
    }
  }
  // All days completed, return last day
  return totalDays;
};

// Create a fresh start for new users
const createFreshProgress = (): WorkoutProgress => {
  return {
    difficultyLevel: 'entry',
    completedDays: [],
    startDate: new Date().toISOString().split('T')[0]
  };
};

// Create demo progress for testing (only used when demo mode is enabled)
const createDemoProgress = (): WorkoutProgress => {
  const demoDay = APP_CONFIG.demoDayOverride || 21;
  const completedDays = Array.from({ length: demoDay - 1 }, (_, i) => i + 1);
  
  // Calculate start date based on demo day
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - (demoDay - 1));
  
  return {
    difficultyLevel: 'intermediate',
    completedDays,
    startDate: startDate.toISOString().split('T')[0]
  };
};

export const initializeWorkoutProgress = (): WorkoutProgress => {
  const storageKey = getStorageKey();
  const saved = localStorage.getItem(storageKey);
  
  if (saved) {
    return JSON.parse(saved);
  }
  
  // For demo mode, create demo progress; otherwise fresh start
  const progress = APP_CONFIG.enableDemoOverride 
    ? createDemoProgress() 
    : createFreshProgress();
  
  localStorage.setItem(storageKey, JSON.stringify(progress));
  return progress;
};

export const getWorkoutProgress = (): WorkoutProgress => {
  const storageKey = getStorageKey();
  const saved = localStorage.getItem(storageKey);
  
  if (saved) {
    const parsed = JSON.parse(saved);
    
    // Migration: Remove old currentDay field if it exists
    if ('currentDay' in parsed) {
      delete parsed.currentDay;
      localStorage.setItem(storageKey, JSON.stringify(parsed));
    }
    return parsed;
  }
  
  return initializeWorkoutProgress();
};

export const updateWorkoutProgress = (progress: Partial<WorkoutProgress>) => {
  const storageKey = getStorageKey();
  const current = getWorkoutProgress();
  const updated = { ...current, ...progress };
  localStorage.setItem(storageKey, JSON.stringify(updated));
  return updated;
};

export const completeWorkout = (day: number) => {
  const storageKey = getStorageKey();
  const progress = getWorkoutProgress();
  if (!progress.completedDays.includes(day)) {
    progress.completedDays.push(day);
    progress.completedDays.sort((a, b) => a - b);
  }
  
  localStorage.setItem(storageKey, JSON.stringify(progress));
  return progress;
};

export const isWorkoutCompleted = (day: number): boolean => {
  const progress = getWorkoutProgress();
  return progress.completedDays.includes(day);
};

export const getCompletionPercentage = (): number => {
  const progress = getWorkoutProgress();
  return Math.round((progress.completedDays.length / 30) * 100);
};

export const getDaysRemaining = (): number => {
  const progress = getWorkoutProgress();
  const currentDay = getCurrentDay(progress, 30);
  return 30 - currentDay + 1;
};

export const getTotalPushupsCompleted = (level: 'entry' | 'intermediate' | 'expert'): number => {
  const progress = getWorkoutProgress();
  
  return progress.completedDays.reduce((total, day) => {
    const workout = getWorkoutForDay(level, day);
    return total + (workout?.totalAmount || 0);
  }, 0);
};

// Get current cycle progress (0-30)
// When Day 30 is completed and loops back to Day 1, this returns 0
export const getCycleProgress = (progress: WorkoutProgress): number => {
  const currentDay = getCurrentDay(progress);
  const completedCount = progress.completedDays.length;
  
  // If we've completed all 30 days and are back at day 1, reset to 0
  // This happens when currentDay is 30 and all 30 days are completed
  if (completedCount >= 30 && currentDay === 30) {
    // Check if all days 1-30 are completed
    const allDaysCompleted = Array.from({ length: 30 }, (_, i) => i + 1)
      .every(day => progress.completedDays.includes(day));
    
    if (allDaysCompleted) {
      return 30; // Show 100% when all 30 are complete
    }
  }
  
  // Count unique completed days in the range 1-30
  const uniqueCompletedInCycle = progress.completedDays
    .filter(day => day >= 1 && day <= 30)
    .length;
  
  return uniqueCompletedInCycle;
};

// Get cycle completion percentage (0-100)
export const getCycleCompletionPercentage = (): number => {
  const progress = getWorkoutProgress();
  const cycleProgress = getCycleProgress(progress);
  return Math.round((cycleProgress / 30) * 100);
};