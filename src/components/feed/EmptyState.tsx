import React from 'react';
import { StyleSheet } from 'react-native';

import { ThemedText, ThemedView } from '../primitives';
import { theme } from '../../theme';

type EmptyStateProps = {
  title: string;
  message: string;
};

export const EmptyState: React.FC<EmptyStateProps> = ({ title, message }) => (
  <ThemedView backgroundColor="surface" style={styles.container}>
    <ThemedText variant="subheading">{title}</ThemedText>
    <ThemedText color="textSecondary" style={styles.message}>
      {message}
    </ThemedText>
  </ThemedView>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
  message: {
    textAlign: 'center',
  },
});
