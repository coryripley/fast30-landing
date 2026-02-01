export interface WorkoutProgress {
  difficultyLevel: 'entry' | 'intermediate' | 'expert';
  completedDays: number[];
  startDate: string;
}

import { getWorkoutForDay } from '../data/workoutPrograms';
import { APP_CONFIG } from '@/config/app-config';

const STORAGE_KEY = 'workoutProgress';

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

export const initializeWorkoutProgress = (): WorkoutProgress => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  
  // Initialize with day 21 for evaluation (days 1-20 completed)
  const progress: WorkoutProgress = {
    difficultyLevel: 'intermediate',
    completedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    startDate: '2026-01-06' // Day 1 was 20 days ago (today is Jan 26, 2026, so we're on day 21)
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  return progress;
};

export const getWorkoutProgress = (): WorkoutProgress => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    
    // Force update to day 21 for evaluation if not already set correctly
    // Check if we need to reset to evaluation state (day 21)
    const shouldResetToEvaluation = parsed.completedDays.length !== 20 || 
                                     parsed.difficultyLevel !== 'intermediate';
    
    if (shouldResetToEvaluation) {
      const evaluationProgress: WorkoutProgress = {
        difficultyLevel: 'intermediate',
        completedDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        startDate: '2026-01-06' // Day 1 was 20 days ago (today is Jan 26, 2026, so we're on day 21)
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluationProgress));
      return evaluationProgress;
    }
    
    // Migration: Remove old currentDay field if it exists
    if ('currentDay' in parsed) {
      delete parsed.currentDay;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  }
  return initializeWorkoutProgress();
};

export const updateWorkoutProgress = (progress: Partial<WorkoutProgress>) => {
  const current = getWorkoutProgress();
  const updated = { ...current, ...progress };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const completeWorkout = (day: number) => {
  const progress = getWorkoutProgress();
  if (!progress.completedDays.includes(day)) {
    progress.completedDays.push(day);
    progress.completedDays.sort((a, b) => a - b);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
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