import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';

import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { EmptyState } from '../../components/feed/EmptyState';
import { PostSkeleton } from '../../components/feed/PostSkeleton';
import { ThemedButton, ThemedText, ThemedView } from '../../components/primitives';
import { useAuth } from '../../state/auth/authContext';
import { useUserPosts } from '../../state/posts';
import { theme } from '../../theme';
import { Post } from '../../services/posts/types';
import { AuthUser } from '../../state/auth/types';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentUser, signOut } = useAuth();
  const { posts, loading, error, loadMore, loadingMore, hasMore } = useUserPosts(
    currentUser?.uid,
  );

  const headerComponent = useMemo(
    () => (
      <ProfileHeader
        user={currentUser}
        isLoading={loading}
        postsCount={posts.length}
        onSignOut={signOut}
        onEditProfile={() => navigation.navigate('EditProfile')}
      />
    ),
    [currentUser, loading, posts.length, signOut, navigation],
  );

  const renderItem = useCallback(({ item, index }: { item: Post; index: number }) => {
    const isLastInRow = (index + 1) % 3 === 0;
    return (
      <View style={[styles.gridItem, !isLastInRow && styles.gridItemMargin]}>
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.gridImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.gridPlaceholder}>
            <ThemedText color="textMuted" variant="caption">
              {item.caption.slice(0, 20)}...
            </ThemedText>
          </View>
        )}
      </View>
    );
  }, []);

  const footerComponent = useMemo(() => {
    if (loadingMore) {
      return <ActivityIndicator color={theme.colors.primary} />;
    }

    if (hasMore) {
      return <ThemedButton label="Load more" variant="secondary" onPress={loadMore} />;
    }

    return null;
  }, [hasMore, loadMore, loadingMore]);

  const showInitialLoading = loading && posts.length === 0;

  return (
    <ScreenContainer style={styles.container}>
      <FlatList
        data={showInitialLoading ? [] : posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.feedList}
        ListHeaderComponent={headerComponent}
        renderItem={showInitialLoading ? undefined : renderItem}
        numColumns={3}
        columnWrapperStyle={styles.gridRow}
        ListEmptyComponent={showInitialLoading ? ProfileSkeletonList : ProfileEmptyState}
        ListFooterComponent={footerComponent}
        showsVerticalScrollIndicator={false}
      />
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
  },
  feedList: {
    paddingBottom: theme.spacing.xxxl,
  },
  gridRow: {
    justifyContent: 'flex-start',
    marginBottom: 2,
  },
  gridItem: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: '33.33%',
    backgroundColor: theme.colors.surface,
  },
  gridItemMargin: {
    marginRight: 2,
  },
  gridImage: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
  },
  gridPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.sm,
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
  profileHeader: {
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
  },
  avatarSection: {
    marginRight: theme.spacing.xl,
  },
  avatarRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  avatarFallback: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackInitial: {
    fontSize: 32,
    fontWeight: '600',
  },
  statsSection: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: theme.spacing.sm,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    marginTop: 4,
  },
  profileInfo: {
    marginBottom: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  profileName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  profileBio: {
    fontSize: 14,
  },
  profileActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  editButton: {
    flex: 1,
  },
});

type ProfileHeaderProps = {
  user: AuthUser | null;
  postsCount: number;
  onSignOut: () => void;
  onEditProfile: () => void;
  isLoading: boolean;
};

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  postsCount,
  onSignOut,
  onEditProfile,
  isLoading,
}) => {
  const displayName = user?.displayName || 'Summer Lover';
  const email = user?.email || 'summer@framez.app';
  const initial = displayName.slice(0, 1).toUpperCase();

  return (
    <View style={styles.profileHeader}>
      <View style={styles.profileTop}>
        <View style={styles.avatarSection}>
          <LinearGradient
            colors={[theme.colors.gradientPurple, theme.colors.gradientPink]}
            style={styles.avatarRing}
          >
            {user?.photoURL ? (
              <Image source={{ uri: user.photoURL }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarFallback}>
                <ThemedText
                  variant="heading"
                  color="surface"
                  style={styles.fallbackInitial}
                >
                  {initial}
                </ThemedText>
              </View>
            )}
          </LinearGradient>
        </View>
        <View style={styles.statsSection}>
          <StatBlock label="Posts" value={isLoading ? '…' : postsCount.toString()} />
          <StatBlock label="Followers" value="128" />
          <StatBlock label="Following" value="54" />
        </View>
      </View>

      <View style={styles.profileInfo}>
        <ThemedText variant="bodyStrong" style={styles.profileName}>
          {displayName}
        </ThemedText>
        <ThemedText color="textMuted" style={styles.profileBio}>
          {email}
        </ThemedText>
      </View>

      <View style={styles.profileActions}>
        <ThemedButton
          label="Edit profile"
          variant="secondary"
          onPress={onEditProfile}
          style={styles.editButton}
        />
        <ThemedButton label="Log out" variant="ghost" onPress={onSignOut} />
      </View>
    </View>
  );
};

const StatBlock: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.statItem}>
    <ThemedText variant="subheading">{value}</ThemedText>
    <ThemedText color="textSecondary" variant="caption" style={styles.statLabel}>
      {label}
    </ThemedText>
  </View>
);

function ProfileSkeletonList() {
  return (
    <View style={[styles.feedList, styles.skeletonList]}>
      {Array.from({ length: 3 }).map((_, index) => (
        <PostSkeleton key={index} />
      ))}
    </View>
  );
}

function ProfileEmptyState() {
  return (
    <EmptyState
      title="No stories yet"
      message="Capture your first memory and share it with your circle."
    />
  );
}
