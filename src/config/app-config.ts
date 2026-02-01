// Application configuration - easily swap exercise types
export const APP_CONFIG = {
  exercise: 'pushups', // Can be: pushups, situps, burpees, etc.
  exerciseType: 'Pushups', // Display name
  displayName: 'Push-Ups', // Display name for UI text
  totalDays: 30,
  totalReps: 100,
  name: '100 Pushups in 30 Days',
  appSlug: 'pushups', // Used for namespacing storage keys
  storageKeyPrefix: 'fast30_pushups', // Prefix for storage keys to prevent conflicts
  enableKeepProgressAccess: false, // Enable/disable Keep Progress Access feature
  enableDemoOverride: false, // PRODUCTION: Set to false before deployment
  demoDayOverride: 21, // Only used when enableDemoOverride is true
  theme: {
    primary: '#FAFF04', // Bright yellow
    background: '#0A0A0A', // Near black
    card: '#1A1A1A', // Dark gray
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