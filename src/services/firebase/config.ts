type FirebaseConfig = {
  apiKey: string;
  appId: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
};

const requiredEnvVars: (keyof FirebaseConfig)[] = [
  'apiKey',
  'appId',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
];

const envConfig: FirebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
};

requiredEnvVars.forEach((key) => {
  if (!envConfig[key]) {
    console.warn(`Firebase config missing value for ${key}`);
  }
});

export const firebaseConfig = envConfig;
