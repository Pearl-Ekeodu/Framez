import { useCallback, useEffect, useMemo, useState } from 'react';
import { QueryDocumentSnapshot } from 'firebase/firestore';

import {
  fetchMoreFeedPosts,
  mapSnapshotToPosts,
  subscribeToRecentPosts,
} from '../../services/posts/postQueries';
import { Post, PostDocument } from '../../services/posts/types';

const DEFAULT_PAGE_SIZE = 20;

export const usePostsFeed = (pageSize: number = DEFAULT_PAGE_SIZE) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [cursor, setCursor] = useState<QueryDocumentSnapshot<PostDocument> | null>(null);

  useEffect(() => {
    setLoading(true);

    const unsubscribe = subscribeToRecentPosts(
      pageSize,
      (snapshot) => {
        const mapped = mapSnapshotToPosts(snapshot);
        setPosts(mapped);
        setCursor(snapshot.docs.length ? snapshot.docs[snapshot.docs.length - 1] : null);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [pageSize]);

  const loadMore = useCallback(async () => {
    if (!cursor || loadingMore) {
      return;
    }

    setLoadingMore(true);

    try {
      const snapshot = await fetchMoreFeedPosts(cursor, pageSize);
      if (!snapshot.empty) {
        const mapped = mapSnapshotToPosts(snapshot);

        setPosts((prev) => {
          const existing = new Set(prev.map((item) => item.id));
          const merged = [...prev];
          mapped.forEach((post) => {
            if (!existing.has(post.id)) {
              merged.push(post);
            }
          });
          return merged;
        });

        setCursor(snapshot.docs[snapshot.docs.length - 1]);
      } else {
        setCursor(null);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoadingMore(false);
    }
  }, [cursor, loadingMore, pageSize]);

  const hasMore = useMemo(() => Boolean(cursor), [cursor]);

  return {
    posts,
    loading,
    error,
    loadMore,
    loadingMore,
    hasMore,
  };
};
