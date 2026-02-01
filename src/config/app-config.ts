// Application configuration - easily swap exercise types
// This file is the ONLY file that changes between single-exercise apps
// The core engine files are shared across all FAST30 apps

export type ExerciseType = 
  | 'pushups' | 'situps' | 'pullups' | 'squats' | 'burpees' 
  | 'planks' | 'wallsit' | 'toetouches' | 'jumpingrope' 
  | 'flexibility' | 'steps' | 'meditation';

export type AppType = 'single' | 'multi';

export interface AppConfig {
  // App Identity
  appId: string;
  appSlug: string;
  appType: AppType;
  appPrice: number;
  iapPrice: number;
  
  // Exercise Configuration
  exercise: ExerciseType;
  exerciseType: string;
  displayName: string;
  totalDays: number;
  totalReps: number;
  name: string;
  
  // For multi-exercise apps, list all included exercises
  includedExercises?: ExerciseType[];
  
  // Storage
  storageKeyPrefix: string;
  
  // Features
  enableKeepProgressAccess: boolean;
  enableDemoOverride: boolean;
  demoDayOverride: number;
  
  // Theme
  theme: {
    primary: string;
    background: string;
    card: string;
    cardSecondary: string;
    text: string;
    textSecondary: string;
    border: string;
  };
}

export const APP_CONFIG: AppConfig = {
  // App Identity
  appId: 'com.fast30apps.pushups',
  appSlug: 'pushups',
  appType: 'single',
  appPrice: 4.99,
  iapPrice: 2.99,
  
  // Exercise Configuration
  exercise: 'pushups',
  exerciseType: 'Pushups',
  displayName: 'Push-Ups',
  totalDays: 30,
  totalReps: 100,
  name: '100 Pushups in 30 Days',
  
  // Storage - prefix for all exercise-specific data
  storageKeyPrefix: 'fast30_pushups',
  
  // Features
  enableKeepProgressAccess: false,
  enableDemoOverride: false,
  demoDayOverride: 21,
  
  // Theme (shared across all FAST30 apps)
  theme: {
    primary: '#FAFF04',
    background: '#0A0A0A',
    card: '#1A1A1A',
    cardSecondary: '#141414',
    text: '#FFFFFF',
    textSecondary: '#A0A0A0',
    border: '#2A2A2A',
  },
};

// Easy swap function for different exercises
export const setExercise = (type: 'pushups' | 'situps' | 'burpees') => {
  const configs = {
    pushups: {
      exercise: 'pushups',
      exerciseType: 'Pushups',
      name: '100 Pushups in 30 Days',
    },
    situps: {
      exercise: 'situps',
      exerciseType: 'Sit-ups',
      name: '100 Sit-ups in 30 Days',
    },
    burpees: {
      exercise: 'burpees',
      exerciseType: 'Burpees',
      name: '100 Burpees in 30 Days',
    },
  };
  
  return { ...APP_CONFIG, ...configs[type] };
};