# 🚀 Framez Submission Guide - Complete Checklist

## ✅ Pre-Submission Checklist

### 1. Code Quality ✅
- [x] All features implemented
- [x] TypeScript compilation passes (`npm run typecheck`)
- [x] Linting passes (`npm run lint`)
- [x] No console errors

### 2. Testing Checklist

#### Authentication
- [ ] Sign up with new account
- [ ] Login with existing account
- [ ] Logout works
- [ ] Session persists after app restart
- [ ] Error handling (invalid email, weak password)

#### Posts
- [ ] Create post with text only
- [ ] Create post with image
- [ ] Create post with text + image
- [ ] Validation errors show correctly
- [ ] Post appears in feed immediately

#### Feed
- [ ] Posts display correctly
- [ ] Author names show
- [ ] Timestamps show
- [ ] Images load correctly
- [ ] "Load more" pagination works
- [ ] Pull-to-refresh works
- [ ] Comments modal opens
- [ ] Likes work

#### Profile
- [ ] User info displays (name, email)
- [ ] Posts grid displays correctly
- [ ] Edit profile works
- [ ] Stats update after posting

---

## 📱 Building for Appetize.io

### Option 1: EAS Build (Recommended)

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure EAS Build**
   ```bash
   eas build:configure
   ```
   - Select Android
   - Choose "preview" profile

4. **Build Android APK**
   ```bash
   eas build -p android --profile preview
   ```
   - This will take 10-15 minutes
   - You'll get a download link when done

5. **Download APK**
   - Click the download link from EAS
   - Save the `.apk` file

### Option 2: Expo Classic Build (If EAS doesn't work)

1. **Install Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

2. **Build APK**
   ```bash
   expo build:android -t apk
   ```
   - Follow prompts
   - Wait for build to complete

---

## 🌐 Uploading to Appetize.io

1. **Go to Appetize.io**
   - Visit: https://appetize.io/upload
   - Sign up/login (free account works)

2. **Upload APK**
   - Drag and drop your `.apk` file
   - Or click "Upload" and select file

3. **Configure Settings**
   - **Device**: Pixel 6 or Pixel 7 (recommended)
   - **OS Version**: Android 13 or 14
   - **Orientation**: Portrait
   - **Scale**: 50% or 75% (for better viewing)
   - **Disable screen timeout**: ✅ (important for demo)

4. **Get Share Link**
   - After upload, copy the public URL
   - Format: `https://appetize.io/app/your-app-id`
   - This is what you'll submit!

5. **Test the Link**
   - Open in incognito/private window
   - Make sure it loads and works
   - Test login flow

---

## 🎬 Demo Video Script (2-3 Minutes)

### Updated Script for Dark Instagram UI

**Total Time: ~2:30**

#### 1. Intro (15s)
- "Hi! I'm showcasing Framez, a modern social app built with React Native Expo and Firebase."
- "It features a beautiful dark Instagram-inspired UI with real-time updates."

#### 2. Authentication (30s)
- Show login screen: "Clean dark theme with gradient accents"
- Login with demo account
- Mention: "Firebase Authentication with persistent sessions"
- Show: "Session persists even after closing the app"

#### 3. Feed & Stories (30s)
- Show feed: "Beautiful gradient header and stories section"
- Scroll through posts: "Real-time updates from Firestore"
- Show post interactions: "Like, comment, and share buttons"
- Mention: "Instagram-like post cards with gradient avatars"

#### 4. Create Post (40s)
- Tap Create button: "Purple gradient button"
- Select image: "Image picker integration"
- Add caption: "Validation and character count"
- Post: "Instant real-time update in feed"
- Show: "Navigation automatically returns to feed"

#### 5. Comments & Likes (25s)
- Tap comment button: "Modal opens smoothly"
- Add comment: "Real-time comment updates"
- Show likes: "Like count updates instantly"
- Mention: "All powered by Firestore real-time listeners"

