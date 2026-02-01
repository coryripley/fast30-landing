# 100 Pushups in 30 Days - Fitness App

A pixel-perfect replication of the fitness app design for tracking 100 pushups in 30 days. Built with React, TypeScript, and Tailwind CSS.

## Features

### Implemented Screens
- ✅ Splash/Onboarding Screen
- ✅ Sign In
- ✅ Sign Up  
- ✅ Forgot Password
- ✅ Home/Dashboard (with workout tracking)
- ✅ Stats (with charts and analytics)
- ✅ Profile (with achievements)
- ✅ Settings
- ✅ FAQ

### Key Features
- **Dark Theme**: Black background (#0A0A0A) with yellow accents (#FAFF04)
- **Typography**: Outfit font for headlines (Monument Extended alternative), Inter for body (Circular alternative)
- **Fully Responsive**: Mobile-first design optimized for phone screens
- **Navigation**: Bottom navigation bar with active states
- **Charts**: Recharts integration for workout visualization
- **Modular Architecture**: Easy to swap exercise types

## Swapping Exercise Types

The app is built with a modular configuration system to easily create variants for different exercises (sit-ups, burpees, etc.):

### Option 1: Using the Config File

Edit `/src/config/app-config.ts`:

```typescript
export const APP_CONFIG = {
  exercise: 'situps',  // Change this to 'situps', 'burpees', etc.
  totalDays: 30,
  totalReps: 100,
  name: '100 Sit-ups in 30 Days',  // Update the app name
  theme: {
    // Colors remain the same
  },
};
```

### Option 2: Using the Helper Function

```typescript
import { setExercise } from './config/app-config';

const config = setExercise('burpees');
// config.name will be "100 Burpees in 30 Days"
```

## Design System

### Colors
- **Primary**: #FAFF04 (Bright Yellow)
- **Background**: #0A0A0A (Near Black)
- **Card Background**: #1A1A1A (Dark Gray)
- **Card Secondary**: #141414 (Darker Gray)
- **Text Primary**: #FFFFFF (White)
- **Text Secondary**: #A0A0A0 (Gray)
- **Border**: #2A2A2A (Dark Border)

### Typography
- **Headlines**: Outfit (Black/800-900 weight)
- **Body**: Inter (Regular/400-500 weight)
- **Button/Labels**: Inter (Medium/500-600 weight)

## Component Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Button.tsx         # Primary, Secondary, Outline variants
│   │   ├── Input.tsx          # Form inputs with icons
│   │   ├── Card.tsx           # Container component
│   │   └── Layout.tsx         # Main layout with navigation
│   └── screens/
│       ├── SplashScreen.tsx
│       ├── SignInScreen.tsx
│       ├── SignUpScreen.tsx
│       ├── ForgotPasswordScreen.tsx
│       ├── HomeScreen.tsx     # Main dashboard
│       ├── StatsScreen.tsx    # Analytics & charts
│       ├── ProfileScreen.tsx  # User profile & achievements
│       ├── SettingsScreen.tsx
│       └── FAQScreen.tsx
├── config/
│   └── app-config.ts          # Exercise configuration
└── styles/
    ├── fonts.css              # Font imports
    ├── theme.css              # Color variables
    └── index.css              # Global styles
```

## Navigation Flow

```
Splash Screen
    ↓
Sign In / Sign Up
    ↓
Home (Dashboard)
    ├── Stats (Tab)
    ├── Profile (Tab)
    └── Settings (Tab)
        └── FAQ
```

## State Management

Currently using localStorage for:
- Authentication state
- User name
- Progress tracking

For a production app, integrate with a backend like:
- Supabase
- Firebase
- Custom REST API

## Customization Guide

### Adding New Screens

1. Create screen component in `/src/app/screens/`
2. Add route in `/src/app/App.tsx`
3. Link from navigation or other screens

### Modifying Theme

Edit `/src/styles/theme.css` to change:
- Colors (CSS variables)
- Border radius
- Spacing

### Adding New Exercise Types

1. Add to config types:
```typescript
type ExerciseType = 'pushups' | 'situps' | 'burpees' | 'squats';
```

2. Add configuration:
```typescript
const configs = {
  squats: {
    exercise: 'squats',
    name: '100 Squats in 30 Days',
  },
};
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Future Enhancements

- [ ] Add more screens (Workout tracking, History, Achievements detail)
- [ ] Implement actual workout timer
- [ ] Add push notifications
- [ ] Integrate backend for data persistence
- [ ] Add social sharing features
- [ ] Implement workout video guides
- [ ] Add premium features
- [ ] Multi-language support

## Design Fidelity

This implementation follows the provided design specifications exactly:
- ✅ Color scheme matches pixel-perfect
- ✅ Typography hierarchy preserved
- ✅ Layout spacing and sizing accurate
- ✅ Interactive states implemented
- ✅ Navigation structure complete
- ✅ All form inputs functional

## Tech Stack

- **React 18.3** - UI framework
- **TypeScript** - Type safety
- **React Router v7** - Navigation
- **Tailwind CSS v4** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Vite** - Build tool

---

Built with ❤️ for fitness enthusiasts
