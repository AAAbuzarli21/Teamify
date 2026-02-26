# ⚽ Teamify

A futuristic, football-themed mobile application built with **React Native** and **Expo**. Teamify connects football players, helps them form teams, organize matches, and communicate — all in one sleek dark-mode app.

---

## 📱 Features

- 🏠 **Home** — Dashboard with latest news, upcoming matches, and activity feed
- 👥 **Teams** — Create, manage, and join football teams
- 🏆 **Matches** — Schedule matches, view results, and write reviews
- 💬 **Chat** — Real-time messaging with teammates
- 🔍 **Find Players** — Discover and connect with players near you
- 👤 **Profile** — Manage your profile, stats, and friend connections
- 🛡️ **Admin Panel** — Manage users and app-level settings
- 🔐 **Authentication** — Secure login and session management

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.81.5 | Core mobile framework |
| Expo | ~54.0.33 | Build & development tooling |
| Expo Router | ^6.0.23 | File-based navigation |
| React Native Reanimated | ^4.2.2 | Smooth animations |
| React Native Gesture Handler | ^2.30.0 | Touch interactions |
| Expo Linear Gradient | ^15.0.8 | UI gradients |
| Expo Blur | ^15.0.8 | Glassmorphism effects |
| Victory Native | ^41.20.2 | Charts & data visualizations |
| AsyncStorage | ^3.0.1 | Local data persistence |
| Expo Image Picker | ^17.0.10 | Camera & gallery access |
| Expo Google Fonts (Inter) | ^0.4.2 | Custom typography |
| TypeScript | ~5.9.2 | Type safety |

---

## 📁 Project Structure

```
Teamify/
├── app/                    # Expo Router screens (file-based routing)
│   ├── (tabs)/             # Bottom tab navigator
│   │   ├── index.tsx       # Home screen
│   │   ├── teams.tsx       # Teams screen
│   │   ├── matches.tsx     # Matches screen
│   │   ├── chat.tsx        # Chat screen
│   │   ├── find.tsx        # Find Players screen
│   │   └── profile.tsx     # Profile screen
│   ├── admin/              # Admin panel
│   ├── chat/               # Individual chat screens
│   ├── match/              # Match detail screens
│   ├── player/             # Player profile screens
│   ├── profile/            # Profile edit screens
│   ├── team/               # Team detail screens
│   ├── login.tsx           # Login / auth screen
│   └── _layout.tsx         # Root layout
├── src/
│   ├── context/            # React Context providers (auth, etc.)
│   ├── data/               # Mock data / static data
│   └── theme/              # Colors, typography, design tokens
├── assets/                 # Images, icons, fonts
├── app.json                # Expo configuration
├── babel.config.js         # Babel configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your phone **or** an Android/iOS emulator

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Teamify

# Install dependencies
npm install
```

### Running the App

```bash
# Start the development server
npx expo start

# If you have network issues (offline mode)
npx expo start --offline
```

Then choose how to open the app:

| Option | Command / Action |
|---|---|
| 📱 Physical device | Scan the QR code with **Expo Go** |
| 🤖 Android Emulator | Press `a` in the terminal |
| 🍎 iOS Simulator | Press `i` in the terminal (macOS only) |
| 🌐 Web browser | Press `w` in the terminal |

### Platform-specific Commands

```bash
npm run android   # Open on Android
npm run ios       # Open on iOS
npm run web       # Open in browser
```

---

## ⚙️ Configuration

App configuration is managed in [`app.json`](./app.json). Key settings include the app name, slug, icon, splash screen, and platform-specific options.

---

## 🎨 Design

Teamify features a **futuristic dark-mode UI** with:
- Deep dark backgrounds with vibrant accent colors
- Glassmorphism cards using `expo-blur`
- Gradient elements via `expo-linear-gradient`
- Smooth micro-animations powered by `react-native-reanimated`
- Inter font family from Google Fonts

---

## 📦 Building for Production

```bash
# Build for Android
npx expo build:android

# Build for iOS
npx expo build:ios

# Or using EAS Build (recommended)
npx eas build --platform android
npx eas build --platform ios
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is private and not licensed for public distribution.