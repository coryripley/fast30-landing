/**
 * Storage Abstraction Layer
 * 
 * This utility provides a consistent interface for data storage that works
 * in both web (localStorage) and native (Capacitor Preferences) environments.
 * 
 * When converting to Capacitor:
 * 1. Install: npm install @capacitor/preferences
 * 2. Uncomment the Capacitor implementation below
 * 3. Comment out the localStorage implementation
 */

// Uncomment when using Capacitor:
// import { Preferences } from '@capacitor/preferences';

interface StorageInterface {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  clear: () => Promise<void>;
}

// ============================================================================
// WEB IMPLEMENTATION (Current - uses localStorage)
// ============================================================================

const webStorage: StorageInterface = {
  async getItem(key: string): Promise<string | null> {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Storage setItem error:', error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Storage removeItem error:', error);
    }
  },

  async clear(): Promise<void> {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Storage clear error:', error);
    }
  },
};

// ============================================================================
// CAPACITOR IMPLEMENTATION (Uncomment when converting to iOS/Android)
// ============================================================================

/*
const capacitorStorage: StorageInterface = {
  async getItem(key: string): Promise<string | null> {
    try {
      const { value } = await Preferences.get({ key });
      return value;
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      await Preferences.set({ key, value });
    } catch (error) {
      console.error('Storage setItem error:', error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await Preferences.remove({ key });
    } catch (error) {
      console.error('Storage removeItem error:', error);
    }
  },

  async clear(): Promise<void> {
    try {
      await Preferences.clear();
    } catch (error) {
      console.error('Storage clear error:', error);
    }
  },
};
*/

// ============================================================================
// EXPORT - Switch between implementations here
// ============================================================================

// Current: Use web storage
export const storage = webStorage;

// When converting to Capacitor: Comment out line above, uncomment line below
// export const storage = capacitorStorage;

// ============================================================================
// HELPER FUNCTIONS - Use these throughout your app
// ============================================================================

/**
 * Get a value from storage and parse it as JSON
 */
export async function getStorageItem<T>(key: string, defaultValue?: T): Promise<T | null> {
  try {
    const value = await storage.getItem(key);
    if (value === null) {
      return defaultValue ?? null;
    }
    return JSON.parse(value) as T;
  } catch (error) {
    console.error(`Error parsing storage item ${key}:`, error);
    return defaultValue ?? null;
  }
}

/**
 * Set a value in storage (automatically stringifies)
 */
