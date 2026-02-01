/**
 * Capacitor Configuration
 * 
 * This config will be used when you run: npx cap init
 * 
 * BEFORE RUNNING CAPACITOR:
 * 1. Update appId to your reverse domain (e.g., com.yourcompany.fast30)
 * 2. Update appName if you want a different display name
 * 3. Verify webDir matches your build output folder
 */

import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Your app's unique identifier (reverse domain notation)
  // IMPORTANT: Change this before building!
  appId: 'com.yourcompany.fast30',
  
  // Display name of your app
  appName: 'FAST30',
  
  // Directory where your built web assets live (after npm run build)
  webDir: 'dist',
  
  // Server configuration
  server: {
    // Allow navigation to external URLs (for privacy policy, etc.)
    allowNavigation: [
      'https://*',
    ],
    
    // iOS-specific: Clear text HTTP is not allowed by default
    // Only enable this for development/testing
    // cleartext: true,
  },

  // iOS-specific configuration
  ios: {
    // Content mode for the webview
    contentInset: 'automatic',
    
    // Scroll behavior
    scrollEnabled: true,
    
    // Keyboard behavior
    keyboardResize: 'native',
    
    // Status bar style (light content for dark theme)
    statusBarStyle: 'light',
    
    // Allow inline media playback
    allowsInlineMediaPlayback: true,
    
    // Scheme for custom URL handling
    scheme: 'FAST30',
  },

  // Android-specific configuration
  android: {
    // Allow mixed content (HTTP and HTTPS)
    allowMixedContent: false,
    
    // Capture back button
    captureInput: true,
    
    // Background color (matches your app's dark theme)
    backgroundColor: '#0A0A0A',
  },

  // Plugins configuration
  plugins: {
    // Status Bar
    StatusBar: {
      style: 'light', // Light text for dark theme
      backgroundColor: '#0A0A0A', // Match app background
      overlaysWebView: false,
    },
    
    // Splash Screen
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#0A0A0A',
      showSpinner: false,
      androidSpinnerStyle: 'large',
      iosSpinnerStyle: 'small',
      spinnerColor: '#FAFF04', // Yellow accent
      splashFullScreen: false,
      splashImmersive: false,
    },
    
    // Keyboard
    Keyboard: {
      resize: 'native',
      style: 'dark',
      resizeOnFullScreen: true,
    },

    // Local Notifications (for workout reminders)
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#FAFF04',
      sound: 'notification.wav',
    },

    // Haptics (for button feedback)
    Haptics: {
      // No config needed, but listing here for documentation
    },
  },
};

export default config;