#### 6. Profile (30s)
- Navigate to profile: "Instagram-style grid layout"
- Show stats: "Posts, followers, following"
- Show posts grid: "3-column layout with images"
- Edit profile: "Update display name functionality"
- Mention: "Gradient avatar rings and modern design"

#### 7. Wrap-up (20s)
- "Built with Expo, Firebase, TypeScript"
- "Features: Auth, Posts, Feed, Profile, Comments, Likes"
- "Dark Instagram-inspired UI with gradients"
- "GitHub repo and appetize.io link in description"

---

## 📹 Recording Tips

### Tools
- **Windows**: OBS Studio (free), Windows Game Bar (Win+G)
- **Mac**: QuickTime Player, ScreenFlow
- **Online**: Loom, Screencastify

### Settings
- **Resolution**: 1080p (1920x1080)
- **Frame Rate**: 30fps minimum
- **Audio**: Record voice-over (optional but recommended)
- **Format**: MP4

### Tips
- Record in a quiet environment
- Speak clearly and confidently
- Show actual interactions (don't rush)
- Highlight key features
- Keep it under 3 minutes

---

## 📝 Submission Form Checklist

### Required Information

1. **GitHub Repository URL**
   - Format: `https://github.com/yourusername/Framez`
   - Make sure repo is public
   - README.md is up to date

2. **Appetize.io Link**
   - Format: `https://appetize.io/app/your-app-id`
   - Test it works before submitting

3. **Demo Video URL**
   - Upload to YouTube (unlisted) or Google Drive
   - Make sure it's accessible
   - 2-3 minutes long

4. **Backend Choice**
   - Answer: **Firebase** (Auth, Firestore, Storage)

5. **Features Implemented**
   - ✅ Authentication (sign-up, login, logout)
   - ✅ Post creation (text + images)
   - ✅ Feed display (real-time)
   - ✅ Profile display (grid layout)
   - ✅ Comments & Likes (bonus features)

---

## 🎯 Final Submission Steps

### Step 1: Build & Deploy
```bash
# 1. Test locally first
npm start
# Test on web: npm start --web

# 2. Build APK
eas build -p android --profile preview

# 3. Upload to appetize.io
# Follow steps above
```

### Step 2: Record Demo Video
- Use the script above
- Record 2-3 minute walkthrough
- Upload to YouTube/Google Drive
- Get shareable link

### Step 3: Update README
- Add appetize.io link
- Add demo video link
- Verify all links work

### Step 4: Submit Form
- Go to: https://forms.gle/BZxHGH4RvVTzqCHf6
- Fill all required fields
- Double-check all links work
- Submit before **12 Nov 2025, 11:55 PM GMT+1**

---

## 🆘 Troubleshooting

### Build Issues
- **EAS not working?** Use Expo Classic Build
- **APK too large?** Check image sizes, use compression
- **Build fails?** Check `.env` file is configured

### Appetize Issues
- **App won't load?** Check APK is valid
- **Login doesn't work?** Verify Firebase config in `.env`
- **Images don't show?** Check network permissions

### Video Issues
- **Too long?** Cut unnecessary parts
- **Quality poor?** Increase resolution
- **Audio issues?** Re-record or add subtitles

---

## ✅ Final Checklist

Before submitting:
- [ ] APK built successfully
- [ ] Appetize.io link works
- [ ] Demo video recorded and uploaded
- [ ] GitHub repo is public and updated
- [ ] README has all links
- [ ] All features tested
- [ ] Form filled out completely
- [ ] Submitted before deadline

---

## 📞 Quick Commands Reference

```bash
# Start development
npm start

# Test on web
npm start --web

# Type check
npm run typecheck

# Lint
npm run lint

# Build APK (EAS)
eas build -p android --profile preview

# Build APK (Classic)
expo build:android -t apk
```

---

**Good luck with your submission! 🚀**

You've built an amazing app - now just package it up and submit! 💪

