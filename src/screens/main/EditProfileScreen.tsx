import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { updateProfile } from 'firebase/auth';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText, ThemedView } from '../../components/primitives';
import { useAuth } from '../../state/auth/authContext';
import { auth } from '../../services/firebase/auth';
import { theme } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const EditProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentUser } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!currentUser || !displayName.trim()) {
      Alert.alert('Error', 'Display name cannot be empty');
      return;
    }

    setSaving(true);
    try {
      await updateProfile(auth.currentUser!, {
        displayName: displayName.trim(),
      });
      Alert.alert('Success', 'Profile updated successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile. Please try again.');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenContainer scrollable style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.closeButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={28} color={theme.colors.textPrimary} />
        </Pressable>
        <ThemedText variant="heading" style={styles.headerTitle}>
          Edit Profile
        </ThemedText>
        <View style={styles.closeButton} />
      </View>

      <ThemedView backgroundColor="surface" style={styles.formCard}>
        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Display Name</ThemedText>
          <TextInput
            autoCapitalize="words"
            onChangeText={setDisplayName}
            placeholder="Your name"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
            value={displayName}
          />
        </View>

        <View style={styles.fieldGroup}>
          <ThemedText variant="bodyStrong">Email</ThemedText>
          <ThemedText color="textMuted" style={styles.readOnlyField}>
            {currentUser?.email}
          </ThemedText>
          <ThemedText color="textSecondary" variant="caption" style={styles.helperText}>
            Email cannot be changed
          </ThemedText>
        </View>
      </ThemedView>

      <ThemedButton
        label="Save Changes"
        onPress={handleSave}
        loading={saving}
        disabled={saving || !displayName.trim()}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
  },
  closeButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    padding: theme.spacing.lg,
    borderRadius: 16,
    gap: theme.spacing.lg,
  },
  fieldGroup: {
    gap: theme.spacing.sm,
  },
  input: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.border,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    color: theme.colors.textPrimary,
    fontSize: 16,
  },
  readOnlyField: {
    paddingVertical: theme.spacing.sm,
    fontSize: 16,
  },
  helperText: {
    marginTop: theme.spacing.xs,
  },
});
