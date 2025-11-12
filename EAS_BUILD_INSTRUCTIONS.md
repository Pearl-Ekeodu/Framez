# 🔧 EAS Build Instructions - Windows Fix

## Issue: `eas` command not recognized

EAS CLI is installed but PowerShell needs to refresh the PATH. Here are solutions:

---

## ✅ Solution 1: Use `npx` (Easiest)

Instead of `eas`, use `npx eas-cli`:

```powershell
# Login
npx eas-cli login

# Build
npx eas-cli build -p android --profile preview
```

---

## ✅ Solution 2: Refresh PowerShell Session

1. **Close current PowerShell window**
2. **Open new PowerShell window**
3. **Navigate to project:**
   ```powershell
   cd C:\Users\ekeod\Framez
   ```
4. **Try again:**
   ```powershell
   eas login
   eas build -p android --profile preview
   ```

---

## ✅ Solution 3: Add to PATH Manually

1. **Find npm global path:**
   ```powershell
   npm config get prefix
   ```
   (Should be: `C:\Users\ekeod\AppData\Roaming\npm`)

2. **Add to PATH:**
   - Press `Win + X` → System → Advanced system settings
   - Click "Environment Variables"
   - Under "User variables", find "Path"
   - Click "Edit"
   - Add: `C:\Users\ekeod\AppData\Roaming\npm`
   - Click OK on all dialogs
   - **Restart PowerShell**

---

## 🚀 Quick Build Steps (Using npx)

### Step 1: Login
```powershell
npx eas-cli login
```
- Enter your Expo account email
- Enter password
- Or use GitHub/Google login

### Step 2: Configure Build (First time only)
```powershell
npx eas-cli build:configure
```
- Select: **Android**
- Select: **preview** profile

### Step 3: Build APK
```powershell
npx eas-cli build -p android --profile preview
```

**This will:**
- Upload your code to Expo servers
- Build the APK (takes 10-15 minutes)
- Give you a download link when done

---

## 📱 Alternative: Use Expo Classic Build

If EAS doesn't work, use classic build:

```powershell
# Install Expo CLI
npm install -g expo-cli

# Build APK
expo build:android -t apk
```

**Note:** Classic build service is deprecated but still works for APK builds.

---

## 🎯 After Build Completes

1. **Download APK** from the link provided
2. **Upload to Appetize.io:**
   - Go to: https://appetize.io/upload
   - Drag your `.apk` file
   - Select: Pixel 6, Android 13
   - Copy share link

---

## 🆘 Troubleshooting

### "Command not found" even with npx
- Try: `npm install -g eas-cli` again
- Check: `npm list -g eas-cli`

### Build fails
- Check `.env` file has Firebase config
- Verify Firebase project is active
- Check internet connection

### Login fails
- Try: `npx eas-cli login --help` for options
- Use GitHub/Google login instead

---

## ✅ Recommended: Use npx

**Just use `npx eas-cli` instead of `eas` - it works perfectly!**

```powershell
npx eas-cli login
npx eas-cli build -p android --profile preview
```

This avoids PATH issues entirely! 🎉

