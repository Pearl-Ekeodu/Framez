# 🧪 Framez Testing Checklist

Use this checklist to ensure everything works before submission.

## ✅ Pre-Testing Setup

- [ ] `.env` file configured with Firebase credentials
- [ ] Firebase project is active
- [ ] Firestore rules allow authenticated users to read/write
- [ ] App starts without errors (`npm start`)

---

## 🔐 Authentication Testing

### Sign Up
- [ ] Can create new account with email/password
- [ ] Display name is saved correctly
- [ ] Validation errors show (weak password, invalid email)
- [ ] Error handling works (email already exists)
- [ ] Success message appears

### Login
- [ ] Can login with existing account
- [ ] Error handling works (wrong password, user not found)
- [ ] Invalid email format shows error
- [ ] Successfully navigates to feed after login

### Logout
- [ ] Logout button works
- [ ] Returns to login screen
- [ ] Cannot access protected screens after logout

### Session Persistence
- [ ] Close app completely
- [ ] Reopen app
- [ ] Still logged in (no login screen)
- [ ] User data loads correctly

---

## 📝 Post Creation Testing

### Text Only Post
- [ ] Can create post with caption only
- [ ] Caption validation works (max 400 chars)
- [ ] Empty caption shows error
- [ ] Post appears in feed immediately

### Image Post
- [ ] Can select image from gallery
- [ ] Image displays in preview
- [ ] Can remove selected image
- [ ] Image uploads successfully
- [ ] Post with image appears in feed

### Text + Image Post
- [ ] Can create post with both caption and image
- [ ] Both display correctly in feed
- [ ] Image loads correctly

### Validation
- [ ] Caption too long shows error
- [ ] Character counter works
- [ ] Error messages are clear

### Navigation
- [ ] After posting, navigates back to feed
- [ ] Close button works in create screen
- [ ] Modal presentation works correctly

---

## 📰 Feed Testing

### Display
- [ ] All posts display correctly
- [ ] Author names show
- [ ] Timestamps show (relative format: "5m", "2h")
- [ ] Images load and display
- [ ] Captions display correctly
- [ ] Gradient avatars show

### Interactions
- [ ] Like button works
- [ ] Like count updates
- [ ] Comment button opens modal
- [ ] Share button present (UI only)
- [ ] Bookmark button present (UI only)

### Real-time Updates
- [ ] New posts appear automatically
- [ ] Like counts update in real-time
- [ ] Comments update in real-time

### Pagination
- [ ] "Load more" button appears when needed
- [ ] Loads more posts correctly
- [ ] Loading indicator shows
- [ ] No duplicate posts

### Pull to Refresh
- [ ] Pull down refreshes feed
- [ ] Loading indicator shows
- [ ] New posts load correctly

### Stories Section
- [ ] Stories display at top
- [ ] "You" story shows current user
- [ ] Other users' stories show
- [ ] Gradient rings display correctly

---

## 💬 Comments Testing

### View Comments
- [ ] Comment button opens modal
- [ ] Comments list displays
- [ ] Author names show
- [ ] Timestamps show
- [ ] Empty state shows when no comments

### Add Comment
- [ ] Can type comment
- [ ] Character limit works (500 chars)
- [ ] Post button works
- [ ] Comment appears immediately
- [ ] Modal closes after posting (optional)
- [ ] Close button works

### Real-time
- [ ] New comments appear automatically
- [ ] Comment count updates

---

## ❤️ Likes Testing

### Like/Unlike
- [ ] Can like a post
- [ ] Heart icon fills when liked
- [ ] Can unlike a post
- [ ] Like count updates
- [ ] Real-time updates work

### Display
- [ ] Like count shows correctly
- [ ] "X likes" format correct
- [ ] No likes shows nothing (or "0 likes")

---

## 👤 Profile Testing

### Display
- [ ] User name shows
- [ ] Email shows
- [ ] Avatar displays (or initial)
- [ ] Stats show (Posts, Followers, Following)
- [ ] Post count is accurate

### Posts Grid
- [ ] 3-column grid layout
- [ ] All user posts display
- [ ] Images load correctly
- [ ] Text-only posts show placeholder
- [ ] Grid spacing is correct

### Edit Profile
- [ ] Edit button works
- [ ] Modal opens
- [ ] Can update display name
- [ ] Email is read-only
- [ ] Save button works
- [ ] Changes reflect immediately

### Logout
- [ ] Logout button works
- [ ] Returns to login screen

---

## 🎨 UI/UX Testing

### Dark Theme
- [ ] Dark background throughout
- [ ] Text is readable (white/light gray)
- [ ] Gradients display correctly
- [ ] Borders and separators visible

### Navigation
- [ ] Bottom tabs work
- [ ] Active tab highlighted
- [ ] Smooth transitions
- [ ] Back navigation works

### Loading States
- [ ] Skeleton loaders show
- [ ] Loading indicators appear
- [ ] Empty states display

### Error States
- [ ] Error messages show
- [ ] Network errors handled
- [ ] Validation errors clear

### Responsiveness
- [ ] Layout works on different screen sizes
- [ ] Text doesn't overflow
- [ ] Images scale correctly
- [ ] Buttons are tappable

---

## 🚀 Performance Testing

- [ ] App loads quickly
- [ ] Images load efficiently
- [ ] Scrolling is smooth
- [ ] No lag when interacting
- [ ] Real-time updates don't freeze UI

---

## 📱 Cross-Platform Testing

### Web (Current)
- [ ] All features work on web
- [ ] Layout is correct
- [ ] Images display
- [ ] Navigation works

### Android (Before Submission)
- [ ] Test on Expo Go
- [ ] Or test APK on device
- [ ] All features work
- [ ] No crashes

### iOS (Optional)
- [ ] Test on Expo Go
- [ ] Layout is correct
- [ ] All features work

---

## ✅ Final Checks

- [ ] No console errors
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No linting errors (`npm run lint`)
- [ ] All features work end-to-end
- [ ] App looks polished
- [ ] Ready for submission!

---

## 🐛 Common Issues & Fixes

### Images don't load
- Check `.env` file has correct Firebase config
- Verify Firebase project is active
- Check network connection

### Login doesn't work
- Verify Firebase Auth is enabled
- Check email/password format
- Verify Firestore rules allow authenticated access

### Posts don't appear
- Check Firestore rules
- Verify user is authenticated
- Check network connection
- Look for console errors

### Real-time updates don't work
- Check Firestore listeners are active
- Verify Firestore rules allow reads
- Check network connection

---

**Test thoroughly before submitting! 🎯**

