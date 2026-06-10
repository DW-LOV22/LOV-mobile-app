# Ladies of the Valley - iOS App

A beautiful, faith-focused mobile application for the Ladies of the Valley Bible study community. Built with **React Native**, **Expo**, and optimized for **iOS**.

## 🎯 Features

✨ **Daily Word** - Scripture and prayer of the day with refresh capability  
📅 **Events** - Announcements and upcoming community events  
🙏 **Prayer Wall** - Submit and view prayer requests from the community  
ℹ️ **About** - Learn more about Ladies of the Valley  
📱 **iOS Native** - Optimized for iPhone & iPad  
🔔 **Notifications** - Daily scripture reminders  
💾 **Local Storage** - Prayer requests persist on device  

## 🛠 Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Simplified iOS development and deployment
- **TypeScript** - Type-safe development
- **React Navigation** - Intuitive bottom tab navigation
- **AsyncStorage** - Local data persistence
- **Expo Icons** - Beautiful Material icons

## 📋 Prerequisites

- Node.js v16+ or higher
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Xcode (for iOS simulator or building)
- Apple Developer Account (for TestFlight/App Store)

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/DW-LOV22/LOV-mobile-app.git
cd LOV-mobile-app
npm install
```

### 2. Run on iOS Simulator
```bash
npm run ios
```

This will:
- Start the Expo development server
- Open the iOS simulator
- Load the app automatically

### 3. Run on Physical iPhone

**Option A: Expo Go App**
```bash
npm start
# Scan QR code with iPhone camera
# Opens in Expo Go app
```

**Option B: iOS Standalone Build**
```bash
npm run build:ios
```

## 📁 Project Structure

```
LOV-mobile-app/
├── App.tsx                 # Main app with navigation
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── screens/
│   │   ├── DailyWordScreen.tsx    # Scripture & Prayer
│   │   ├── EventsScreen.tsx       # Announcements
│   │   ├── PrayerWallScreen.tsx   # Community prayers
│   │   └── AboutScreen.tsx        # App info
│   ├── components/
│   │   └── Toast.tsx      # Toast notifications
│   ├── constants/
│   │   ├── colors.ts      # Color palette
│   │   └── data.ts        # Scripture, prayers, events
│   └── utils/
│       └── notifications.ts  # Notification setup
└── assets/                # Icons & images (add images here)
```

## 🎨 Customization

### Change Colors
Edit `src/constants/colors.ts`:
```typescript
export const Colors = {
  violet: '#7B5CE5',      // Primary color
  rose: '#D9A8B0',        // Accent color
  // ...
};
```

### Add Scripture/Prayers
Edit `src/constants/data.ts`:
```typescript
export const scriptures = [
  { verse: 'Your verse here...', ref: 'Book Chapter:Verse' },
  // ...
];
```

### Update Events
Edit `src/constants/data.ts`:
```typescript
export const announcements = [
  { 
    date: 'July 1, 2026', 
    title: 'Event Name', 
    body: 'Event description...' 
  },
  // ...
];
```

## 📱 iOS Specific Configuration

### App Icons & Splash Screen

1. Replace images in `assets/` folder:
   - `icon.png` (1024x1024px)
   - `splash.png` (1242x2688px)
   - `adaptive-icon.png` (1024x1024px)

2. Update `app.json` with your bundle ID:
```json
"ios": {
  "bundleIdentifier": "com.yourcompany.lovapp"
}
```

### Push Notifications Setup

1. Enable in Xcode capabilities
2. Configure in `src/utils/notifications.ts`
3. Set daily reminder time

## 🏗 Building for App Store

### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
eas login
```

### Step 2: Create Build
```bash
eas build --platform ios
```

### Step 3: Submit to App Store
```bash
eas submit --platform ios
```

### Manual Build
```bash
npm run prebuild:ios
npm run build:ios
```

Then in Xcode:
1. Open `ios/LOVapp.xcworkspace`
2. Archive & upload via Organizer

## 🧪 Testing Checklist

- [ ] All 4 tabs navigate correctly
- [ ] Daily Word refreshes with new scripture
- [ ] Prayer submissions save locally
- [ ] Prayer list displays in reverse chronological order
- [ ] All icons render correctly
- [ ] Text is readable on small screens
- [ ] Keyboard doesn't cover input fields
- [ ] Toast messages appear & disappear
- [ ] Safe area respected on notched iPhones

## 🐛 Troubleshooting

### "Module not found" errors
```bash
# Clear cache & reinstall
rm -rf node_modules
npm install
```

### Simulator won't open
```bash
# Kill and restart Expo
kill -9 $(lsof -ti:19000)
npm start
```

### AsyncStorage not persisting
- In development: Normal behavior
- Use built APK/IPA for persistent storage

### Xcode build errors
```bash
# Clean build
npm run prebuild:ios -- --clean
```

## 📧 Support & Feedback

Found a bug or have a feature request? Open a GitHub issue!

## 📄 License

MIT License - Feel free to use as foundation for your community app

---

**Built with faith and love** ✨  
*Ladies of the Valley 2026*