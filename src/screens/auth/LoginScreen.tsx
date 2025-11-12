import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText } from '../../components/primitives';
import { signInWithEmailPassword } from '../../services/firebase/auth';
import { theme } from '../../theme';
import { AuthScreenProps } from './types';

export const LoginScreen: React.FC<AuthScreenProps<'Login'>> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleLogin = async () => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await signInWithEmailPassword(email.trim(), password);
      // Navigation will happen automatically via auth state change
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to sign in. Please try again.';

      // Handle Firebase auth errors
      if (
        errorMessage.includes('user-not-found') ||
        errorMessage.includes('wrong-password')
      ) {
        setErrors({ password: 'Invalid email or password. Please try again.' });
      } else if (errorMessage.includes('invalid-email')) {
        setErrors({ email: 'Please enter a valid email address.' });
      } else if (errorMessage.includes('too-many-requests')) {
        Alert.alert('Too Many Attempts', 'Please wait a moment before trying again.');
      } else {
        Alert.alert('Sign In Failed', errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable style={styles.container}>
      <ThemedText variant="heading" style={styles.heading}>
        Welcome back
      </ThemedText>
      <ThemedText color="textSecondary">
        Dive into the Framez feed and reconnect with your summer circle.
      </ThemedText>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Email</ThemedText>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: '' }));
              }
            }}
            placeholder="you@example.com"
            placeholderTextColor={theme.colors.textMuted}
            style={[styles.input, errors.email && styles.inputError]}
            value={email}
          />
          {errors.email && (
            <ThemedText color="error" variant="caption" style={styles.errorText}>
              {errors.email}
            </ThemedText>
          )}
        </View>

        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Password</ThemedText>
          <TextInput
            autoCapitalize="none"
            secureTextEntry
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: '' }));
              }
            }}
            placeholder="Your secure password"
            placeholderTextColor={theme.colors.textMuted}
            style={[styles.input, errors.password && styles.inputError]}
            value={password}
          />
          {errors.password && (
            <ThemedText color="error" variant="caption" style={styles.errorText}>
              {errors.password}
            </ThemedText>
          )}
        </View>

        <ThemedButton
          label="Log In"
          loading={loading}
          onPress={handleLogin}
          disabled={loading}
        />

        <ThemedButton
          label="Forgot password?"
          variant="ghost"
          onPress={() => navigation.navigate('ForgotPassword')}
        />
      </View>

      <View style={styles.footer}>
        <ThemedText color="textSecondary">New to Framez?</ThemedText>
        <ThemedButton
          label="Create an account"
          variant="secondary"
          onPress={() => navigation.navigate('Signup')}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xl,
  },
  heading: {
    marginBottom: theme.spacing.xs,
  },
  form: {
    gap: theme.spacing.lg,
  },
  fieldGroup: {
    gap: theme.spacing.sm,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md + 2,
    color: theme.colors.textPrimary,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    marginTop: theme.spacing.xs,
  },
  footer: {
    gap: theme.spacing.sm,
    alignItems: 'center',
  },
});