export async function setStorageItem<T>(key: string, value: T): Promise<void> {
  try {
    await storage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting storage item ${key}:`, error);
  }
}

/**
 * Remove a value from storage
 */
export async function removeStorageItem(key: string): Promise<void> {
  await storage.removeItem(key);
}

/**
 * Clear all storage
 */
export async function clearStorage(): Promise<void> {
  await storage.clear();
}

/**
 * Storage Key Architecture for FAST30 Multi-App Ecosystem
 * 
 * GLOBAL KEYS: Shared across ALL FAST30 apps (user profile, settings)
 * - Prefixed with 'fast30_global_'
 * - Same data regardless of which app (Push-Ups, Sit-Ups, etc.)
 * 
 * EXERCISE KEYS: Specific to each exercise type (workout progress, achievements)
 * - Prefixed with app's storageKeyPrefix (e.g., 'fast30_pushups_')
 * - Separate data per exercise type
 * 
 * APP KEYS: Specific to the current app instance
 * - For app-specific settings (IAP status, onboarding)
 */

import { APP_CONFIG } from '../../config/app-config';

// Global prefix for cross-app data
const GLOBAL_PREFIX = 'fast30_global';

// Get the exercise-specific prefix from app config
const getExercisePrefix = () => APP_CONFIG.storageKeyPrefix;

// Generate a global storage key (shared across all FAST30 apps)
export const getGlobalKey = (key: string): string => `${GLOBAL_PREFIX}_${key}`;

// Generate an exercise-specific storage key
export const getExerciseKey = (key: string): string => `${getExercisePrefix()}_${key}`;

/**
 * GLOBAL STORAGE KEYS - Shared across ALL FAST30 apps
 * These persist even if user has multiple FAST30 apps installed
 */
export const GLOBAL_KEYS = {
  // User Profile (shared)
  USER_NAME: getGlobalKey('userName'),
  USER_AGE: getGlobalKey('userAge'),
  USER_WEIGHT: getGlobalKey('userWeight'),
  USER_HEIGHT: getGlobalKey('userHeight'),
  USER_GENDER: getGlobalKey('userGender'),
  USER_PROFILE_IMAGE: getGlobalKey('userProfileImage'),
  
  // Global Settings (shared)
  SOUND_ENABLED: getGlobalKey('soundEnabled'),
  HAPTICS_ENABLED: getGlobalKey('hapticsEnabled'),
  
  // Health Goals (shared across exercises)
  HEALTH_GOALS: getGlobalKey('healthGoals'),
} as const;

/**
 * EXERCISE STORAGE KEYS - Specific to each exercise type
 * Each app (Push-Ups, Sit-Ups, etc.) has its own copy of these
 */
export const EXERCISE_KEYS = {
  // Workout Progress
  WORKOUT_PROGRESS: getExerciseKey('workoutProgress'),
  COMPLETED_CYCLES: getExerciseKey('completedCycles'),
  
  // Achievements
  TOTAL_REPS: getExerciseKey('totalReps'),
  STREAK_COUNT: getExerciseKey('streakCount'),
  BEST_STREAK: getExerciseKey('bestStreak'),
  ACHIEVEMENTS_UNLOCKED: getExerciseKey('achievementsUnlocked'),
  
  // App-specific settings
  ONBOARDING_COMPLETE: getExerciseKey('onboardingComplete'),
  LEGAL_CONSENT_ACCEPTED: getExerciseKey('legalConsentAccepted'),
  NOTIFICATIONS_ENABLED: getExerciseKey('notificationsEnabled'),
  REMINDER_TIME: getExerciseKey('reminderTime'),
  MOTIVATIONAL_MESSAGES: getExerciseKey('motivationalMessages'),
  
  // IAP Status (per-app purchase)
  IAP_KEEP_PROGRESS_PURCHASED: getExerciseKey('iapKeepProgressPurchased'),
  IAP_PURCHASE_DATE: getExerciseKey('iapPurchaseDate'),
} as const;

/**
 * Legacy STORAGE_KEYS for backward compatibility
 * @deprecated Use GLOBAL_KEYS or EXERCISE_KEYS instead
 */
export const STORAGE_KEYS = {
  // User Profile (now global)
  USER_NAME: GLOBAL_KEYS.USER_NAME,
  USER_AGE: GLOBAL_KEYS.USER_AGE,
  USER_WEIGHT: GLOBAL_KEYS.USER_WEIGHT,
  USER_HEIGHT: GLOBAL_KEYS.USER_HEIGHT,
  USER_GENDER: GLOBAL_KEYS.USER_GENDER,
  USER_PROFILE_IMAGE: GLOBAL_KEYS.USER_PROFILE_IMAGE,
  
  // Onboarding (now exercise-specific)
  ONBOARDING_COMPLETE: EXERCISE_KEYS.ONBOARDING_COMPLETE,
  LEGAL_CONSENT_ACCEPTED: EXERCISE_KEYS.LEGAL_CONSENT_ACCEPTED,
  
  // Health & Fitness
  HEALTH_GOALS: GLOBAL_KEYS.HEALTH_GOALS,
  WORKOUT_PROGRESS: EXERCISE_KEYS.WORKOUT_PROGRESS,
  COMPLETED_DAYS: getExerciseKey('completedDays'),
  CURRENT_DAY: getExerciseKey('currentDay'),
  START_DATE: getExerciseKey('startDate'),
  
  // Settings
  NOTIFICATIONS_ENABLED: EXERCISE_KEYS.NOTIFICATIONS_ENABLED,
  REMINDER_TIME: EXERCISE_KEYS.REMINDER_TIME,
  SOUND_ENABLED: GLOBAL_KEYS.SOUND_ENABLED,
  HAPTICS_ENABLED: GLOBAL_KEYS.HAPTICS_ENABLED,
  MOTIVATIONAL_MESSAGES: EXERCISE_KEYS.MOTIVATIONAL_MESSAGES,
  
  // Achievements
  TOTAL_PUSHUPS: EXERCISE_KEYS.TOTAL_REPS,
  STREAK_COUNT: EXERCISE_KEYS.STREAK_COUNT,
  BEST_STREAK: EXERCISE_KEYS.BEST_STREAK,
  ACHIEVEMENTS_UNLOCKED: EXERCISE_KEYS.ACHIEVEMENTS_UNLOCKED,
} as const;