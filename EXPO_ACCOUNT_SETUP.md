# 🔐 Expo Account Setup Guide

## Issue: Login Failed

If you're getting "username, email, or password was incorrect", you need to:

---

## ✅ Option 1: Create Expo Account

### Step 1: Create Account Online
1. Go to: https://expo.dev/signup
2. Sign up with:
   - Email: `pearlekeodu@gmail.com`
   - Or use GitHub/Google login
3. Verify your email if needed

### Step 2: Login via CLI
```powershell
npx eas-cli login
```
- Enter your email
- Enter password

---

## ✅ Option 2: Use GitHub/Google Login

```powershell
# GitHub login
npx eas-cli login --github

# Or Google login
npx eas-cli login --google
```

This opens browser for authentication - easier!

---

## ✅ Option 3: Skip EAS - Use Expo Classic Build

If EAS login keeps failing, use the classic build service:

### Step 1: Install Expo CLI
```powershell
npm install -g expo-cli
```

### Step 2: Login to Expo
```powershell
expo login
```
- Use same email/password
- Or create account at https://expo.dev/signup

### Step 3: Build APK
```powershell
expo build:android -t apk
```

**Note:** Classic build is deprecated but still works for APK builds.

---

## ✅ Option 4: Build Locally (No Account Needed)

If you just need an APK for appetize.io, you can build locally:

### Using Expo Development Build
```powershell
# Install dependencies
npm install

# Start development server
npm start

# Then use Expo Go app on your phone to test
# For APK, you'll still need EAS or Classic Build
```

---

## 🎯 Recommended: Create Account + GitHub Login

**Easiest approach:**

1. **Create Expo account:**
   - Go to: https://expo.dev/signup
   - Use GitHub/Google (fastest)

2. **Login via GitHub:**
   ```powershell
   npx eas-cli login --github
   ```

3. **Build:**
   ```powershell
   npx eas-cli build:configure
   npx eas-cli build -p android --profile preview
   ```

---

## 🆘 Still Having Issues?

### Check Account Status
- Visit: https://expo.dev/accounts/[your-username]
- Make sure account is active

### Reset Password
- Go to: https://expo.dev/forgot-password
- Reset password
- Try login again

### Use Classic Build Instead
- Classic build doesn't require EAS account
- Just Expo account (easier to create)
- Command: `expo build:android -t apk`

---

## 📝 Quick Decision Tree

**Don't have Expo account?**
→ Create at https://expo.dev/signup (use GitHub/Google)

**Have account but login fails?**
→ Try `npx eas-cli login --github` or `--google`

**Still failing?**
→ Use classic build: `expo build:android -t apk`

**Just need to test?**
→ Use `npm start` + Expo Go app on phone

---

**Try GitHub login first - it's the easiest!** 🚀

