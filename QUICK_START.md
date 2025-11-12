# ⚡ Quick Start - Get Ready for Submission

## 🎯 3-Step Process

### Step 1: Build APK (15 minutes)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build
eas build -p android --profile preview
```

### Step 2: Upload to Appetize.io (5 minutes)
1. Go to https://appetize.io/upload
2. Drag your APK file
3. Select Pixel 6, Android 13
4. Copy the share link

### Step 3: Record Demo Video (10 minutes)
1. Open your app
2. Follow the script in SUBMISSION_GUIDE.md
3. Record 2-3 minutes
4. Upload to YouTube (unlisted)

---

## 📋 Pre-Build Checklist

- [ ] `.env` file has Firebase credentials
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] App works on web (`npm start --web`)
- [ ] All features tested

---

## 🚨 Common Issues & Fixes

### Issue: EAS build fails
**Fix**: Use classic build instead
```bash
expo build:android -t apk
```

### Issue: Appetize.io app won't load
**Fix**: 
- Check APK is valid
- Try different device (Pixel 7)
- Check Firebase config

### Issue: Images don't show
**Fix**: 
- Check `.env` file
- Verify Firebase project is active
- Check network permissions

---

## 📞 Need Help?

1. Check SUBMISSION_GUIDE.md for detailed steps
2. Test on web first: `npm start --web`
3. Check Firebase console for errors
4. Verify all environment variables are set

---

**You've got this! 🎉**

