import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText } from '../../components/primitives';
import { theme } from '../../theme';
import { AuthScreenProps } from './types';

export const ForgotPasswordScreen: React.FC<AuthScreenProps<'ForgotPassword'>> = ({
  navigation,
}) => {
  const [email, setEmail] = useState('');

  return (
    <ScreenContainer scrollable style={styles.container}>
      <ThemedText variant="heading" style={styles.heading}>
        Reset password
      </ThemedText>
      <ThemedText color="textSecondary">
        We’ll send you instructions to restore access and keep your memories secure.
      </ThemedText>

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Email</ThemedText>
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
            value={email}
          />
        </View>

        <ThemedButton label="Send reset link" onPress={() => {}} />
        <ThemedButton
          label="Back to login"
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
});
