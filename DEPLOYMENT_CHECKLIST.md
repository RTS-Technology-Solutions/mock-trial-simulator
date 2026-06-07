# Mock Trial Simulator - Deployment Checklist

## 🎯 Migration Status: Phase 3 Complete (Firebase Auth)

### ✅ Completed Phases

#### Phase 1: Security Cleanup
- [x] Removed hardcoded access keys from `constants.ts`
- [x] Removed PII (personal emails, names)
- [x] Removed Gemini API integration from `vite.config.ts`
- [x] Updated `.gitignore` to prevent credential exposure

#### Phase 2: Firebase Infrastructure
- [x] Created `firebase.json` with hosting configuration
- [x] Added WebGPU CORS headers for SharedArrayBuffer support
- [x] Created `.firebaserc` with project targeting (rts-labs-f3981)
- [x] Updated `package.json` with Firebase dependencies
- [x] Added deploy scripts (`npm run deploy`, `npm run deploy:preview`)

#### Phase 3: Firebase Authentication
- [x] Created `services/authService.ts` with Google OAuth
- [x] Implemented daily quota system (10 generations/day)
- [x] Updated `types.ts` with User, UserQuota interfaces
- [x] Rebuilt `LoginScreen.tsx` with Google Sign-In button
- [x] Updated `Header.tsx` with Sign Out button and user photo
- [x] Updated `App.tsx` with Firebase auth state listener
- [x] Created `.github/workflows/deploy-prod.yml` for CI/CD

---

## 🚀 Deployment Steps

### Step 1: Firebase Console Configuration
**Required before deployment:**

1. **Get Firebase Web App Credentials**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select project: `rts-labs-f3981`
   - Go to Project Settings → Your apps
   - Find or create a Web App
   - Copy the `firebaseConfig` object

2. **Update `services/authService.ts`**
   Replace placeholder values with actual credentials:
   ```typescript
   const firebaseConfig = {
     apiKey: "AIzaSy...", // From Firebase Console
     authDomain: "rts-labs-f3981.firebaseapp.com",
     projectId: "rts-labs-f3981",
     storageBucket: "rts-labs-f3981.firebasestorage.app",
     messagingSenderId: "...", // From Firebase Console
     appId: "1:...:web:..." // From Firebase Console
   };
   ```

3. **Enable Google Authentication**
   - Firebase Console → Authentication → Sign-in method
   - Enable "Google" provider
   - Add authorized domain: `mock-trial.labs.rtsts.tech`

