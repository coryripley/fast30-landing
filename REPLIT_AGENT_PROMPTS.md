# Replit Agent Prompts for iOS Conversion

This file contains pre-written prompts you can copy/paste into Replit Agent to help with your iOS conversion.

---

## 🎯 Main Conversion Prompt (Use This First)

```
I have a React web app built with Figma Make that I'm converting to iOS using Capacitor.

The storage utility is already set up at /src/app/utils/storage.ts with both 
web (localStorage) and native (Capacitor Preferences) implementations.

I need you to:

1. Find every file in the codebase that uses localStorage.getItem() or localStorage.setItem()

2. Convert each one to use the storage utility instead:
   - Import: import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage'
   - Replace localStorage.getItem('key') with: await getStorageItem(STORAGE_KEYS.KEY, defaultValue)
   - Replace localStorage.setItem('key', value) with: await setStorageItem(STORAGE_KEYS.KEY, value)

3. Make sure ALL functions that use storage are properly async/await:
   - Add 'async' keyword to function declarations
   - Add 'await' before all storage calls
   - Wrap in try/catch for error handling

4. Update useEffect hooks to use async functions inside them (you can't make useEffect itself async)

5. Common localStorage keys to look for and their STORAGE_KEYS equivalents:
   - 'userName' → STORAGE_KEYS.USER_NAME
   - 'userAge' → STORAGE_KEYS.USER_AGE
   - 'userWeight' → STORAGE_KEYS.USER_WEIGHT
   - 'userHeight' → STORAGE_KEYS.USER_HEIGHT
   - 'userGender' → STORAGE_KEYS.USER_GENDER
   - 'healthGoals' → STORAGE_KEYS.HEALTH_GOALS
   - 'workoutProgress' → STORAGE_KEYS.WORKOUT_PROGRESS
   - 'completedDays' → STORAGE_KEYS.COMPLETED_DAYS
   - 'currentDay' → STORAGE_KEYS.CURRENT_DAY
   - 'onboardingComplete' → STORAGE_KEYS.ONBOARDING_COMPLETE
   - Check /src/app/utils/storage.ts for the complete list

6. After converting, verify:
   - No direct localStorage calls remain in the codebase (except in storage.ts)
   - All storage operations have proper async/await
   - All functions have error handling
   - Default values are provided for all getStorageItem calls

Please start by listing all files that use localStorage, then convert them one by one.
Show me each file you modify so I can verify the changes.
```

---

## 🔍 Analysis Prompt (Use First to See What Needs Changing)

```
Please scan my entire codebase and find all files that use localStorage.

For each file, show me:
1. The file path
2. How many times localStorage is used
3. What keys are being accessed
4. Whether the functions are already async or need to be converted

Give me a summary like:
- File: /src/app/screens/ProfileScreen.tsx
  - localStorage calls: 5
  - Keys: userName, userAge, userWeight
  - Functions: loadUserData() - needs async, saveProfile() - already async

This will help me understand the scope of work before we start converting.
```

---

## 🐛 Debug Prompt (If Things Break)

```
After converting localStorage to the storage utility, my app is having issues.

Symptoms:
[DESCRIBE WHAT'S BROKEN - e.g., "user data not loading", "app crashes on startup"]

Please:
1. Check that ALL localStorage calls have been replaced with storage utility
2. Verify that async/await is used correctly everywhere
3. Look for any missing 'await' keywords
4. Check that useEffect hooks handle async functions properly
5. Make sure all storage operations have error handling

Common issues to check:
- Forgetting 'await' before getStorageItem/setStorageItem
- Not making the parent function 'async'
- useEffect directly async (should use async function inside)
- Missing try/catch blocks
- Not providing default values to getStorageItem

Please identify and fix any issues you find.
```

---

## 📱 iOS Styling Issues Prompt

```
My app looks wrong on iOS - content is cut off by the notch or home indicator.

Please:
1. Check all fixed position elements (headers, navigation bars, bottom tabs)
2. Add appropriate safe area classes from /src/styles/mobile.css:
   - Use 'safe-top' for fixed headers
   - Use 'safe-bottom' for bottom navigation
   - Use 'safe-area' for full-page containers

3. Look for these patterns that need fixing:
   - Fixed headers without notch padding
   - Bottom navigation without home indicator padding
   - Full-height containers that should use 'h-mobile-screen'

4. Update any custom padding/height that conflicts with safe areas

Show me each component you modify and explain why.
```

---

## 🚀 Performance Optimization Prompt

```
My app works but feels slow on mobile. Please optimize for native app performance:

1. Add loading states for all async storage operations
2. Batch multiple storage operations using Promise.all where possible
3. Add the 'accelerated' class to animated elements
4. Check for unnecessary re-renders
5. Optimize images for mobile (recommend Unsplash sizes)
6. Add error boundaries for better crash handling

Focus on these screens (they're used most):
- WorkoutScreen
- ActiveWorkoutScreen
- ProfileScreen
- StatsScreen

Show me specific optimizations and their impact.
```

---

