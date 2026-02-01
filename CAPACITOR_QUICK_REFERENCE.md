# FAST30 → iOS App Store - Quick Reference

## 🎯 What We Added to Make iOS Conversion Easy

### ✅ 1. Storage Abstraction Layer
**File:** `/src/app/utils/storage.ts`
- Provides unified interface for data storage
- Currently uses localStorage (web)
- Ready to swap to Capacitor Preferences (native)
- Includes all storage keys used in the app

**How to use in your code:**
```typescript
import { getStorageItem, setStorageItem, STORAGE_KEYS } from './utils/storage';

// Instead of: localStorage.getItem('userName')
const name = await getStorageItem(STORAGE_KEYS.USER_NAME, 'Shannon');

// Instead of: localStorage.setItem('userName', 'John')
await setStorageItem(STORAGE_KEYS.USER_NAME, 'John');
```

### ✅ 2. Platform Detection
**File:** `/src/app/utils/platform.ts`
- Detects iOS, Android, web, native vs PWA
- Provides safe area helpers for iPhone notches
- Viewport utilities for responsive design

**How to use:**
```typescript
import { isIOS, isMobile, getSafeAreaInsets } from './utils/platform';

if (isIOS()) {
  // iOS-specific behavior
}
```

### ✅ 3. Mobile & iOS-Safe CSS
**File:** `/src/styles/mobile.css`
- Safe area utilities for iPhone notches/home indicator
- Viewport height fixes for Safari
- Touch optimizations
- Performance enhancements

**CSS classes you can use:**
```html
<div className="safe-area">     <!-- Respects notch & home indicator -->
<div className="safe-top">      <!-- Only top (notch) -->
<div className="safe-bottom">   <!-- Only bottom (home indicator) -->
<div className="h-mobile-screen"> <!-- Full height (Safari-friendly) -->
```

### ✅ 4. Capacitor Config
**File:** `/capacitor.config.ts`
- Pre-configured for iOS & Android
- Status bar styling (light on dark)
- Splash screen settings
- Plugin configurations

**What to change:**
```typescript
appId: 'com.yourname.fast30',  // Use YOUR name/company
```

### ✅ 5. NPM Scripts
**File:** `/package.json`

New commands available:
```bash
npm run cap:init          # Initialize Capacitor
npm run cap:add:ios       # Add iOS platform
npm run cap:sync          # Build web + sync to native
npm run cap:open:ios      # Open in Xcode
npm run cap:build         # Full build pipeline
```

### ✅ 6. PWA Support
**Files:** `/index.html`, `/public/manifest.json`
- Mobile-optimized HTML with iOS meta tags
- PWA manifest for "Add to Home Screen"
- Safe area viewport support
- Loading splash screen

---

## 📋 Capacitor Conversion Checklist

### Phase 1: Preparation (Before Capacitor)
- [ ] Read `/CAPACITOR_SETUP_GUIDE.md`
- [ ] Install Xcode from Mac App Store
- [ ] Sign up for Apple Developer ($99/year)
- [ ] Review storage utility at `/src/app/utils/storage.ts`

### Phase 2: Install Capacitor (30 minutes)
```bash
# Install packages
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/preferences

# Initialize
npm run cap:init
# Enter: App name: FAST30
# Enter: Package ID: com.yourname.fast30
# Enter: Web directory: dist

# Add iOS
npm run cap:add:ios
```

### Phase 3: Convert Storage (2-3 hours)
**Option A - Replit Agent (Recommended):**
Upload project to Replit and use this prompt:
```
Convert all localStorage usage to use the storage utility at 
/src/app/utils/storage.ts. The utility is already set up - just 
need to replace localStorage.getItem/setItem calls throughout 
the codebase with getStorageItem/setStorageItem from the utility.
Make sure to handle async/await properly.
```

**Option B - Manual:**
1. Open `/src/app/utils/storage.ts`
2. Uncomment Capacitor implementation (lines 47-78)
3. Comment out web implementation (lines 20-42)
4. Search codebase for `localStorage` and update imports

### Phase 4: Build & Test (1 hour)
```bash
# Build web app
npm run build

# Sync to iOS
npm run cap:sync

# Open Xcode
npm run cap:open:ios

# In Xcode:
# - Select iPhone 15 Pro simulator
# - Click ▶️ Play button
# - Test all features
```

### Phase 5: Configure Xcode (30 minutes)
- [ ] Set up code signing (Signing & Capabilities tab)
- [ ] Add app icon (Assets.xcassets → AppIcon)
- [ ] Add splash screen (Assets.xcassets → Splash)
- [ ] Test on real iPhone

