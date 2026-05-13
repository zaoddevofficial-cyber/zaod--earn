# ZAOD Earn — React Native App

**Version:** 1.0.0 | **Platform:** Android (iOS ready) | **Framework:** React Native 0.73

---

## 📱 Features Implemented

| Module | Status | Details |
|--------|--------|---------|
| Splash Screen | ✅ | Animated logo + ring pulses |
| Authentication | ✅ | Email/Password + Referral code on signup |
| Dashboard | ✅ | Live balance, quick stats, earn shortcuts, activity feed |
| Rewarded Ads | ✅ | 20 ads/day limit, PKR per ad, AdMob integrated |
| Interstitial Ads | ✅ | Auto-shown on spin/task completion |
| App Open Ad | ✅ | 4-hour cooldown, shown on app launch |
| Banner Ads | ✅ | Dashboard + Earn screen |
| Spin Wheel | ✅ | Daily spin, 8 segments, animated, PKR rewards |
| Tasks | ✅ | Dynamic from Firestore + demo tasks, difficulty filter |
| Wallet | ✅ | PKR/USD, JazzCash/Easypaisa/Bank/Binance/Payoneer |
| Withdraw | ✅ | Admin approval flow, pending state |
| Deposit | ✅ | Transaction ID submission, admin review |
| Referral System | ✅ | Code sharing, PKR 50 bonus, referral list |
| Daily Check-In | ✅ | PKR 10/day, streak ready |
| Support Chat | ✅ | Firebase realtime chat with support agents |
| Notifications | ✅ | Firebase FCM push + in-app list |
| Anti-Fraud | ✅ | Device fingerprint, VPN detection, duplicate check |
| Security | ✅ | Rate limiting, banned account check |
| Navigation | ✅ | Custom bottom tab bar + stack navigator |
| Global State | ✅ | Zustand + MMKV persistent storage |

---

## 🚀 Quick Setup

### Prerequisites
- Node.js 18+
- React Native CLI
- Android Studio + SDK 33+
- JDK 17

### 1. Install Dependencies
```bash
cd ZAODApp
npm install
```

### 2. Android Setup
```bash
# Place google-services.json (already pre-filled) in:
# android/app/google-services.json

# Install pods (iOS only)
cd ios && pod install && cd ..
```

### 3. Run the App
```bash
# Start Metro
npm start

# Run on Android
npm run android
```

---

## 🔑 Ad Unit IDs (Pre-configured)

| Type | Ad Unit ID |
|------|-----------|
| App ID | `ca-app-pub-1022158108948914~6084552451` |
| Banner | `ca-app-pub-1022158108948914/6697872533` |
| Interstitial | `ca-app-pub-1022158108948914/9894881516` |
| Interstitial Rewarded | `ca-app-pub-1022158108948914/7955113888` |
| Rewarded | `ca-app-pub-1022158108948914/6711238413` |
| App Open | `ca-app-pub-1022158108948914/4071709193` |

> In `__DEV__` mode, test ad unit IDs are used automatically.

---

## 🔥 Firebase Config (Pre-configured)

| Field | Value |
|-------|-------|
| Project ID | `zaod-earn-305fa` |
| Database URL | `https://zaod-earn-305fa-default-rtdb.firebaseio.com` |
| App ID | `1:812952425603:android:...` |

---

## 📁 Project Structure

```
ZAODApp/
├── App.tsx                    # Root entry
├── src/
│   ├── screens/
│   │   ├── SplashScreen.tsx
│   │   ├── AuthScreen.tsx     # Login + Register
│   │   ├── DashboardScreen.tsx
│   │   ├── EarnScreen.tsx     # Rewarded ads
│   │   ├── WalletScreen.tsx   # Balance + transactions
│   │   ├── TasksScreen.tsx
│   │   ├── SpinWheelScreen.tsx
│   │   ├── ReferralScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── SupportScreen.tsx
│   │   └── NotificationsScreen.tsx
│   ├── components/
│   │   └── UI.tsx             # GlowButton, GlassCard, StyledInput, etc.
│   ├── navigation/
│   │   └── index.tsx          # Custom tab bar + stack nav
│   ├── services/
│   │   ├── firebase.ts        # Auth, Firestore, RTDB, Storage, FCM
│   │   └── admob.ts           # All 5 ad types
│   ├── store/
│   │   └── index.ts           # Zustand global state
│   ├── theme/
│   │   └── index.ts           # Colors, Typography, Spacing
│   └── utils/
│       └── security.ts        # Anti-fraud, device fingerprint
├── android/
│   └── app/
│       ├── google-services.json
│       └── src/main/
│           ├── AndroidManifest.xml
│           └── res/values/strings.xml
└── package.json
```

---

## 💰 Earnings Logic

| Action | Reward |
|--------|--------|
| Watch Rewarded Ad | PKR 2–10 (configurable) |
| Daily Check-In | PKR 10 |
| Spin Wheel | PKR 2 – 500 |
| Task Completion | PKR 5 – 100 |
| Referral | PKR 50 per referral |

---

## 🔒 Security Features

- **Device Fingerprinting** — Unique per-device ID stored in Firestore
- **Duplicate Account Detection** — Flags multiple accounts on same device
- **VPN Detection** — Flags VPN users for admin review
- **Rate Limiting** — Max 10 rewarded ads per hour
- **Daily Ad Limit** — 20 ads per day per user
- **Ban System** — Admin can ban users; banned users are signed out immediately
- **Anti-fraud Flags** — `fraudFlags` array on user doc for admin review

---

## 🛠 Admin Panel Notes

Admins manage the app via the **ZAOD Admin Web Panel** (Next.js). From Firestore:

- **`tasks`** collection → add/remove tasks (shown in TasksScreen)
- **`withdrawals`** collection → approve/reject withdrawals
- **`deposits`** collection → verify and credit deposits
- **`users`** collection → ban/unban, view fraud flags
- **`notifications`** collection → send push notifications

---

## 📦 Building APK

```bash
cd android
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk
```

For signed release build, configure `android/app/build.gradle` with your keystore.

---

## 🌐 Future Modules (PRD v2.0)

- ZAOD Mall (marketplace)
- ZAOD AI Assistant
- Advertiser self-serve portal
- USD → PKR auto-conversion
- OTP phone verification
- Social login (Google/Facebook)
