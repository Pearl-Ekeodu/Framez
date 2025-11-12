import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedView } from '../primitives';
import { theme } from '../../theme';

export const PostSkeleton: React.FC = () => {
  return (
    <ThemedView backgroundColor="surface" style={styles.card}>
      <View style={[styles.shimmer, styles.avatar]} />
      <View style={styles.metaRow}>
        <View style={[styles.shimmer, styles.metaLine]} />
        <View style={[styles.shimmer, styles.metaSubline]} />
      </View>
      <View style={[styles.shimmer, styles.captionLine]} />
      <View style={[styles.shimmer, styles.captionSubline]} />
      <View style={[styles.shimmer, styles.image]} />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
  },
  shimmer: {
    backgroundColor: theme.colors.surfaceMuted,
    borderRadius: 16,
  },
  avatar: {
    width: 48,
    height: 48,
  },
  metaRow: {
    gap: 8,
  },
  metaLine: {
    height: 12,
    width: '40%',
  },
  metaSubline: {
    height: 10,
    width: '25%',
  },
  captionLine: {
    height: 12,
    width: '90%',
  },
  captionSubline: {
    height: 12,
    width: '70%',
  },
  image: {
    height: 240,
    borderRadius: 24,
  },
});