### Phase 6: App Store Submission (2-3 hours)
- [ ] Create app in App Store Connect
- [ ] Take screenshots (3-5 required)
- [ ] Write app description
- [ ] Add privacy policy URL
- [ ] Archive in Xcode (Product → Archive)
- [ ] Upload to App Store Connect
- [ ] Submit for review

---

## 🚨 Common Issues & Solutions

### "localStorage is not defined" in native app
**Problem:** Forgot to convert localStorage to Capacitor
**Solution:** Complete Phase 3 (storage conversion)

### CSS looks weird on iPhone
**Problem:** Not using safe area classes
**Solution:** Add `.safe-area` or `.safe-top`/`.safe-bottom` to fixed elements

### Build fails in Xcode
**Solution 1:** Clean build folder (Product → Clean Build Folder)
**Solution 2:** Delete `ios` folder, run `npm run cap:add:ios` again
**Solution 3:** Make sure you ran `npm run build` first

### Code signing error
**Solution:** Xcode → Settings → Accounts → Add Apple ID
Then: Signing & Capabilities → Automatically manage signing

### Data doesn't persist after closing app
**Problem:** Using localStorage instead of Capacitor Preferences
**Solution:** Make sure Phase 3 is complete and properly tested

---

## 📱 Testing Checklist

Before submitting to App Store, test EVERY screen:

### Onboarding Flow
- [ ] Welcome screens advance correctly
- [ ] Name entry saves
- [ ] Physical status saves
- [ ] Health goals can be reordered and save
- [ ] Legal agreement works, can scroll, accept

### Main App
- [ ] Bottom navigation works (all 6 tabs)
- [ ] Workout starts and completes
- [ ] Progress saves after workout
- [ ] Calendar shows completed days
- [ ] Stats update correctly
- [ ] Profile displays saved data
- [ ] Settings save preferences

### Data Persistence
- [ ] Close app completely (swipe away)
- [ ] Reopen app
- [ ] All data should still be there
- [ ] User should NOT see onboarding again

### iOS-Specific
- [ ] Notch area doesn't cut off content
- [ ] Home indicator doesn't overlap buttons
- [ ] Status bar is visible and styled correctly
- [ ] Landscape mode works (if applicable)
- [ ] Keyboard doesn't break layout

---

## 💰 Cost Breakdown

| Item | Cost | When |
|------|------|------|
| **Apple Developer Account** | $99/year | Before Xcode code signing |
| **Mac** | $0 | You have one! |
| **Xcode** | Free | Download from Mac App Store |
| **Replit (optional)** | $20/month | For AI help with code |
| **Developer help (optional)** | $200-500 | If you get stuck |

---

## ⏱️ Timeline Estimates

### DIY (You do everything)
- **Day 1:** Install Capacitor, configure (2-3 hours)
- **Day 2:** Convert storage, test in Xcode (4-5 hours)
- **Day 3:** App Store assets, submission (3-4 hours)
- **Days 4-7:** Apple review (typically 1-3 days)
- **Total:** ~10-12 hours of work + Apple review

### With Replit Agent Help
- **Day 1:** Setup + Agent converts storage (2 hours)
- **Day 2:** Test, fix issues, prepare assets (3 hours)
- **Day 3:** Submit to App Store (2 hours)
- **Days 4-7:** Apple review
- **Total:** ~7 hours of work + Apple review

### Hire Developer
- **Week 1:** Developer does everything
- **Week 2:** Review, test, approve
- **Week 3:** App Store review
- **Total:** ~2 hours of your time (oversight)

---

## 🎓 Learning Resources

- **Capacitor Docs:** https://capacitorjs.com/docs/ios
- **Apple Developer:** https://developer.apple.com/tutorials
- **Xcode Basics:** YouTube "Xcode tutorial for beginners"
- **App Store Submission:** YouTube "How to submit iOS app"

---

## ✅ You're Ready!

Your FAST30 app is now **Capacitor-ready**. Everything needed for iOS conversion is in place:
- ✅ Storage abstraction layer
- ✅ Platform detection
- ✅ iOS-safe CSS
- ✅ Capacitor config
- ✅ NPM scripts
- ✅ Documentation

**Next step:** Follow `/CAPACITOR_SETUP_GUIDE.md` and start building!

Questions? Stuck? Upload to Replit and ask Agent for help. Good luck! 🚀
