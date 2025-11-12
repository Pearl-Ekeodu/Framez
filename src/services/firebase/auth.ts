import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';

import { app } from './app';

export const auth = getAuth(app);

export const onAuthStateChangedListener = (callback: (user: User | null) => void) =>
  onAuthStateChanged(auth, callback);

export const signInWithEmailPassword = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email, password);

export const signUpWithEmailPassword = async (
  email: string,
  password: string,
  displayName?: string,
) => {
  const credentials = await createUserWithEmailAndPassword(auth, email, password);

  if (displayName) {
    await updateProfile(credentials.user, { displayName });
  }

  return credentials;
};

export const signOutUser = () => signOut(auth);
