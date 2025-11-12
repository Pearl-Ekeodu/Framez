# Framez Demo & Submission Plan

Use this checklist to finish Stage 4 deliverables quickly and confidently.

---

## ✅ Pre-Demo Checklist

- [ ] **Firebase Rules** verified (Firestore/Storage) to prevent anonymous writes.
- [ ] **Test user** created in Firebase Auth (email + password) for demo login.
- [ ] **Expo builds** tested on iOS (Expo Go) and Android (Expo Go/emulator):
  - Sign-up ➜ login ➜ logout
  - Post creation with & without image
  - Feed updates in realtime
  - Profile stats increment
- [ ] `npm run lint` and `npm run typecheck` pass locally.
- [ ] `.env` (or secrets) excluded from git but ready for Expo build.

---

## 🌐 Appetize.io Deployment

1. **Build an Android APK**
   ```bash
   npx expo install eas-cli
   eas build -p android --profile preview
   ```
   > Alternatively, `expo build:android --profile preview` if using classic build service.

2. **Upload to appetize.io**
   - Drag the APK into [https://appetize.io/upload](https://appetize.io/upload)
   - Configure device (Pixel 6, Android 13 recommended)
   - Copy the public share link for submission

3. **Notes**
   - Disable screen timeout in appetize settings for smoother demo.
   - Pre-fill demo credentials in appetize launch notes.

---

## 🎬 2–3 Minute Demo Script

1. **Intro (10s)**
   - “Welcome to Framez, a warm summer social app built with Expo + Firebase.”

2. **Authentication (30s)**
   - Show login, mention Firebase Auth + session persistence.
   - Optional: quick sign-up with validation error handling.

3. **Creating a post (40s)**
   - Tap “Create”, pick an image, add caption, submit.
   - Highlight validation + confirmed success message.

4. **Feed Showcase (30s)**
   - Scroll latest posts, show live update of the post just created.
   - Use “Load more” to demonstrate pagination.

5. **Profile Highlight (40s)**
   - Visit profile screen, point out gradient hero, stats updates.
   - Mention realtime sync of personal posts.

6. **Wrap-up (20s)**
   - Summarize tech stack & polish (skeletons, error states, gradient styling).
   - Mention appetize link + GitHub repo.

Tip: Record with a screen recorder (QuickTime, OBS, or iOS screen capture) at 1080p; voice-over optional but recommended.

---

## 📝 Submission Package

- [ ] GitHub repo URL
- [ ] Appetize.io share link
- [ ] Demo video (YouTube/Google Drive)
- [ ] README (already in repo) + this plan
- [ ] Submit via HNG Stage 4 form before **12 Nov 2025 23:55 GMT+1**

Good luck — Framez is ready to shine! ☀️

