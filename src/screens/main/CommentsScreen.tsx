import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { ThemedButton, ThemedText } from '../../components/primitives';
import { usePostComments } from '../../state/comments';
import { useCreateComment } from '../../services/comments/commentService';
import { theme } from '../../theme';
import { RootStackParamList } from '../../navigation/types';

type CommentsScreenProps = NativeStackScreenProps<RootStackParamList, 'Comments'>;

export const CommentsScreen: React.FC<CommentsScreenProps> = ({ route, navigation }) => {
  const { postId } = route.params;
  const { comments, loading, error } = usePostComments(postId);
  const createComment = useCreateComment();
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const trimmed = commentText.trim();
    if (!trimmed || submitting) {
      return;
    }

    setSubmitting(true);
    try {
      await createComment(postId, trimmed);
      setCommentText('');
      // Auto-close after successful comment (Instagram-like behavior)
      setTimeout(() => {
        navigation.goBack();
      }, 300);
    } catch (err) {
      console.error('Failed to create comment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const renderComment = ({ item }: { item: (typeof comments)[number] }) => (
    <View style={styles.commentItem}>
      <View style={styles.commentAvatar}>
        <ThemedText variant="bodyStrong" color="surface">
          {item.authorName.slice(0, 1).toUpperCase()}
        </ThemedText>
      </View>
      <View style={styles.commentContent}>
        <View style={styles.commentHeader}>
          <ThemedText variant="bodyStrong">{item.authorName}</ThemedText>
          <ThemedText color="textMuted" style={styles.commentTime}>
            {item.createdAt.toLocaleString(undefined, {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </ThemedText>
        </View>
        <ThemedText style={styles.commentText}>{item.text}</ThemedText>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScreenContainer style={styles.screenContainer}>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.closeButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close" size={28} color={theme.colors.textPrimary} />
          </Pressable>
          <ThemedText variant="heading" style={styles.headerTitle}>
            Comments
          </ThemedText>
          <View style={styles.closeButton} />
        </View>

        {loading && comments.length === 0 ? (
          <View style={styles.centerContent}>
            <ActivityIndicator color={theme.colors.primary} />
          </View>
        ) : error ? (
          <View style={styles.centerContent}>
            <ThemedText color="error">{error}</ThemedText>
          </View>
        ) : (
          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            renderItem={renderComment}
            contentContainerStyle={styles.commentsList}
            ListEmptyComponent={
              <View style={styles.centerContent}>
                <ThemedText color="textSecondary">
                  No comments yet. Be the first!
                </ThemedText>
              </View>
            }
          />
        )}

        <View style={styles.inputContainer}>
          <TextInput
            multiline
            placeholder="Add a comment..."
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
            value={commentText}
            onChangeText={setCommentText}
            maxLength={500}
          />
          <ThemedButton
            label="Post"
            onPress={handleSubmit}
            loading={submitting}
            disabled={!commentText.trim() || submitting}
            style={styles.submitButton}
          />
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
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
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  commentsList: {
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  commentItem: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.accentSunrise,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commentContent: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  commentTime: {
    fontSize: theme.typography.sizes.sm,
  },
  commentText: {
    fontSize: theme.typography.sizes.md,
    lineHeight: theme.typography.sizes.md * 1.5,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    color: theme.colors.textPrimary,
    maxHeight: 100,
  },
  submitButton: {
    minWidth: 80,
  },
});
