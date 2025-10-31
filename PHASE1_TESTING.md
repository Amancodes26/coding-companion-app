# Phase 1 - Testing Guide

## ✅ Phase 1 Implementation Complete!

### What Was Installed & Configured:

#### Dependencies Installed:
- ✅ `firebase` - Firebase SDK for authentication and Firestore
- ✅ `expo-notifications` - Push notifications
- ✅ `expo-device` - Device information
- ✅ `zustand` - State management
- ✅ `date-fns` - Date utility functions
- ✅ `nativewind` - Tailwind CSS for React Native
- ✅ `tailwindcss` - CSS framework
- ✅ `@react-navigation/drawer` - Drawer navigation

#### Files Created:
1. **Configuration Files:**
   - `tailwind.config.js` - Tailwind CSS configuration
   - `metro.config.js` - Metro bundler with NativeWind
   - `global.css` - Global Tailwind styles
   - `nativewind-env.d.ts` - NativeWind TypeScript types

2. **Firebase Setup:**
   - `config/firebase.ts` - Firebase initialization
   - `lib/firebase-helpers.ts` - Firestore CRUD operations
   - `types/firebase.ts` - TypeScript data models

3. **Notifications:**
   - `lib/notifications.ts` - Notification utilities

4. **Documentation:**
   - `FIREBASE_SETUP.md` - Complete Firebase setup guide
   - `.env.example` - Environment variables template

5. **Configuration Updates:**
   - `app.json` - Added notification permissions and config
   - `.gitignore` - Added .env to ignored files

---

## 🧪 Testing Phase 1

### Test 1: Verify Dependencies Installation

Run this command to check all packages are installed:

```bash
npm list firebase expo-notifications zustand date-fns nativewind tailwindcss
```

**Expected Result:** All packages should be listed without errors.

---

### Test 2: Start the Development Server

```bash
npm start
```

**Expected Result:** 
- Metro bundler should start without errors
- You should see a QR code in the terminal
- No compilation errors

**Common Issues:**
- If you see cache errors, run: `npm start -- --clear`
- If port 8081 is in use, kill the process or use a different port

---

### Test 3: Test on Expo Go (Recommended)

