import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '../primitives';
import { Post } from '../../services/posts/types';
import { usePostLikeStats } from '../../state/comments';
import { useToggleLike } from '../../services/comments/commentService';
import { theme } from '../../theme';

type PostCardProps = {
  post: Post;
  onCommentPress?: (postId: string) => void;
};

export const PostCard: React.FC<PostCardProps> = ({ post, onCommentPress }) => {
  const { stats, loading: statsLoading } = usePostLikeStats(post.id);
  const toggleLike = useToggleLike();
  const [liking, setLiking] = useState(false);

  const handleLikePress = async () => {
    if (liking || statsLoading) {
      return;
    }

    setLiking(true);
    try {
      await toggleLike(post.id);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    } finally {
      setLiking(false);
    }
  };

  const formatTime = () => {
    const now = new Date();
    const diff = now.getTime() - post.createdAt.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    return post.createdAt.toLocaleDateString();
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <ThemedText variant="bodyStrong" color="surface" style={styles.avatarText}>
              {post.authorName.slice(0, 1).toUpperCase()}
            </ThemedText>
          </View>
        </View>
        <View style={styles.meta}>
          <ThemedText variant="bodyStrong" style={styles.authorName}>
            {post.authorName}
          </ThemedText>
          <ThemedText color="textMuted" style={styles.timestamp}>
            {formatTime()}
          </ThemedText>
        </View>
        <Pressable style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={20} color={theme.colors.textMuted} />
        </Pressable>
      </View>

      {post.imageUrl ? (
        <Image source={{ uri: post.imageUrl }} style={styles.photo} resizeMode="cover" />
      ) : (
        <View style={styles.photoPlaceholder}>
          <ThemedText color="textMuted">No image</ThemedText>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.actions}>
          <Pressable
            onPress={handleLikePress}
            disabled={liking || statsLoading}
            style={styles.actionButton}
          >
            <Ionicons
              name={stats.isLikedByCurrentUser ? 'heart' : 'heart-outline'}
              size={26}
              color={
                stats.isLikedByCurrentUser ? theme.colors.error : theme.colors.textPrimary
              }
            />
          </Pressable>

          {onCommentPress && (
            <Pressable
              onPress={() => onCommentPress(post.id)}
              style={styles.actionButton}
            >
              <Ionicons
                name="chatbubble-outline"
                size={26}
                color={theme.colors.textPrimary}
              />
            </Pressable>
          )}

          <Pressable style={styles.actionButton}>
            <Ionicons
              name="paper-plane-outline"
              size={26}
              color={theme.colors.textPrimary}
            />
          </Pressable>

          <View style={styles.spacer} />

          <Pressable style={styles.actionButton}>
            <Ionicons
              name="bookmark-outline"
              size={26}
              color={theme.colors.textPrimary}
            />
          </Pressable>
        </View>

        {stats.likeCount > 0 && (
          <ThemedText variant="bodyStrong" style={styles.likesCount}>
            {stats.likeCount} {stats.likeCount === 1 ? 'like' : 'likes'}
          </ThemedText>
        )}

        <View style={styles.captionContainer}>
          <ThemedText variant="bodyStrong" style={styles.captionAuthor}>
            {post.authorName}
          </ThemedText>
          <ThemedText style={styles.caption}> {post.caption}</ThemedText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    padding: 1.5,
    backgroundColor: theme.colors.gradientPurple,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    flex: 1,
    gap: 2,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  timestamp: {
    fontSize: 12,
  },
  moreButton: {
    padding: theme.spacing.xs,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.background,
  },
  photoPlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  actionButton: {
    padding: theme.spacing.xs,
  },
  spacer: {
    flex: 1,
  },
  likesCount: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  captionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  captionAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textPrimary,
    flex: 1,
  },
});
