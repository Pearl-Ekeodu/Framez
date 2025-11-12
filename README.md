# Framez – Warm Summer Social App

Framez is a React Native (Expo) mobile experience inspired by sun-soaked storytelling. Users sign up, share text + image posts, browse a live feed, and celebrate their personal profile – all powered by Firebase Auth, Firestore, and Storage.

---

## ✨ Features

- **Authentication** – Email/password sign-up, login, and persistent sessions via Firebase Authentication.
- **Create posts** – Compose text captions, attach photos from the device gallery, and upload to Firebase Storage + Firestore.
- **Real-time feed** – See the latest community stories instantly with Firestore listeners and “Load more” pagination.
- **Profile showcase** – Gradient hero, stats, and personal post archive with live updates and empty-state guidance.
- **Responsive polish** – Warm summer palette, skeleton loaders, graceful error handling, and Expo LinearGradient accents.

---

## 🚀 Tech Stack

| Layer        | Choice & Rationale                                                                                                                                 |
|--------------|----------------------------------------------------------------------------------------------------------------------------------------------------|
| Framework    | **Expo SDK 54 + React Native 0.81** – Fast iteration, OTA support, Expo Go testing, unified iOS/Android workflow.                                  |
| Backend      | **Firebase (Auth, Firestore, Storage)** – Secure auth, realtime updates, media storage, and SDKs aligned with tight deadline delivery.            |
| State        | **Context + custom hooks** – Auth context for session management; post hooks (`usePostsFeed`, `useUserPosts`) for lean data subscription logic.   |
| Styling      | **Custom theming** – Light gray base, white cards, blue + warm accents via `src/theme/`, reusable primitives (`Themed*`) for typography/layout.   |
| Tooling      | TypeScript, ESLint + Prettier, Expo LinearGradient, Expo Image Picker.                                                                             |

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`) – optional but helpful
- Firebase project credentials (see `.env` setup)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Firebase environment

Create an `.env` file (or use Expo’s `app.json` config extensions) with the following `EXPO_PUBLIC_*` variables:

```
EXPO_PUBLIC_FIREBASE_API_KEY=your-api-key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
```

> These keys are read in `src/services/firebase/config.ts`. Because Expo exposes `EXPO_PUBLIC_*` variables at runtime, do **not** use private admin keys—ensure rules protect Firestore/Storage.

### 3. Start the development server

```bash
npm start
```

Use Expo Go (iOS/Android) or an emulator/simulator to load the QR code.

---

## 🔑 Testing the Experience

| Flow                  | Notes                                                                                          |
|-----------------------|------------------------------------------------------------------------------------------------|
| Sign-up/Login         | Validate error messaging (invalid email, weak password), and ensure session persists on reload.|
| Post creation         | Try caption-only posts, caption + image, validation errors, and observe optimistic updates.     |
| Feed pagination       | Scroll and tap “Load more” to confirm Firestore pagination; disable network to see error state. |
| Profile showcase      | Confirm stats update after posting; check empty/skeleton states for new accounts.              |
| Cross-platform        | Smoke-test on both Android + iOS via Expo Go; watch for layout/gradient differences.           |

Run lint/type checks before submission:

```bash
npm run lint
npm run typecheck
```

---

## 📦 Deployment & Submission

1. **Appetize.io build**
   - Use `expo build:android --profile preview` or EAS Build to generate an APK.
   - Upload to [appetize.io](https://appetize.io/) and note the shareable link.
2. **Demo video (2–3 minutes)**
   - Showcase authentication, creating a post, feed refresh, and the styled profile.
   - Highlight the warm summer UI touches and realtime behaviour.
3. **Submission package**
   - Share GitHub repo link (with this README).
   - Provide appetize.io link + demo video URL.
   - Fill out the HNG submission form before **12 Nov 2025, 11:55 PM GMT+1**.

---

## 🗺️ Project Structure

```
src/
  components/
    feed/           → PostCard, PostSkeleton, EmptyState
    layout/         → ScreenContainer
    primitives/     → ThemedText, ThemedView, ThemedButton
  navigation/       → Auth stack, tab navigator, root navigator
  screens/
    auth/           → Onboarding, Login, Signup, Forgot Password
    main/           → Feed, CreatePost, Profile
  services/
    firebase/       → App initialization, auth helpers, Firestore/Storage clients
    posts/          → createPost service, queries, validation, types
  state/
    auth/           → AuthProvider, context hook
    posts/          → usePostsFeed, useUserPosts hooks
  theme/            → colors, shadows, spacing, typography, ThemeProvider
  utils/            → error classes, file helpers
```

---

## 📌 Known Enhancements (Future Work)

- Followers/following counts currently static; connect to Firestore collections.
- Implement profile editing and avatar upload flow.
- Add notifications and comment interactions for richer social feedback.
- Offline caching & optimistic feed updates for spotty connections.

---

## 🙌 Credits

Built for the HNG Frontend Stage 4 challenge with a focus on polish, teaching, and warm summer vibes. Crafted by your friendly assistant (acting as TA) to help ship top-tier submissions. Enjoy framing your brightest stories! ☀️

