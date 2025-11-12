import { getFirestore, Firestore } from 'firebase/firestore';

import { app } from './app';

let firestore: Firestore;

export const getFirestoreDb = (): Firestore => {
  if (!firestore) {
    firestore = getFirestore(app);
  }

  return firestore;
};
