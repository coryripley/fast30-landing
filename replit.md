# FAST30 - Fitness App

## Overview

FAST30 is a React-based fitness application designed to help users complete 100 pushups in 30 days. The app features a complete workout tracking system with daily progression, achievements, user profiles, and statistics. It's built as a mobile-first web application with full preparation for native iOS deployment via Capacitor.

This is the first app in a planned portfolio of 16 FAST30 apps:
- **12 Single-Exercise Apps** ($4.99 each): Push-Ups, Sit-Ups, Pull-Ups, Squats, Burpees, Planks, Wall Sit, Toe Touches, Jumping Rope, Flexibility, Steps, Meditation
- **4 Multi-Exercise Bundles** ($19.99 each): Full Body Fix, The Body 500, The Daily 50, 7min Workout

All apps share the same core engine. Only `app-config.ts`, workout data, and assets change per app.

## Business Model

- App purchase: $4.99 (single-exercise) / $19.99 (multi-exercise bundles)
- In-App Purchase: $2.99 "Keep Progress Access" (non-consumable, one-time, unlocks permanent journal storage)
- No subscriptions, no aggressive ads
- iOS-first, Android later

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Framework
- **React 18** with TypeScript for type-safe component development
- **React Router DOM** for client-side routing and navigation
- **Vite** as the build tool and development server

### Styling Approach
- **Tailwind CSS** via `@tailwindcss/vite` plugin for utility-first styling
- Custom CSS variables in `theme.css` for consistent theming
- Mobile-first responsive design with iOS safe area support in `mobile.css`
- Custom fonts: Monument Extended for headlines, Inter for body text

### Component Library
- **Radix UI** primitives for accessible, unstyled components (dialogs, accordions, dropdowns, etc.)
- **Material UI** (@mui/material) available for additional components
- **shadcn/ui** component patterns (Button, Card, Input as custom components)
- **Recharts** for data visualization and workout statistics charts

### State Management
- React useState/useEffect for local component state
- localStorage for persistent data storage (user preferences, workout progress, achievements)
- Custom storage abstraction layer (`/src/app/utils/storage.ts`) prepared for native app migration

### Data Architecture
- Workout programs defined in `/src/app/data/workoutPrograms.ts` with three difficulty levels (entry, intermediate, expert)
- App configuration centralized in `/src/config/app-config.ts` for easy exercise type swapping
- Workout progress utilities in `/src/app/utils/workoutProgress.ts` for tracking completion

### Multi-App Storage Architecture
Storage keys are namespaced to support the 16-app ecosystem:
- **GLOBAL_KEYS** (prefix: `fast30_global_`): User profile, settings shared across all FAST30 apps
- **EXERCISE_KEYS** (prefix: `fast30_{exercise}_`): Workout progress, achievements, IAP status per exercise type

Key files to modify per app:
1. `src/config/app-config.ts` - App identity, exercise type, pricing
2. `src/app/data/workoutPrograms.ts` - Exercise-specific workout data
3. `ios/` - Native app assets and App Store configuration

### Routing Structure
- Layout component wraps authenticated screens with bottom navigation
- Separate routes for onboarding flow, auth screens, and main app features
- ScrollToTop component ensures proper scroll position on navigation

### Mobile/Native Preparation
- Capacitor configuration ready for iOS and Android builds
- Platform detection utilities in `/src/app/utils/platform.ts`
- PWA manifest and service worker for offline support
- iOS-specific meta tags and safe area CSS classes

## External Dependencies

### UI Component Libraries
- Radix UI (full suite: accordion, dialog, dropdown, tabs, etc.)
- Material UI with Emotion styling
- Lucide React for icons
- Embla Carousel for carousel components

### Data & Utilities
- date-fns for date manipulation
- class-variance-authority and clsx for conditional class handling
- react-dnd with HTML5 backend for drag-and-drop (used in health goals reordering)

### Native/Mobile
- Capacitor Core, CLI, and iOS packages for native app conversion
- Service worker for PWA offline functionality
- PWA manifest for installability

### Build Tools
- Vite with React plugin
- TypeScript for type checking
- Path aliases configured (`@/` maps to `./src`)

### Development Server
- Configured on port 5000
- Allows Replit dev hosts for deployment preview