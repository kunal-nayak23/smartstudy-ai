// Runtime-initializable Firebase client helper
// - Does NOT read from build-time env (import.meta.env) to avoid using backend or Gemini keys.
// - Use `configureFirebase(config)` at app startup (e.g., from index.html or runtime config) to initialize.
// - If not configured, functions will NOT throw — they return null or rejected promises so the app can render.

import { initializeApp, getApps } from 'firebase/app';
import { getAuth as _getAuth } from 'firebase/auth';
import { getFirestore as _getFirestore } from 'firebase/firestore';

let app = null;
let auth = null;
let db = null;
let initialized = false;

export function configureFirebase(config) {
  if (!config || typeof config !== 'object') {
    console.warn('configureFirebase called with invalid config. Skipping initialization.');
    return false;
  }

  try {
    if (!getApps().length) {
      app = initializeApp(config);
      auth = _getAuth(app);
      db = _getFirestore(app);
      initialized = true;
      console.log('Firebase client initialized');
      return true;
    } else {
      // already initialized elsewhere
      initialized = true;
      return true;
    }
  } catch (err) {
    console.error('Failed to initialize Firebase client:', err.message || err);
    return false;
  }
}

export function isFirebaseInitialized() {
  return initialized;
}

export function getAuthInstance() {
  return auth;
}

export function getFirestoreInstance() {
  return db;
}

// Attempt a best-effort auto-init if runtime inject exists (e.g., window.__FIREBASE_CONFIG__)
try {
  if (typeof window !== 'undefined' && window.__FIREBASE_CONFIG__) {
    configureFirebase(window.__FIREBASE_CONFIG__);
  }
} catch (e) {
  // ignore — window may be undefined in SSR or tests
}

// Default exports for compatibility
export default { configureFirebase, isFirebaseInitialized, getAuthInstance, getFirestoreInstance };
