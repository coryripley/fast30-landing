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
 * Storage keys used throughout the app
 * Centralizing these prevents typos and makes refactoring easier
 */
export const STORAGE_KEYS = {
  // User Profile
  USER_NAME: 'userName',
  USER_AGE: 'userAge',
  USER_WEIGHT: 'userWeight',
  USER_HEIGHT: 'userHeight',
  USER_GENDER: 'userGender',
  USER_PROFILE_IMAGE: 'userProfileImage',
  
  // Onboarding
  ONBOARDING_COMPLETE: 'onboardingComplete',
  LEGAL_CONSENT_ACCEPTED: 'legalConsentAccepted',
  
  // Health & Fitness
  HEALTH_GOALS: 'healthGoals',
  WORKOUT_PROGRESS: 'workoutProgress',
  COMPLETED_DAYS: 'completedDays',
  CURRENT_DAY: 'currentDay',
  START_DATE: 'startDate',
  
  // Settings
  NOTIFICATIONS_ENABLED: 'notificationsEnabled',
  REMINDER_TIME: 'reminderTime',
  SOUND_ENABLED: 'soundEnabled',
  HAPTICS_ENABLED: 'hapticsEnabled',
  MOTIVATIONAL_MESSAGES: 'motivationalMessages',
  
  // Achievements
  TOTAL_PUSHUPS: 'totalPushups',
  STREAK_COUNT: 'streakCount',
  BEST_STREAK: 'bestStreak',
  ACHIEVEMENTS_UNLOCKED: 'achievementsUnlocked',
} as const;