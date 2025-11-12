import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { EmptyState } from '../../components/feed/EmptyState';
import { PostCard } from '../../components/feed/PostCard';
import { PostSkeleton } from '../../components/feed/PostSkeleton';
import { ThemedButton, ThemedText, ThemedView } from '../../components/primitives';
import { usePostsFeed } from '../../state/posts';
import { useAuth } from '../../state/auth/authContext';
import { theme } from '../../theme';
import { Post } from '../../services/posts/types';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const FeedScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentUser } = useAuth();
  const { posts, loading, error, loadMore, loadingMore, hasMore } = usePostsFeed();

  const handleCommentPress = useCallback(
    (postId: string) => {
      navigation.navigate('Comments', { postId });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Post }) => (
      <PostCard post={item} onCommentPress={handleCommentPress} />
    ),
    [handleCommentPress],
  );

  const footerComponent = useMemo(() => {
    if (loadingMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      );
    }

    if (hasMore) {
      return (
        <View style={styles.footerLoader}>
          <ThemedButton label="Load more" variant="secondary" onPress={loadMore} />
        </View>
      );
    }

    return null;
  }, [hasMore, loadMore, loadingMore]);

  const showInitialLoading = loading && posts.length === 0;

  // Extract unique authors for stories
  const storyUsers = useMemo(() => {
    const authors = new Map<string, string>();
    posts.forEach((post) => {
      if (!authors.has(post.authorId)) {
        authors.set(post.authorId, post.authorName);
      }
    });
    return Array.from(authors.entries()).map(([id, name]) => ({ id, name }));
  }, [posts]);

  const renderHeader = () => (
    <>
      <View style={styles.header}>
        <LinearGradient
          colors={[theme.colors.gradientPurple, theme.colors.gradientPink]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <ThemedText variant="heading" style={styles.headerTitle}>
            Framez
          </ThemedText>
          <Pressable>
            <Ionicons name="camera-outline" size={24} color={theme.colors.textPrimary} />
          </Pressable>
        </LinearGradient>
      </View>

      {storyUsers.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesContainer}
        >
          {currentUser && (
            <View style={styles.storyItem}>
              <LinearGradient
                colors={[theme.colors.gradientPurple, theme.colors.gradientPink]}
                style={styles.storyRing}
              >
                <View style={styles.storyAvatar}>
                  <ThemedText
                    variant="bodyStrong"
                    color="surface"
                    style={styles.storyAvatarText}
                  >
                    {currentUser.displayName?.slice(0, 1).toUpperCase() || 'Y'}
                  </ThemedText>
                </View>
              </LinearGradient>
              <ThemedText color="textMuted" style={styles.storyLabel}>
                You
              </ThemedText>
            </View>
          )}
          {storyUsers.slice(0, 5).map((user) => (
            <View key={user.id} style={styles.storyItem}>
              <LinearGradient
                colors={[theme.colors.gradientOrange, theme.colors.accentSunset]}
                style={styles.storyRing}
              >
                <View style={styles.storyAvatar}>
                  <ThemedText
                    variant="bodyStrong"
                    color="surface"
                    style={styles.storyAvatarText}
                  >
                    {user.name.slice(0, 1).toUpperCase()}
                  </ThemedText>
                </View>
              </LinearGradient>
              <ThemedText color="textMuted" style={styles.storyLabel}>
                {user.name.length > 8 ? `${user.name.slice(0, 8)}...` : user.name}
              </ThemedText>
            </View>
          ))}
        </ScrollView>
      )}
    </>
  );

  return (
    <ScreenContainer style={styles.container}>
      {showInitialLoading ? (
        <>
          {renderHeader()}
          <FeedSkeletonList />
        </>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={FeedEmptyState}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={() => {}}
              tintColor={theme.colors.primary}
            />
          }
          ListFooterComponent={footerComponent}
          showsVerticalScrollIndicator={false}
        />
      )}
      {error ? (
        <ThemedView backgroundColor="surface" style={styles.errorBanner}>
          <ThemedText color="error">{error}</ThemedText>
        </ThemedView>
      ) : null}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  headerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  storiesContainer: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  storyItem: {
    alignItems: 'center',
    gap: theme.spacing.xs,
    marginRight: theme.spacing.md,
  },
  storyRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.background,
  },
  storyAvatarText: {
    fontSize: 20,
    fontWeight: '600',
  },
  storyLabel: {
    fontSize: 12,
    maxWidth: 64,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: theme.spacing.xxxl,
  },
  footerLoader: {
    paddingVertical: theme.spacing.xl,
    alignItems: 'center',
  },
  skeletonList: {
    gap: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xl,
  },
  errorBanner: {
    marginTop: theme.spacing.lg,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.xl,
  },
});

function FeedSkeletonList() {
  return (
    <View style={[styles.listContent, styles.skeletonList]}>
      {Array.from({ length: 3 }).map((_, index) => (
        <PostSkeleton key={index} />
      ))}
    </View>
  );
}

function FeedEmptyState() {
  return (
    <EmptyState
      title="Your feed is warming up"
      message="Follow creators and share your first Framez story to spark the feed."
    />
  );
}
