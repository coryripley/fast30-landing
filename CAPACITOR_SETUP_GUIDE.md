# FAST30 - Capacitor iOS Setup Guide

This guide walks you through converting your FAST30 web app into a native iOS app using Capacitor.

---

## Prerequisites

**Before you start, make sure you have:**
- ✅ Mac computer (required for iOS development)
- ✅ Xcode installed (free from Mac App Store)
- ✅ Apple Developer Account ($99/year - sign up at developer.apple.com)
- ✅ Node.js installed (check with: `node --version`)
- ✅ This project code from Figma Make

---

## Step 1: Install Capacitor (5 minutes)

Open Terminal on your Mac and navigate to your project:

```bash
cd /path/to/your/fast30-project

# Install Capacitor packages
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/preferences

# Initialize Capacitor
npm run cap:init

# When prompted:
# App name: FAST30
# Package ID: com.yourname.fast30 (replace "yourname" with your name/company)
# Web directory: dist
```

---

## Step 2: Configure App ID

**Edit `capacitor.config.ts`:**

Change this line:
```typescript
appId: 'com.yourcompany.fast30',
```

To your actual reverse domain:
```typescript
appId: 'com.johnsmith.fast30',  // Use your name
```

---

## Step 3: Update Storage to Use Capacitor (IMPORTANT)

**Option A: Use Replit Agent (Recommended)**

1. Upload your project to Replit.com
2. Click "Agent" button
3. Use this prompt:

```
I need to convert all localStorage usage to Capacitor Preferences API.

The storage utility is already set up at /src/app/utils/storage.ts

Please:
1. Find every file that uses localStorage.getItem() or localStorage.setItem()
2. Replace with imports from /src/app/utils/storage.ts
3. Update the code to use: getStorageItem() and setStorageItem()
4. Make sure all functions are properly async/await

Common files that need updating:
- All screen components in /src/app/screens/
- Any components that save user data
- Look for patterns like: localStorage.getItem('userName')

Example conversion:
// OLD:
const name = localStorage.getItem('userName');
localStorage.setItem('userName', 'John');

// NEW:
import { getStorageItem, setStorageItem, STORAGE_KEYS } from '../utils/storage';
const name = await getStorageItem(STORAGE_KEYS.USER_NAME, 'Shannon');
await setStorageItem(STORAGE_KEYS.USER_NAME, 'John');
```

