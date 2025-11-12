import { getStorage, FirebaseStorage } from 'firebase/storage';

import { app } from './app';

let storage: FirebaseStorage;

export const getStorageBucket = (): FirebaseStorage => {
  if (!storage) {
    storage = getStorage(app);
  }

  return storage;
};
