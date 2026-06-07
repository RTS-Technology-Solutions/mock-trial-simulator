import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, User } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, updateDoc, Timestamp } from 'firebase/firestore';

// Firebase configuration for RTS Labs project
// TODO: Replace with actual Firebase Web App credentials from Firebase Console
// Project: rts-labs-f3981
// These values are safe to expose in client code (not secrets)
const firebaseConfig = {
  apiKey: "AIzaSy_PLACEHOLDER_GET_FROM_FIREBASE_CONSOLE",
  authDomain: "rts-labs-f3981.firebaseapp.com",
  projectId: "rts-labs-f3981",
  storageBucket: "rts-labs-f3981.firebasestorage.app",
  messagingSenderId: "PLACEHOLDER_GET_FROM_CONSOLE",
  appId: "1:PLACEHOLDER:web:PLACEHOLDER_GET_FROM_CONSOLE"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Configure Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  
  // Check/create user document in Firestore
  const userRef = doc(db, 'users', result.user.uid);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    // Create new user document with default quota
    await setDoc(userRef, {
      email: result.user.email,
      displayName: result.user.displayName,
      photoURL: result.user.photoURL,
      createdAt: Timestamp.now(),
      usageQuota: {
        dailyGenerations: 0,
        lastReset: Timestamp.now(),
        maxDailyGenerations: 10
      }
    });
  }
  
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function checkQuota(userId: string): Promise<{ allowed: boolean; remaining: number }> {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    return { allowed: false, remaining: 0 };
  }
  
  const userData = userSnap.data();
  const quota = userData.usageQuota;
  
  // Check if need to reset (new day)
  const now = new Date();
  const lastReset = quota.lastReset.toDate();
  const isNewDay = now.toDateString() !== lastReset.toDateString();
  
  if (isNewDay) {
    // Reset quota for new day
    await updateDoc(userRef, {
      'usageQuota.dailyGenerations': 0,
      'usageQuota.lastReset': Timestamp.now()
    });
    return { allowed: true, remaining: quota.maxDailyGenerations };
  }
  
  const remaining = quota.maxDailyGenerations - quota.dailyGenerations;
  return {
    allowed: remaining > 0,
    remaining
  };
}

export async function incrementUsage(userId: string): Promise<void> {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) {
    throw new Error('User not found');
  }
  
  const userData = userSnap.data();
  await updateDoc(userRef, {
    'usageQuota.dailyGenerations': userData.usageQuota.dailyGenerations + 1
  });
}