## 🧪 Testing Checklist Prompt

```
I've completed the iOS conversion. Please create a comprehensive testing checklist for me.

Review all screens and features, then generate a checklist that includes:

1. Onboarding flow testing
2. Main app functionality
3. Data persistence testing (close/reopen app)
4. Edge cases (empty states, error states)
5. iOS-specific items (safe areas, landscape mode)

Format as a markdown checklist I can copy and use for testing.
```

---

## 🔧 Capacitor Plugin Setup Prompt

```
I want to add native iOS features to my app. Please help me set up:

[CHOOSE WHAT YOU WANT:]
- Push notifications for workout reminders
- Haptic feedback for button presses
- Status bar styling
- Splash screen configuration
- App icon setup

For each feature:
1. Tell me what Capacitor plugins to install
2. Show me the configuration needed
3. Provide example code for implementation
4. Explain any iOS-specific setup in Xcode

Make it copy-paste ready.
```

---

## 📦 Build Preparation Prompt

```
I'm ready to build my app in Xcode. Please help me prepare:

1. Verify capacitor.config.ts is properly configured
2. Check that all imports are correct (no broken imports)
3. Ensure package.json has all necessary dependencies
4. Verify build scripts in package.json
5. Check for any web-only code that won't work on native
6. Confirm all assets are in the correct locations

Give me a pre-flight checklist before I run 'npm run cap:sync'
```

---

## 🎨 App Icon & Splash Screen Prompt

```
Help me prepare app icons and splash screens for iOS submission.

Current brand:
- Background: #0A0A0A (black)
- Accent: #FAFF04 (yellow)
- Name: FAST30™
- Font: Monument Extended

Please:
1. Suggest icon design approach (describe what to create)
2. List required sizes for iOS icons
3. Explain splash screen requirements
4. Give me instructions for adding them in Xcode
5. Suggest tools for generating icon sets

I'll create the actual graphics, just need specifications.
```

---

## 📝 App Store Listing Prompt

```
Help me write compelling App Store listing content.

App details:
- Name: FAST30
- Category: Health & Fitness
- Target: People who want to do 100 pushups in 30 days
- Features: Daily workouts, progress tracking, achievements, motivational tips

Please create:
1. App Store title (max 30 characters)
2. Subtitle (max 30 characters)
3. Description (engaging, SEO-friendly, under 4000 characters)
4. Keywords (100 character limit, comma-separated)
5. What's New text for version 1.0

Make it conversion-focused and highlight benefits.
```

---

## 🐞 Xcode Build Error Prompt

```
I'm getting build errors in Xcode. Here's the error message:

[PASTE ERROR MESSAGE HERE]

Please:
1. Explain what this error means in simple terms
2. Provide step-by-step fix instructions
3. Suggest preventive measures
4. Show me what to check if the fix doesn't work

Make it beginner-friendly - I'm not an Xcode expert.
```

---

## 🔄 Update Existing Native Features Prompt

```
My app is already on the App Store but I want to update [FEATURE].

Current version: Uses localStorage and web-only code
Target: Need to [DESCRIBE WHAT YOU WANT TO CHANGE]

Please:
1. Identify what code needs to change
2. Show me the updates needed
3. Explain how to test the changes
4. List any new Capacitor plugins required
5. Advise on version numbering for the update

Keep backward compatibility - don't break existing user data.
```

---

## 💡 Tips for Using These Prompts

### Get Better Results:
1. **Be specific** - Paste actual error messages, file names, symptoms
2. **One task at a time** - Don't combine multiple prompts
3. **Review changes** - Always check what Agent modified
4. **Test incrementally** - Test after each major change
5. **Ask follow-ups** - If something's unclear, ask Agent to clarify

### Workflow:
1. Start with **Analysis Prompt** to understand scope
2. Use **Main Conversion Prompt** to do the work
3. Run **Testing Checklist Prompt** to verify
4. Fix issues with **Debug Prompt** if needed
5. Optimize with **Performance Prompt**
6. Prepare assets with **App Icon Prompt**
7. Build with **Build Preparation Prompt**

### Common Agent Issues:
- **Agent makes too many changes at once** → Ask it to do one file at a time
- **Changes break something** → Use "undo" and ask Agent to be more conservative
- **Agent misunderstands** → Provide more context and examples
- **Code doesn't work** → Paste the error and use Debug Prompt

---

## 🎯 Copy-Paste Template for Quick Start

```
Hi! I'm converting my Figma Make React app to iOS using Capacitor.

Current state:
- ✅ Storage utility created at /src/app/utils/storage.ts
- ✅ Capacitor config at /capacitor.config.ts
- ✅ iOS-safe CSS at /src/styles/mobile.css
- ⏳ Need to convert localStorage to storage utility

Goal: Make ALL localStorage usage work on native iOS.

Please start by scanning my codebase and listing every file that uses 
localStorage. Then we'll convert them one by one to use the storage utility.

Ready? Let's start with the analysis!
```

---

Save these prompts and use them in sequence. Replit Agent works best with clear, specific instructions!
