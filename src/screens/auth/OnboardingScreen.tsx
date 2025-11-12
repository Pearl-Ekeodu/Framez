import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText } from '../../components/primitives';
import { theme } from '../../theme';
import { AuthScreenProps } from './types';

export const OnboardingScreen: React.FC<AuthScreenProps<'Onboarding'>> = ({
  navigation,
}) => {
  return (
    <ScreenContainer style={styles.container}>
      <Image
        accessibilityIgnoresInvertColors
        source={require('../../../assets/splash-icon.png')}
        style={styles.heroImage}
      />
      <ThemedText variant="heading" style={styles.heading}>
        Your summer stories, beautifully framed.
      </ThemedText>
      <ThemedText variant="body" color="textSecondary" style={styles.body}>
        Share vibrant snapshots, connect with friends, and keep the warmth of every
        adventure alive.
      </ThemedText>
      <ThemedButton
        label="Log In"
        onPress={() => navigation.navigate('Login')}
        style={styles.primaryCta}
      />
      <ThemedButton
        label="Create an account"
        variant="secondary"
        onPress={() => navigation.navigate('Signup')}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    gap: theme.spacing.xl,
  },
  heroImage: {
    alignSelf: 'center',
    height: 160,
    width: 160,
  },
  heading: {
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
  },
  primaryCta: {
    marginTop: theme.spacing.lg,
  },
});
