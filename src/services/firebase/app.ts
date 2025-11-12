import { initializeApp, getApps, FirebaseApp } from 'firebase/app';

import { firebaseConfig } from './config';

let firebaseApp: FirebaseApp;

export const getFirebaseApp = (): FirebaseApp => {
  if (!firebaseApp) {
    try {
      // Check if config is valid
      if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        console.error('Firebase configuration is missing required values');
        console.error('Config:', firebaseConfig);
        throw new Error(
          'Firebase configuration incomplete. Please check your .env file.',
        );
      }

      const apps = getApps();
      firebaseApp = apps.length ? apps[0] : initializeApp(firebaseConfig);
      console.log('Firebase initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Firebase:', error);
      throw error;
    }
  }

  return firebaseApp;
};

export const app = getFirebaseApp();
