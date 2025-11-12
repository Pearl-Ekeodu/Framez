import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, View } from 'react-native';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText } from '../../components/primitives';
import { signUpWithEmailPassword } from '../../services/firebase/auth';
import { theme } from '../../theme';
import { AuthScreenProps } from './types';

export const SignupScreen: React.FC<AuthScreenProps<'Signup'>> = ({ navigation }) => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await signUpWithEmailPassword(email.trim(), password, displayName.trim());
      // Navigation will happen automatically via auth state change
      Alert.alert('Welcome!', 'Your Framez account has been created successfully.');
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Failed to create account. Please try again.';

      // Handle Firebase auth errors
      if (errorMessage.includes('email-already-in-use')) {
        setErrors({ email: 'This email is already registered. Please log in instead.' });
      } else if (errorMessage.includes('invalid-email')) {
        setErrors({ email: 'Please enter a valid email address.' });
      } else if (errorMessage.includes('weak-password')) {
        setErrors({
          password: 'Password is too weak. Please choose a stronger password.',
        });
      } else {
        Alert.alert('Sign Up Failed', errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable style={styles.container}>
      <ThemedText variant="heading" style={styles.heading}>
        Create your Framez home
      </ThemedText>
      <ThemedText color="textSecondary">
        Join the warm summer community and start sharing your brightest moments.
      </ThemedText>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Display name</ThemedText>
          <TextInput
            autoCapitalize="words"
            onChangeText={(text) => {
              setDisplayName(text);
              if (errors.displayName) {
                setErrors((prev) => ({ ...prev, displayName: '' }));
              }
            }}
            placeholder="Summer Dreamer"
            placeholderTextColor={theme.colors.textMuted}
            style={[styles.input, errors.displayName && styles.inputError]}
            value={displayName}
          />
          {errors.displayName && (
            <ThemedText color="error" variant="caption" style={styles.errorText}>
              {errors.displayName}
            </ThemedText>
          )}
        </View>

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
            placeholder="Minimum 8 characters"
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
          label="Sign Up"
          loading={loading}
          onPress={handleSignUp}
          disabled={loading}
        />
      </View>

      <View style={styles.footer}>
        <ThemedText color="textSecondary">Already part of the Framez family?</ThemedText>
        <ThemedButton
          label="Log In"
          variant="ghost"
          onPress={() => navigation.navigate('Login')}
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