4. **Configure Firestore Database**
   - Firebase Console → Firestore Database
   - Create database (start in test mode, we'll add security rules later)
   - Database structure will be created automatically by authService

### Step 2: Firebase Hosting Target Setup
**Run these commands in the mock-trial-simulator directory:**

```bash
# Login to Firebase CLI
firebase login

# Link project
firebase use rts-labs-f3981

# Create hosting site
firebase hosting:sites:create mock-trial

# Apply hosting target
firebase target:apply hosting mock-trial mock-trial

# Verify setup
firebase target:list
```

### Step 3: DNS Configuration
**In your DNS provider (CloudFlare, etc.):**

Add CNAME record:
- Name: `mock-trial.labs.rtsts.tech`
- Target: `rts-labs-f3981.web.app` (or from Firebase Console)

**In Firebase Console:**
- Hosting → mock-trial site → Add custom domain
- Follow verification steps

### Step 4: GitHub Secrets Configuration
**Required for CI/CD deployment:**

1. Go to GitHub repository → Settings → Secrets and variables → Actions
2. Add secret: `FIREBASE_SERVICE_ACCOUNT_RTS_LABS`
   - Get value from: `firebase login:ci` or Firebase Console
3. `GITHUB_TOKEN` is automatically provided

### Step 5: Deploy to Production

**Option A: Manual Deployment**
```bash
cd mock-trial-simulator
npm install
npm run build
npm run deploy
```

**Option B: CI/CD Deployment (Recommended)**
```bash
git checkout -b prod
git add .
git commit -m "Deploy mock trial simulator v1.0"
git push origin prod
```
Deployment will trigger automatically on push to `prod` branch.

---

## ⏳ Remaining Implementation Phases

### Phase 4: Browser-Based LLM Integration (TODO)
**Replace Gemini API with WebLLM for zero-cost AI inference**

- [ ] Create `services/localLLMService.ts`
  - Initialize WebLLM with Phi-3-mini-4k-instruct model
  - Implement argument generation logic
  - Add WebGPU capability detection
  
- [ ] Create `components/ModelLoader.tsx`
  - Show model download progress (first-time ~2.2GB)
  - Cache model in IndexedDB for subsequent loads
  - Display initialization status
  
- [ ] Update `App.tsx` workflow:
  - Login → Disclaimer → Model Init → Generate
  - Show model loading UI before generation
  - Handle WebGPU not supported error
  
- [ ] Replace `handleGenerateArguments` placeholder:
  - Remove TODO comment
  - Call `generateMockTrialArguments()` from localLLMService
  - Pass case files, settings, user context

**Estimated Effort:** 8-12 hours  
**Complexity:** High (WebGPU, large model handling)

### Phase 5: RAG Knowledge Base (TODO)
**Add legal case law retrieval using Firestore + Transformers.js**

- [ ] Create `services/ragService.ts`
  - Initialize Transformers.js with all-MiniLM-L6-v2
  - Generate embeddings for case documents
  - Store embeddings in Firestore (collection: `legal_cases`)
  
- [ ] Create Firestore security rules:
  - Public read for `legal_cases` collection
  - Admin-only write for knowledge base updates
  
- [ ] Seed initial legal case database:
  - Upload 10-20 landmark cases with embeddings
  - Include case summaries, citations, key arguments
  
- [ ] Integrate RAG with LLM:
  - Retrieve relevant cases before argument generation
  - Include case citations in generated arguments
  - Display source cases in results

**Estimated Effort:** 6-10 hours  
**Complexity:** Medium-High (embedding generation, vector search)

### Phase 6: Argument Grading System (TODO)
**Implement educational feedback for law students**

- [ ] Create grading criteria:
  - Legal reasoning quality (1-10)
  - Citation accuracy (1-10)
  - Argument structure (1-10)
  - Persuasiveness (1-10)
  
- [ ] Add grading UI:
  - Show rubric breakdown
  - Highlight strengths/weaknesses
  - Provide improvement suggestions
  
- [ ] Store grades in Firestore:
  - Collection: `argument_grades`
  - Link to user, track progress over time
  - Generate analytics dashboard

**Estimated Effort:** 4-6 hours  
**Complexity:** Medium

### Phase 7: Production Hardening (TODO)
**Security, performance, and monitoring**

- [ ] Firestore Security Rules:
  - Implement per-user data isolation
  - Secure quota tracking
  - Prevent abuse patterns
  
- [ ] Error Handling:
  - Global error boundary component
  - User-friendly error messages
  - Automatic error reporting to Firestore
  
- [ ] Performance Optimization:
  - Code splitting for large models
  - Service Worker for offline support
  - Optimize bundle size (currently ~500KB)
  
- [ ] Monitoring:
  - Firebase Analytics integration
  - Track quota usage patterns
  - Monitor model load times
  - User feedback collection

**Estimated Effort:** 6-8 hours  
**Complexity:** Medium

### Phase 8: Testing & Documentation (TODO)
- [ ] Unit tests for services (authService, localLLMService)
- [ ] Integration tests for auth flow
- [ ] E2E tests for argument generation
- [ ] Update USER_GUIDE.md with new features
- [ ] Create ADMIN_README.md for maintenance

**Estimated Effort:** 4-6 hours  
**Complexity:** Low-Medium

---

## 📊 Current Architecture

### Tech Stack
- **Frontend:** React 19 + TypeScript + Vite
- **Authentication:** Firebase Auth (Google OAuth)
- **Database:** Firestore (user quotas, grades, cases)
- **AI Inference:** WebLLM (browser-based, zero-cost) - Coming in Phase 4
- **Embeddings:** Transformers.js (client-side) - Coming in Phase 5
- **Hosting:** Firebase Hosting (mock-trial.labs.rtsts.tech)
- **CI/CD:** GitHub Actions (deploy on `prod` branch push)

### Data Flow
1. **User Authentication:** Google Sign-In → Firebase Auth → Firestore user document
2. **Quota Management:** Check daily limit (10/day) → Allow/block generation
3. **PDF Processing:** Client-side PDF.js → Extract text → Store in memory
4. **AI Generation:** (Phase 4) Local LLM → Browser WebGPU inference
5. **RAG Retrieval:** (Phase 5) Query embeddings → Fetch relevant cases → Augment prompt
6. **Results Display:** Show arguments + citations + grade breakdown

### Security Model
- **Authentication:** Required for all features (Firebase Auth)
- **Authorization:** Per-user quota enforcement via Firestore
- **Data Privacy:** All AI computation happens in browser (no backend API calls)
- **Cost Control:** 10 generations/day limit prevents abuse

---

## 🔐 Security Considerations

### Current Security Status
- ✅ No hardcoded credentials in code
- ✅ Access control via Firebase Auth
- ✅ Daily quota system prevents abuse
- ⚠️ Firestore security rules need implementation (Phase 7)
- ⚠️ Input validation needs strengthening (Phase 7)

### Before Public Launch
1. **Implement Firestore Security Rules**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // User quotas - only readable/writable by owner
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
       
       // Legal cases - public read, admin write
       match /legal_cases/{caseId} {
         allow read: if request.auth != null;
         allow write: if request.auth.token.admin == true;
       }
       
       // Argument grades - only readable by owner
       match /argument_grades/{gradeId} {
         allow read: if request.auth != null && resource.data.userId == request.auth.uid;
         allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
       }
     }
   }
   ```

2. **Add Rate Limiting**
   - Firestore quota checks before each generation
   - Client-side request throttling
   - Monitor for abuse patterns

3. **Content Moderation**
   - Filter inappropriate input text
   - Monitor generated content quality
   - Add user reporting mechanism

---

## 📦 Dependencies Overview

### Production Dependencies
```json
{
  "@mlc-ai/web-llm": "^0.2.80",           // Browser LLM inference
  "@xenova/transformers": "^2.17.2",      // Client embeddings
  "firebase": "^10.14.0",                 // Auth + Firestore
  "pdfjs-dist": "^4.10.38",              // PDF processing
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

### Key Bundle Sizes (Estimated)
- Base app: ~200KB
- Firebase SDK: ~150KB
- PDF.js: ~500KB
- WebLLM (lazy loaded): ~2.2GB model download (one-time)
- Transformers.js embeddings: ~90MB (one-time)

**Total initial load:** ~850KB (excluding AI models)  
**First-time AI setup:** ~2.3GB (cached in IndexedDB)

---

## 🧪 Testing Strategy

### Manual Testing Checklist
- [ ] Google Sign-In flow works
- [ ] Quota system enforces 10/day limit
- [ ] Quota resets at midnight UTC
- [ ] PDF upload and text extraction
- [ ] Settings panel saves preferences
- [ ] Disclaimer modal appears on first visit
- [ ] Sign out clears auth state
- [ ] Responsive design on mobile/tablet

### Browser Compatibility
- ✅ Chrome/Edge (Recommended - WebGPU support)
- ✅ Firefox (WebGPU experimental)
- ❌ Safari (WebGPU not yet supported)

**Note:** WebGPU requirement means Safari users cannot use AI features until Safari adds WebGPU support. Consider adding fallback CPU inference or WebGL backend for Phase 7.

---

## 📞 Support & Troubleshooting

### Common Issues

**Issue: "Failed to sign in"**
- Verify Firebase Auth is enabled in console
- Check authorized domains include localhost and production domain
- Ensure firebaseConfig values are correct

**Issue: "Quota exceeded"**
- Check Firestore for user document with quota data
- Verify `lastReset` timestamp is updating correctly
- Test quota reset logic at midnight UTC

**Issue: "Firebase configuration error"**
- Double-check all firebaseConfig values from console
- Ensure project ID matches .firebaserc (rts-labs-f3981)

**Issue: "Build fails"**
- Run `npm install` to ensure dependencies are current
- Check TypeScript compilation: `npx tsc --noEmit`
- Verify Vite config includes WebLLM optimizations

---

## 📈 Next Steps

1. **Complete Firebase Setup** (Steps 1-4 above)
2. **Test Deployment** (Manual deploy to verify hosting)
3. **Implement Phase 4** (WebLLM integration for AI generation)
4. **Add RAG System** (Phase 5 - Legal case knowledge base)
5. **Launch Beta** (Invite law students for feedback)
6. **Implement Grading** (Phase 6 - Educational feedback system)
7. **Production Hardening** (Phase 7 - Security & performance)
8. **Public Launch** 🚀

---

**Document Version:** 1.0  
**Last Updated:** 2025  
**Maintained By:** RTS Technology & Solutions LLC