1. **Install Expo Go on your device:**
   - iOS: [App Store](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. **Scan the QR code:**
   - iOS: Use Camera app
   - Android: Use Expo Go app's scanner

**Expected Result:**
- App should load successfully
- You should see the default Expo Router welcome screen
- No runtime errors

---

### Test 4: Verify Firebase Configuration (After Setup)

After setting up Firebase (see `FIREBASE_SETUP.md`), create a test file:

```typescript
// test-firebase.ts
import { db } from './config/firebase';
import { collection, addDoc } from 'firebase/firestore';

export async function testFirebaseConnection() {
  try {
    const testRef = await addDoc(collection(db, 'test'), {
      message: 'Hello from DevCompanion!',
      timestamp: new Date(),
    });
    console.log('✅ Firebase connected! Document ID:', testRef.id);
    return true;
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
    return false;
  }
}
```

**How to Test:**
1. Import and call this function in your root layout
2. Check console for success/error messages
3. Verify document appears in Firestore Console

**Expected Result:**
- Console shows: "✅ Firebase connected!"
- Document appears in Firebase Console > Firestore

---

### Test 5: Verify NativeWind/Tailwind Setup

Create a test component with Tailwind classes:

```typescript
// Test in any screen file
import { View, Text } from 'react-native';

export default function TestScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-500">
      <Text className="text-white text-2xl font-bold">
        Tailwind is working! 🎉
      </Text>
    </View>
  );
}
```

**Expected Result:**
- Background should be blue
- Text should be white, large, and bold
- Centered on screen

**If Tailwind doesn't work:**
1. Clear cache: `npm start -- --clear`
2. Check `metro.config.js` configuration
3. Ensure `global.css` is imported in root layout

---

### Test 6: Verify TypeScript Configuration

Run TypeScript compiler to check for errors:

```bash
npx tsc --noEmit
```

**Expected Result:**
- No TypeScript errors
- All type definitions should be recognized

---

### Test 7: Test Notification Permissions (On Device Only)

Add this to your root layout or a test screen:

```typescript
import { useEffect } from 'react';
import { initializeNotifications } from './lib/notifications';

useEffect(() => {
  initializeNotifications().then((success) => {
    console.log('Notifications initialized:', success);
  });
}, []);
```

**Expected Result:**
- Permission dialog appears on device
- Console logs: "Notifications initialized: true"
- Expo push token is generated

⚠️ **Note:** Notifications don't work in Expo Go on iOS for push notifications. Use development build for full testing.

---

## 📱 Testing Checklist

Before moving to Phase 2, verify:

- [ ] All dependencies installed successfully
- [ ] Development server starts without errors
- [ ] App runs on physical device via Expo Go
- [ ] Firebase project created and configured
- [ ] Firebase connection test passes
- [ ] Tailwind CSS classes work correctly
- [ ] TypeScript has no errors
- [ ] Notification permissions can be requested
- [ ] All files are in correct locations
- [ ] `.env` file created (from `.env.example`)

---

## 🚨 Common Issues & Solutions

### Issue 1: Metro Bundler Cache Errors
```bash
# Solution
npm start -- --clear
```

### Issue 2: Module Not Found Errors
```bash
# Solution
rm -rf node_modules
npm install
npm start -- --clear
```

### Issue 3: Firebase Connection Fails
**Possible causes:**
1. Firebase config not updated in `config/firebase.ts`
2. Firestore not enabled in Firebase Console
3. Incorrect API keys
4. Network/firewall issues

**Solution:**
- Double-check all config values
- Ensure Firestore is enabled
- Test internet connection

### Issue 4: Tailwind Classes Not Working
```bash
# Solution
npm start -- --clear
```
Also check:
- `metro.config.js` has NativeWind configuration
- `global.css` exists and is imported
- `tailwind.config.js` has correct content paths

### Issue 5: TypeScript Errors
```bash
# Solution
npm install --save-dev @types/react @types/react-native
npx tsc --noEmit
```

### Issue 6: Notifications Not Working
- Notifications require physical device (not simulator)
- Expo Go has limitations with push notifications
- Check device settings for app permissions
- For full testing, create a development build

---

## 📊 File Structure Verification

Your project should now have this structure:

```
aman/
├── app/                        # (existing)
├── assets/                     # (existing)
├── components/                 # (existing)
├── config/
│   └── firebase.ts            # ✅ NEW
├── lib/
│   ├── firebase-helpers.ts    # ✅ NEW
│   └── notifications.ts       # ✅ NEW
├── types/
│   └── firebase.ts            # ✅ NEW
├── .env.example               # ✅ NEW
├── .gitignore                 # ✅ UPDATED
├── app.json                   # ✅ UPDATED
├── FIREBASE_SETUP.md          # ✅ NEW
├── global.css                 # ✅ NEW
├── metro.config.js            # ✅ NEW
├── nativewind-env.d.ts        # ✅ NEW
├── package.json               # ✅ UPDATED
├── tailwind.config.js         # ✅ NEW
└── PHASE1_TESTING.md          # ✅ NEW (this file)
```

---

## ✅ Phase 1 Success Criteria

Phase 1 is complete when:

1. ✅ All dependencies installed
2. ✅ Development server runs without errors
3. ✅ App loads on device
4. ✅ Firebase configured (config file updated)
5. ✅ Firestore database enabled
6. ✅ Tailwind CSS working
7. ✅ TypeScript compiles without errors
8. ✅ Project structure matches expected layout

---

## 🎯 Next Steps

Once all tests pass, you're ready for:

**Phase 2: Navigation & Sidebar Setup**
- Drawer navigation implementation
- Custom sidebar component
- Screen routing setup
- VS Code-like sidebar layout

---

## 💡 Pro Tips

1. **Use Physical Device:** Many features (notifications, haptics) only work on real devices
2. **Keep Firebase Console Open:** Monitor Firestore data in real-time
3. **Check Logs:** Use `console.log()` liberally during development
4. **Git Commits:** Commit after each successful phase
5. **Documentation:** Refer to `FIREBASE_SETUP.md` for detailed Firebase instructions

---

## 🔗 Helpful Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)

---

**Status:** Phase 1 Complete ✅  
**Next:** Phase 2 - Navigation & Sidebar Setup
