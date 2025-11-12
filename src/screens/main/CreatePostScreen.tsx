import React, { useCallback, useMemo, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText, ThemedView } from '../../components/primitives';
import { useCreatePost } from '../../services/posts/postService';
import { AuthenticationError, ValidationError } from '../../utils/errors';
import { LocalImage } from '../../utils/file';
import { theme } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CreatePostScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState<LocalImage | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});

  const createPost = useCreatePost();

  const hasErrors = useMemo(
    () => Object.values(fieldErrors).some((value) => Boolean(value)),
    [fieldErrors],
  );

  const handleSelectImage = useCallback(async () => {
    const permissions = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissions.granted) {
      Alert.alert(
        'Permission needed',
        'Please allow photo library access to upload an image.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
      selectionLimit: 1,
    });

    if (result.canceled) {
      return;
    }

    const asset = result.assets[0];
    setImage({
      uri: asset.uri,
      mimeType: asset.mimeType ?? undefined,
    });
    setFieldErrors((prev) => ({ ...prev, image: undefined }));
  }, []);

  const handleRemoveImage = useCallback(() => {
    setImage(undefined);
    setFieldErrors((prev) => ({ ...prev, image: undefined }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setSubmitting(true);
    setFieldErrors({});

    try {
      await createPost({
        caption,
        image,
      });

      // Post created successfully - navigate back to Feed
      setCaption('');
      setImage(undefined);
      navigation.goBack();
    } catch (error: unknown) {
      if (error instanceof ValidationError) {
        const errors = Object.fromEntries(
          (error.details ?? []).map((detail) => [detail.field, detail.message]),
        );
        setFieldErrors(errors);

        const firstMessage = error.details?.[0]?.message;
        if (firstMessage) {
          Alert.alert('Check your post', firstMessage);
        }
      } else if (error instanceof AuthenticationError) {
        Alert.alert('Sign in required', error.message);
      } else {
        Alert.alert(
          'Something went wrong',
          'We could not publish your Frame. Please try again.',
        );
        console.error(error);
      }
    } finally {
      setSubmitting(false);
    }
  }, [caption, image, createPost, navigation]);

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
          New Frame
        </ThemedText>
        <View style={styles.closeButton} />
      </View>
      <ThemedText color="textSecondary">
        Share a warm snapshot. Add a photo and your favorite words to bring the moment to
        life.
      </ThemedText>

      <ThemedView backgroundColor="surface" style={styles.uploadCard}>
        {image ? (
          <>
            <Image source={{ uri: image.uri }} style={styles.selectedImage} />
            <ThemedButton
              label="Remove image"
              variant="ghost"
              onPress={handleRemoveImage}
            />
          </>
        ) : (
          <>
            <Image
              source={require('../../../assets/icon.png')}
              style={styles.placeholderImage}
            />
            <ThemedButton
              label="Upload image"
              variant="secondary"
              onPress={handleSelectImage}
            />
          </>
        )}
        {fieldErrors.image ? (
          <ThemedText color="error" style={styles.errorText}>
            {fieldErrors.image}
          </ThemedText>
        ) : null}
      </ThemedView>

      <View style={styles.fieldGroup}>
        <View style={styles.captionHeader}>
          <ThemedText variant="bodyStrong">Caption</ThemedText>
          <ThemedText color="textMuted" variant="caption">
            {caption.trim().length}/400
          </ThemedText>
        </View>
        <TextInput
          multiline
          numberOfLines={4}
          onChangeText={setCaption}
          placeholder="Tell us about the sunshine..."
          placeholderTextColor={theme.colors.textMuted}
          style={styles.captionInput}
          value={caption}
        />
        {fieldErrors.caption ? (
          <ThemedText color="error" style={styles.errorText}>
            {fieldErrors.caption}
          </ThemedText>
        ) : null}
      </View>

      <ThemedButton
        label="Post to feed"
        loading={submitting}
        onPress={handleSubmit}
        disabled={submitting}
      />
      {hasErrors ? (
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            Alert.alert(
              'Validation details',
              Object.values(fieldErrors).filter(Boolean).join('\n'),
            )
          }
        >
          <ThemedText color="warning" variant="caption" style={styles.errorSummary}>
            Some details need attention. Tap to review.
          </ThemedText>
        </Pressable>
      ) : null}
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
  uploadCard: {
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.xxl,
  },
  selectedImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 24,
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 24,
    opacity: 0.4,
  },
  fieldGroup: {
    gap: theme.spacing.sm,
  },
  captionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  captionInput: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
    color: theme.colors.textPrimary,
    textAlignVertical: 'top',
  },
  errorText: {
    marginTop: 4,
  },
  errorSummary: {
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});
