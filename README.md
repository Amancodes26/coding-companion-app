# DevCompanion - Personal Productivity & Coding Companion 🚀

A comprehensive React Native (Expo) app for tracking your coding journey, managing learning goals, and staying productive.

## 🎯 Features

- **Coding Tracker** - Track coding time, projects, and maintain streaks
- **Learning Tracker** - Manage learning goals across multiple topics (DSA, DevOps, etc.)
- **Reminders** - Schedule notifications for assignments, practice, and interviews
- **Code Snippets** - Save and organize reusable code snippets
- **Pomodoro Timer** - 25/5 minute focus/break sessions
- **Dashboard** - Overview of daily progress, streaks, and upcoming tasks
- **VS Code-like Sidebar** - Intuitive navigation with custom icons

## 🛠 Tech Stack

- React Native (Expo)
- Firebase (Auth + Firestore + Cloud Messaging)
- NativeWind (Tailwind CSS)
- React Navigation (Drawer)
- Zustand (State Management)
- TypeScript

## 📦 Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up Firebase** (Important!)

   Follow the detailed guide in [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md)

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   # Then edit .env with your Firebase credentials
   ```

4. **Start the app**

   ```bash
   npm start
   ```

## 📱 Running the App

In the output, you'll find options to open the app in:

- **[Expo Go](https://expo.dev/go)** (recommended for testing)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)

Commands:
```bash
npm start          # Start dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
```

## 📚 Implementation Phases

This project is built in phases for easier development:

- ✅ **Phase 1:** Project Setup & Core Infrastructure ([Testing Guide](./PHASE1_TESTING.md))
- 🔄 **Phase 2:** Navigation & Sidebar Setup (Next)
- ⏳ **Phase 3:** Dashboard Screen
- ⏳ **Phase 4:** Coding Tracker
- ⏳ **Phase 5:** Learning Tracker
- ⏳ **Phase 6:** Pomodoro Timer
- ⏳ **Phase 7:** Reminders & Notifications
- ⏳ **Phase 8:** Code Snippets
- ⏳ **Phase 9:** Authentication
- ⏳ **Phase 10:** Polish & Testing

## 🧪 Testing

See [`PHASE1_TESTING.md`](./PHASE1_TESTING.md) for detailed testing instructions.

## 📁 Project Structure

```
aman/
├── app/                    # Expo Router screens
├── assets/                 # Images, fonts, icons
├── components/             # Reusable React components
├── config/
│   └── firebase.ts        # Firebase configuration
├── lib/
│   ├── firebase-helpers.ts # Firestore CRUD operations
│   └── notifications.ts    # Notification utilities
├── types/
│   └── firebase.ts        # TypeScript data models
├── constants/             # Theme and constants
├── hooks/                 # Custom React hooks
└── store/                 # Zustand state management (to be created)
```

## 🔥 Firebase Collections

The app uses the following Firestore collections:

- `users` - User profiles and preferences
- `coding_sessions` - Coding time tracking
- `learning_topics` - Learning categories
- `learning_tasks` - Daily learning goals
- `reminders` - Scheduled reminders
- `code_snippets` - Saved code snippets
- `pomodoro_sessions` - Pomodoro timer sessions

See [`types/firebase.ts`](./types/firebase.ts) for complete data models.

## 🚨 Troubleshooting

**App not loading?**
```bash
npm start -- --clear  # Clear cache and restart
```

**TypeScript errors?**
```bash
npx tsc --noEmit  # Check for type errors
```

**Firebase not connecting?**
- Check `config/firebase.ts` configuration
- Ensure Firestore is enabled in Firebase Console
- Verify `.env` file has correct credentials

See [`PHASE1_TESTING.md`](./PHASE1_TESTING.md) for more troubleshooting tips.

## 📖 Documentation

- [Firebase Setup Guide](./FIREBASE_SETUP.md)
- [Phase 1 Testing Guide](./PHASE1_TESTING.md)

## 🎓 Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [React Navigation](https://reactnavigation.org/)

## 📝 License

This project is for personal use and learning purposes.
