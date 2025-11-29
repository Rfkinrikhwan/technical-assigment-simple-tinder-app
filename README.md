# Tinder Clone - Mobile App Assignment

A React Native mobile application built with Expo that demonstrates a Tinder-like swipe interface.

## 📋 Assignment Overview

This project is a mobile application assignment that implements core dating app functionality including profile browsing with swipe gestures and match management.

## � Tech Stack

- **React Native** (0.81.5)
- **Expo** (~54.0.25)
- **TypeScript** (~5.9.2)
- **React Native Reanimated** (~4.1.1) - For animations
- **React Native Gesture Handler** (~2.28.0) - For swipe gestures
- **TanStack React Query** (^5.90.11) - Data fetching and caching
- **Recoil** (^0.7.7) - State management
- **Expo Router** (~6.0.15) - Navigation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app (for testing on physical devices) or iOS Simulator/Android Emulator

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tinder-clone
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npx expo start
   ```

4. **Run the app**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app for physical device

### Alternative Commands

```bash
# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## 📁 Project Structure

```
tinder-clone/
├── app/                    # Application screens and routing
│   └── (tabs)/            # Tab navigation
├── components/            # Reusable components
│   ├── atoms/            # Basic components
│   ├── molecules/        # Composite components
│   └── organisms/        # Complex components
├── hooks/                # Custom React hooks
├── lib/                  # API utilities
├── constants/            # App constants
└── types/               # TypeScript definitions
```

## 🔧 Configuration

Update the API endpoint in `lib/endpoint.ts` if needed:

```typescript
const API_BASE_URL = "your-api-url-here";
```

## 📱 Platform Support

- ✅ iOS
- ✅ Android

---

**Note**: This is an assignment project for demonstration purposes.
