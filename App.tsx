import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Poppins_600SemiBold,
  Poppins_500Medium,
} from '@expo-google-fonts/poppins';
import { Inter_400Regular, Inter_600SemiBold } from '@expo-google-fonts/inter';

import { RootNavigator } from './src/navigation/RootNavigator';
import { AuthProvider } from './src/state/auth/authContext';
import { ThemeProvider } from './src/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

const AppContent: React.FC = () => {
  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_500Medium,
    Inter_400Regular,
    Inter_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded]);

  useEffect(() => {
    // Log environment check
    console.log('Environment check:', {
      hasApiKey: !!process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
      hasProjectId: !!process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    });
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <RootNavigator />
    </>
  );
};

export default function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