**Option B: Manual (if you're comfortable with code)**

1. Open `/src/app/utils/storage.ts`
2. Uncomment the Capacitor implementation section
3. Comment out the localStorage implementation section
4. Search your codebase for `localStorage` and replace with storage utility imports

---

## Step 4: Add iOS Platform (2 minutes)

```bash
# Build your web app
npm run build

# Add iOS platform
npm run cap:add:ios

# Sync files to iOS
npm run cap:sync
```

---

## Step 5: Open in Xcode (1 minute)

```bash
npm run cap:open:ios
```

Xcode will launch with your iOS project!

---

## Step 6: Configure Xcode (10 minutes)

### A. Set App Name
- In Xcode left sidebar, click the blue project icon at the top
- Under "Display Name", change to "FAST30"

### B. Configure Code Signing
- Click on your project name in left sidebar
- Select the "Signing & Capabilities" tab
- Check "Automatically manage signing"
- Select your Apple Developer Team from dropdown
  - If you don't see your team, go to Xcode → Settings → Accounts → Add your Apple ID

### C. Set Deployment Target
- In "General" tab, set "Minimum Deployments" to iOS 15.0 or higher

---

## Step 7: Build & Test on iPhone (15 minutes)

### Test in Simulator First:
1. In Xcode top bar, select a simulator (e.g., "iPhone 15 Pro")
2. Click the ▶️ Play button
3. Wait for build (first build takes 5-10 minutes)
4. Simulator opens with your app!

### Test on Your Real iPhone:
1. Connect iPhone to Mac via USB
2. On iPhone: Settings → Privacy & Security → Developer Mode → Turn On
3. In Xcode, select your iPhone from device dropdown
4. Click ▶️ Play button
5. On iPhone: Settings → General → VPN & Device Management → Trust developer certificate
6. Open the FAST30 app on your phone!

**Test everything:**
- ✅ Navigation between screens
- ✅ Workout completion saves
- ✅ User profile persists
- ✅ Health goals save correctly
- ✅ Close and reopen app - data should persist

---

## Step 8: Add App Icons & Splash Screen (30 minutes)

### App Icon:
1. Create a 1024x1024 PNG icon
2. In Xcode, go to: `App → App → Assets.xcassets → AppIcon`
3. Drag your icon into the boxes (Xcode auto-generates all sizes)

### Splash Screen:
1. In Xcode, go to: `App → App → Assets.xcassets → Splash`
2. Add your splash screen image (2732x2732 PNG)
3. Background color: #0A0A0A (matches your app)

---

## Step 9: Prepare for App Store (2 hours)

### A. Screenshots (required by Apple)
1. Run app in simulator for different iPhone sizes:
   - iPhone 15 Pro Max (6.7")
   - iPhone 15 Pro (6.1")
2. Take screenshots: Cmd + S in simulator
3. You need at least 3-4 screenshots showing key features

### B. App Store Connect Setup
1. Go to: https://appstoreconnect.apple.com
2. Click "My Apps" → "+" → "New App"
3. Fill out:
   - **Name**: FAST30
   - **Primary Language**: English
   - **Bundle ID**: (select the one from Xcode)
   - **SKU**: fast30-001 (any unique identifier)

### C. App Information
Fill out required fields:
- **Privacy Policy URL**: (your website URL with privacy policy)
- **Category**: Health & Fitness
- **Age Rating**: 4+
- **Description**: Write compelling app description
- **Keywords**: pushups, fitness, workout, 30 day challenge
- **Support URL**: Your website or email

---

## Step 10: Build for App Store & Submit (1 hour)

### A. Archive Your App
1. In Xcode, select "Any iOS Device (arm64)" from device dropdown
2. Product → Archive
3. Wait 5-10 minutes for build
4. Archive window opens automatically

### B. Upload to App Store
1. Click "Distribute App"
2. Select "App Store Connect"
3. Click "Upload"
4. Follow prompts (Xcode uploads your app)
5. Wait for upload to complete (10-15 minutes)

### C. Submit for Review
1. Go back to App Store Connect
2. Your build appears under "Build" section (may take 10-15 min)
3. Select the build
4. Fill out "Version Information"
5. Upload screenshots
6. Click "Save"
7. Click "Submit for Review"

**Apple Review Time:** 1-3 days typically

---

## Troubleshooting Common Issues

### "Build Failed" in Xcode
- Clean build folder: Product → Clean Build Folder
- Restart Xcode
- Make sure you ran `npm run build` before `cap sync`

### "Code Signing Error"
- Make sure you added your Apple ID in Xcode → Settings → Accounts
- Select "Automatically manage signing" in Signing & Capabilities tab
- Your Apple Developer account must be active ($99/year)

### "localStorage not working"
- You need to complete Step 3 (convert to Capacitor Preferences)
- Check that you uncommented Capacitor code in `/src/app/utils/storage.ts`

### App crashes on iPhone
- Check Xcode console for error messages
- Common issue: async storage not properly awaited
- Test each screen individually to isolate the problem

### App rejected by Apple
- Common reasons for fitness apps:
  - Missing health disclaimer (you have this in legal page)
  - Privacy policy not accessible (make sure URL works)
  - Needs HealthKit integration (Apple may require this)
- Fix issues and resubmit

---

## Getting Help

### If you get stuck:
1. **Replit Agent**: Upload code, describe the error, ask for help
2. **Stack Overflow**: Search for your specific error message
3. **Capacitor Docs**: https://capacitorjs.com/docs
4. **Hire help on Upwork**: "Need help debugging Capacitor iOS build" (~$100-200)

---

## Next Steps After Approval

Once your app is approved:
- 🎉 It appears in App Store within 24 hours
- Share the link with users
- Monitor reviews and ratings
- Plan updates (new exercises, features, etc.)
- Consider Android version (same process with Android Studio)

---

## Cost Summary

| Item | Cost | Frequency |
|------|------|-----------|
| Apple Developer Account | $99 | Annual |
| Mac (if you don't have one) | $0 | You have this! |
| Xcode | Free | - |
| App Store Listing | Free | - |
| Optional: Developer help | $200-500 | One-time |

---

## Estimated Timeline

- **DIY Path**: 2-3 days of focused work + 1-3 days Apple review
- **With Replit Agent**: 1-2 days + Apple review
- **Hire Developer**: 1 week + Apple review

---

Good luck! 🚀 Your FAST30 app is ready to become a real iOS app.
