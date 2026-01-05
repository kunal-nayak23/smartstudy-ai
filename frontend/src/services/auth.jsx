import React, { createContext, useContext, useEffect, useState } from 'react';
import { getAuthInstance } from './firebaseClient';
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const authValue = useProvideAuth();
  return <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

function useProvideAuth() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    let unsub = () => {};
    const auth = getAuthInstance();
    if (!auth) {
      // Firebase not configured, ensure app still renders
      setUser(null);
      setToken(null);
      return () => {};
    }

    unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const idToken = await u.getIdToken();
        setToken(idToken);
      } else {
        setToken(null);
      }
    });
    return unsub;
  }, []);

  const auth = getAuthInstance();
  const notConfiguredError = new Error('Firebase not configured. Add your Firebase Web App config to `window.__FIREBASE_CONFIG__` in `index.html` or provide it from your hosting environment.');
  const signup = auth ? (email, password) => createUserWithEmailAndPassword(auth, email, password) : () => Promise.reject(notConfiguredError);
  const login = auth ? (email, password) => signInWithEmailAndPassword(auth, email, password) : () => Promise.reject(notConfiguredError);
  const logout = auth ? () => signOut(auth) : () => Promise.resolve();

  return { user, token, signup, login, logout };
}
