# 🚀 Quick Start - Mock Trial Simulator Deployment

## ✅ What's Been Completed (Phase 3)

### Security & Infrastructure
- ✅ Removed all hardcoded access keys and PII
- ✅ Replaced access key authentication with Firebase Google OAuth
- ✅ Created Firebase hosting configuration with WebGPU support
- ✅ Set up CI/CD deployment pipeline (GitHub Actions)
- ✅ Implemented daily quota system (10 generations/day per user)

### Updated Files
```
✅ constants.ts          - Removed access keys, updated support email
✅ vite.config.ts       - Removed Gemini API, added WebLLM optimization
✅ package.json         - Added Firebase, WebLLM, Transformers.js
✅ types.ts             - Added User, UserQuota, ModelLoadProgress interfaces
✅ firebase.json        - Hosting config with CORS headers
✅ .firebaserc          - Project targeting (rts-labs-f3981)

✅ services/authService.ts       - NEW: Firebase auth + quota management
✅ components/LoginScreen.tsx    - REBUILT: Google Sign-In button
✅ components/Header.tsx         - UPDATED: Sign out button + user photo
✅ App.tsx                       - UPDATED: Firebase auth state listener

✅ .github/workflows/deploy-prod.yml  - NEW: CI/CD deployment
✅ DEPLOYMENT_CHECKLIST.md            - NEW: Comprehensive deployment guide
```

---

## 🎯 Immediate Next Steps (Before You Can Deploy)

### Step 1: Get Firebase Credentials (5 minutes)
1. Go to https://console.firebase.google.com/
2. Select project: **rts-labs-f3981**
3. Go to **Project Settings** → **Your apps**
4. Find or **add a Web App** (⚙️ icon)
5. Copy the `firebaseConfig` object

### Step 2: Update Firebase Config
Edit `mock-trial-simulator/services/authService.ts`:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSy...",        // ← Paste from Firebase Console
  authDomain: "rts-labs-f3981.firebaseapp.com",
  projectId: "rts-labs-f3981",
  storageBucket: "rts-labs-f3981.firebasestorage.app",
  messagingSenderId: "...",    // ← Paste from Firebase Console
  appId: "1:...:web:..."       // ← Paste from Firebase Console
};
```

### Step 3: Enable Google Sign-In (2 minutes)
In Firebase Console:
1. Go to **Authentication** → **Sign-in method**
2. Click **Google** → **Enable**
3. Save

### Step 4: Create Firestore Database (1 minute)
1. Go to **Firestore Database**
2. **Create database**
3. Start in **Test mode** (we'll add security rules in Phase 7)
4. Choose region (us-central1 recommended)

### Step 5: Firebase Hosting Setup (Terminal Commands)
```bash
cd mock-trial-simulator

# Login to Firebase CLI
firebase login

# Link project
firebase use rts-labs-f3981

# Create hosting site (if it doesn't exist)
firebase hosting:sites:create mock-trial

# Apply hosting target
firebase target:apply hosting mock-trial mock-trial

# Verify
firebase target:list
```

### Step 6: Test Local Build
```bash
npm install
npm run build
npm run preview
```
Open http://localhost:4173 and test Google Sign-In

### Step 7: Deploy to Production
**Option A - Manual Deploy:**
```bash
npm run deploy
```

**Option B - CI/CD (Recommended):**
```bash
git checkout -b prod
git add .
git commit -m "Deploy mock trial simulator v1.0 - Firebase Auth"
git push origin prod
```

The GitHub Action will automatically deploy to:
`https://mock-trial.labs.rtsts.tech`

---

## ⚠️ Current Limitations

### What Works Now:
- ✅ Google Sign-In authentication
- ✅ Daily quota tracking (10 generations/day)
- ✅ PDF upload and text extraction
- ✅ Settings panel
- ✅ User profile display
- ✅ Responsive design

### What's Still a Placeholder:
- ⏳ **AI Argument Generation** - Still shows TODO placeholder
  - Will be replaced with WebLLM in Phase 4
  - For now, the "Generate Arguments" button won't work
- ⏳ **RAG Legal Case Retrieval** - Coming in Phase 5
- ⏳ **Argument Grading System** - Coming in Phase 6

### Expected User Experience (Current State):
1. User visits site → See modern Google Sign-In page ✅
2. User signs in with Google → Successfully authenticated ✅
3. User accepts disclaimer → Can access app ✅
4. User uploads PDF → PDF processed and text extracted ✅
5. User clicks "Generate Arguments" → **Shows TODO message** ⚠️
   - This is expected until Phase 4 is complete
   - No backend costs during this phase

---

## 📋 Testing Checklist (After Deployment)

**Authentication Flow:**
- [ ] Visit site - should show Google Sign-In screen
- [ ] Click "Continue with Google" - should open Google OAuth
- [ ] Authorize - should redirect back to app
- [ ] See user profile in header with photo
- [ ] Click "Sign Out" - should return to login screen
- [ ] Sign in again - should remember user (quota persists)

**Quota System:**
- [ ] Generate arguments 10 times (will fail after Phase 4, but quota should decrement)
- [ ] Check Firestore Console - should see user document with quota data
- [ ] Wait until next day UTC - quota should reset to 10

**PDF Upload:**
- [ ] Upload PDF file - should extract text successfully
- [ ] Verify extracted text appears in file list
- [ ] Remove file - should clear from list

**Responsive Design:**
- [ ] Test on mobile - should be fully usable
- [ ] Test on tablet - should adapt layout
- [ ] Test on desktop - should use full width

---

## 🔜 Next Development Phase: WebLLM Integration

**Phase 4 Goal:** Replace AI generation placeholder with browser-based WebLLM

**Estimated Time:** 8-12 hours  
**Complexity:** High

**What You'll Build:**
1. `services/localLLMService.ts` - WebLLM initialization and inference
2. `components/ModelLoader.tsx` - Model download progress UI
3. Update `App.tsx` - Wire up actual AI generation
4. Add WebGPU compatibility detection

**When to Start Phase 4:**
- After Firebase deployment is working
- After testing authentication and quota system
- After you've verified the app is publicly accessible
- When you're ready to tackle browser-based AI (the fun part!)

---

## 📞 Troubleshooting

### "Firebase configuration error"
- Make sure you updated `authService.ts` with real Firebase credentials
- All placeholder values must be replaced

### "Google Sign-In not authorized"
- Check Firebase Console → Authentication → Sign-in method → Google is enabled
- Add your domain to authorized domains list

### "Firestore permission denied"
- Ensure Firestore is created in test mode (allows all reads/writes)
- Check browser console for specific error messages

### "Deploy fails"
- Verify GitHub secret `FIREBASE_SERVICE_ACCOUNT_RTS_LABS` is set
- Check GitHub Actions logs for specific error
- Try manual deploy first: `npm run deploy`

---

## 📚 Documentation References

- **Full Deployment Guide:** `DEPLOYMENT_CHECKLIST.md`
- **User Guide:** `USER_GUIDE.md`
- **Admin Documentation:** `admin_README.md`
- **Firebase Console:** https://console.firebase.google.com/project/rts-labs-f3981

---

**Current Status:** ✅ Ready for Firebase setup and deployment  
**Next Milestone:** Phase 4 - Browser-based AI with WebLLM  
**Expected Launch:** After Phase 7 (production hardening)

Good luck! 🚀
