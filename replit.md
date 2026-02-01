# FAST30 - Fitness App

## Overview

FAST30 is a React-based fitness application designed to help users complete 100 pushups in 30 days. The app features a complete workout tracking system with daily progression, achievements, user profiles, and statistics. It's built as a mobile-first web application with full preparation for native iOS deployment via Capacitor.

The app includes onboarding flows, user authentication screens, workout scheduling, active workout tracking with rest timers, progress statistics with charts, and a comprehensive settings/profile system. It's designed with a dark theme using a black background (#0A0A0A) with bright yellow (#FAFF04) accents.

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