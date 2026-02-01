/**
 * Platform Detection Utility
 * 
 * Detects the current platform (web, iOS, Android) and provides
 * platform-specific helpers for styling and behavior.
 */

// Uncomment when using Capacitor:
// import { Capacitor } from '@capacitor/core';

/**
 * Check if running on iOS
 */
export const isIOS = (): boolean => {
  // Capacitor detection (uncomment when using Capacitor)
  // return Capacitor.getPlatform() === 'ios';
  
  // Web fallback detection
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
};

/**
 * Check if running on Android
 */
export const isAndroid = (): boolean => {
  // Capacitor detection (uncomment when using Capacitor)
  // return Capacitor.getPlatform() === 'android';
  
  // Web fallback detection
  return /Android/.test(navigator.userAgent);
};

/**
 * Check if running on mobile (iOS or Android)
 */
export const isMobile = (): boolean => {
  return isIOS() || isAndroid();
};

/**
 * Check if running as native app (via Capacitor)
 */
export const isNative = (): boolean => {
  // Uncomment when using Capacitor:
  // return Capacitor.isNativePlatform();
  
  return false; // Web environment
};

/**
 * Check if running in web browser
 */
export const isWeb = (): boolean => {
  return !isNative();
};

/**
 * Get safe area insets for iOS notch/home indicator
 * Returns CSS env() variables that work on iOS
 */
export const getSafeAreaInsets = () => {
  return {
    top: 'env(safe-area-inset-top, 0px)',
    right: 'env(safe-area-inset-right, 0px)',
    bottom: 'env(safe-area-inset-bottom, 0px)',
    left: 'env(safe-area-inset-left, 0px)',
  };
};

/**
 * Check if device has a notch (iPhone X and newer)
 */
export const hasNotch = (): boolean => {
  if (!isIOS()) return false;
  
  // CSS environment variable support indicates notch
  const div = document.createElement('div');
  div.style.paddingTop = 'env(safe-area-inset-top)';
  document.body.appendChild(div);
  const hasEnvSupport = div.style.paddingTop !== '';
  document.body.removeChild(div);
  
  return hasEnvSupport;
};

/**
 * Get status bar height for the current device
 */
export const getStatusBarHeight = (): number => {
  if (isIOS() && hasNotch()) {
    return 44; // iPhone X and newer
  } else if (isIOS()) {
    return 20; // Older iPhones
  } else if (isAndroid()) {
    return 24; // Standard Android
  }
  return 0; // Web
};

/**
 * Check if standalone mode (installed as PWA or native app)
 */
export const isStandalone = (): boolean => {
  // Native app via Capacitor
  if (isNative()) return true;
  
  // PWA installed on iOS
  if ((window.navigator as any).standalone) return true;
  
  // PWA installed on Android/Desktop
  if (window.matchMedia('(display-mode: standalone)').matches) return true;
  
  return false;
};

/**
 * Get device pixel ratio for high-DPI screens
 */
export const getPixelRatio = (): number => {
  return window.devicePixelRatio || 1;
};

/**
 * Check if device is in landscape orientation
 */
export const isLandscape = (): boolean => {
  return window.innerWidth > window.innerHeight;
};

/**
 * Check if device is in portrait orientation
 */
export const isPortrait = (): boolean => {
  return !isLandscape();
};

/**
 * Get viewport dimensions
 */
export const getViewport = () => {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    isSmall: window.innerWidth < 375, // Small phones
    isMedium: window.innerWidth >= 375 && window.innerWidth < 414, // Standard phones
    isLarge: window.innerWidth >= 414, // Large phones and tablets
  };
};
