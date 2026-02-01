/**
 * Haptics Utility
 * 
 * Provides haptic feedback for iOS devices. Works on web (no-op) and native (actual haptics).
 * Enhances user experience with tactile feedback for buttons, successes, errors, etc.
 * 
 * When using Capacitor:
 * 1. Install: npm install @capacitor/haptics
 * 2. Uncomment the Capacitor implementation below
 * 3. Enable haptics in settings if you want user control
 */

// Uncomment when using Capacitor:
// import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

import { isNative } from './platform';

/**
 * Light impact - for UI interactions like button taps
 * Best for: Regular buttons, switches, toggles
 */
export const hapticsLight = async (): Promise<void> => {
  if (!isNative()) return; // No haptics on web
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.impact({ style: ImpactStyle.Light });
    
    // Web fallback (no-op for now)
    console.log('[Haptics] Light impact');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Medium impact - for more significant actions
 * Best for: Completing tasks, revealing content, swipe actions
 */
export const hapticsMedium = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.impact({ style: ImpactStyle.Medium });
    
    console.log('[Haptics] Medium impact');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Heavy impact - for major events
 * Best for: Completing workouts, unlocking achievements, errors
 */
export const hapticsHeavy = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.impact({ style: ImpactStyle.Heavy });
    
    console.log('[Haptics] Heavy impact');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Success notification - celebratory feedback
 * Best for: Workout completed, achievement unlocked, goal reached
 */
export const hapticsSuccess = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.notification({ type: NotificationType.Success });
    
    console.log('[Haptics] Success');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Warning notification - cautionary feedback
 * Best for: Form validation warnings, approaching limits
 */
export const hapticsWarning = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.notification({ type: NotificationType.Warning });
    
    console.log('[Haptics] Warning');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Error notification - problem feedback
 * Best for: Failed actions, form errors, network issues
 */
export const hapticsError = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.notification({ type: NotificationType.Error });
    
    console.log('[Haptics] Error');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Selection change - for picker/selector feedback
 * Best for: Scrolling through values, changing selections
 */
export const hapticsSelection = async (): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.selectionChanged();
    
    console.log('[Haptics] Selection');
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

/**
 * Vibrate device for a specific duration (Android-style)
 * Best for: Timers, alarms, urgent notifications
 */
export const hapticsVibrate = async (duration: number = 300): Promise<void> => {
  if (!isNative()) return;
  
  try {
    // Uncomment when using Capacitor:
    // await Haptics.vibrate({ duration });
    
    console.log(`[Haptics] Vibrate ${duration}ms`);
  } catch (error) {
    console.error('Haptics error:', error);
  }
};

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/**
 * Example: Button press
 * 
 * <button onClick={() => {
 *   hapticsLight();
 *   // ... handle click
 * }}>
 *   Click Me
 * </button>
 */

/**
 * Example: Workout completed
 * 
 * const completeWorkout = async () => {
 *   await saveWorkoutData();
 *   await hapticsSuccess(); // Celebrate!
 *   navigate('/stats');
 * };
 */

/**
 * Example: Form error
 * 
 * const handleSubmit = async () => {
 *   if (!isValid) {
 *     await hapticsError();
 *     showError('Please fill all fields');
 *     return;
 *   }
 *   // ... continue
 * };
 */

/**
 * Example: Achievement unlocked
 * 
 * const checkAchievements = async (totalPushups: number) => {
 *   if (totalPushups === 1000) {
 *     await hapticsSuccess();
 *     await hapticsHeavy(); // Double celebration!
 *     showAchievement('1000 Pushups Club!');
 *   }
 * };
 */

// ============================================================================
// HAPTICS SETTINGS (Optional - for user control)
// ============================================================================

/**
 * Check if user has enabled haptics in settings
 */
export const isHapticsEnabled = async (): Promise<boolean> => {
  try {
    // Check your app settings
    const settings = localStorage.getItem('hapticsEnabled');
    return settings !== 'false'; // Default to enabled
  } catch (error) {
    return true; // Default to enabled
  }
};

/**
 * Enable/disable haptics based on user preference
 */
export const setHapticsEnabled = async (enabled: boolean): Promise<void> => {
  try {
    localStorage.setItem('hapticsEnabled', enabled ? 'true' : 'false');
  } catch (error) {
    console.error('Error saving haptics setting:', error);
  }
};

/**
 * Conditional haptics - only if user has enabled them
 */
export const hapticsLightIfEnabled = async (): Promise<void> => {
  const enabled = await isHapticsEnabled();
  if (enabled) {
    await hapticsLight();
  }
};

export const hapticsMediumIfEnabled = async (): Promise<void> => {
  const enabled = await isHapticsEnabled();
  if (enabled) {
    await hapticsMedium();
  }
};

export const hapticsHeavyIfEnabled = async (): Promise<void> => {
  const enabled = await isHapticsEnabled();
  if (enabled) {
    await hapticsHeavy();
  }
};

export const hapticsSuccessIfEnabled = async (): Promise<void> => {
  const enabled = await isHapticsEnabled();
  if (enabled) {
    await hapticsSuccess();
  }
};

// ============================================================================
// RECOMMENDED HAPTICS PATTERN FOR FAST30
// ============================================================================

/**
 * Use this pattern throughout your app for consistency:
 * 
 * Navigation buttons: hapticsLight()
 * Start workout button: hapticsMedium()
 * Complete rep: hapticsLight()
 * Complete set: hapticsMedium()
 * Complete workout: hapticsSuccess() + hapticsHeavy()
 * Unlock achievement: hapticsSuccess() + hapticsHeavy()
 * Form validation error: hapticsError()
 * Settings toggle: hapticsLight()
 * Slider adjustment: hapticsSelection()
 */
