# DevCompanion - Firebase Setup Guide

## Phase 1 Setup Complete! ✅

### What's Been Installed:
- ✅ Firebase SDK
- ✅ Expo Notifications
- ✅ State Management (Zustand)
- ✅ Date utilities (date-fns)
- ✅ NativeWind (Tailwind CSS for React Native)
- ✅ React Navigation Drawer

### Firebase Configuration Steps

#### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "DevCompanion")
4. Enable/disable Google Analytics (optional)
5. Click "Create project"

#### 2. Register Your App

1. In Firebase Console, click the **Web** icon (</>) to add a web app
2. Enter app nickname (e.g., "DevCompanion Web")
3. Check "Also set up Firebase Hosting" (optional)
4. Click "Register app"
5. Copy the `firebaseConfig` object

#### 3. Configure Firebase in Your App

Open `config/firebase.ts` and replace the placeholder values with your Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID" // Optional
};
```

#### 4. Enable Firestore Database

1. In Firebase Console, go to **Build** > **Firestore Database**
2. Click "Create database"
3. Choose **"Start in test mode"** (for development)
4. Select a region closest to your users
5. Click "Enable"

⚠️ **Security Note**: Test mode allows read/write access to all users. Update security rules before production!

#### 5. Enable Authentication (Optional for Phase 1)

1. Go to **Build** > **Authentication**
2. Click "Get started"
3. Enable **Email/Password** provider
4. Click "Save"

#### 6. Firestore Security Rules (Development)

For development, use these rules (in Firebase Console > Firestore > Rules):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow authenticated users to read/write their own data
    match /{collection}/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Temporary: Allow all reads/writes (CHANGE BEFORE PRODUCTION!)
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Important**: Replace with proper rules before deploying to production!

#### 7. Set Up Firebase Cloud Messaging (for Push Notifications)

1. In Firebase Console, go to **Project Settings** > **Cloud Messaging**
2. Under "Web configuration", click "Generate key pair"
3. Copy the **VAPID key** (you'll need this later)

---

## File Structure Created

```
aman/
├── config/
│   └── firebase.ts              # Firebase initialization
├── lib/
│   ├── firebase-helpers.ts      # Firestore CRUD operations
│   └── notifications.ts         # Notification utilities
├── types/
│   └── firebase.ts              # TypeScript data models
├── tailwind.config.js           # Tailwind configuration
├── metro.config.js              # Metro bundler config
├── global.css                   # Global styles
└── nativewind-env.d.ts          # NativeWind types
```

---

## Environment Variables (Optional but Recommended)

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
```

Then update `config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};
```

---

## Next Steps

✅ **Phase 1 Complete!**

Ready to move to **Phase 2: Navigation & Sidebar Setup**

---

## Useful Commands

```bash
# Start the development server
npm start

# Start on Android
npm run android

# Start on iOS
npm run ios

# Start on Web
npm run web

# Clear cache and restart
npm start -- --clear
```

---

## Firebase Collections Created

The following Firestore collections will be used:

1. **users** - User profiles and preferences
2. **coding_sessions** - Coding time tracking
3. **learning_topics** - Learning categories (DSA, DevOps, etc.)
4. **learning_tasks** - Daily learning goals
5. **reminders** - Scheduled reminders
6. **code_snippets** - Saved code snippets
7. **pomodoro_sessions** - Pomodoro timer sessions

All collections are defined with TypeScript types in `types/firebase.ts`.

---

## Troubleshooting

### Issue: Firebase not connecting
- Check if Firebase config is correct
- Ensure Firestore is enabled in Firebase Console
- Check internet connection

### Issue: Notifications not working
- Notifications only work on physical devices
- Ensure permissions are granted
- Check if Expo Go app has notification permissions

### Issue: Tailwind classes not working
- Make sure `global.css` is imported in root layout
- Run `npm start -- --clear` to clear cache
- Check `metro.config.js` configuration

---

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)

---

**Next Phase**: Navigation & Sidebar Setup
