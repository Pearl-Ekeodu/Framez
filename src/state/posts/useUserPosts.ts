import { useEffect, useMemo, useState } from 'react';

import {
  mapSnapshotToPosts,
  subscribeToUserPosts,
} from '../../services/posts/postQueries';
import { Post } from '../../services/posts/types';

const DEFAULT_PAGE_SIZE = 20;

export const useUserPosts = (userId?: string, pageSize: number = DEFAULT_PAGE_SIZE) => {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [displayedCount, setDisplayedCount] = useState<number>(pageSize);

  useEffect(() => {
    if (!userId) {
      setAllPosts([]);
      setDisplayedCount(pageSize);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeToUserPosts(
      userId,
      (snapshot) => {
        const mapped = mapSnapshotToPosts(snapshot);
        // Sort client-side by createdAt descending (newest first)
        const sorted = mapped.sort(
          (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
        );
        setAllPosts(sorted);
        setDisplayedCount(pageSize);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [userId, pageSize]);

  const posts = useMemo(
    () => allPosts.slice(0, displayedCount),
    [allPosts, displayedCount],
  );

  const hasMore = useMemo(
    () => displayedCount < allPosts.length,
    [displayedCount, allPosts.length],
  );

  const loadMore = () => {
    if (hasMore) {
      setDisplayedCount((prev) => prev + pageSize);
    }
  };

  return {
    posts,
    loading,
    error,
    loadMore,
    loadingMore: false,
    hasMore,
  };
};
