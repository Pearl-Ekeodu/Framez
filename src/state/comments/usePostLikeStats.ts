import { useEffect, useState } from 'react';

import { useAuth } from '../auth/authContext';
import { PostLikeStats } from '../../services/comments/types';
import { subscribeToPostLikeStats } from '../../services/comments/commentService';

export const usePostLikeStats = (postId: string) => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState<PostLikeStats>({
    postId,
    likeCount: 0,
    isLikedByCurrentUser: false,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!postId) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = subscribeToPostLikeStats(
      postId,
      currentUser?.uid,
      (updatedStats) => {
        setStats(updatedStats);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [postId, currentUser?.uid]);

  return { stats, loading, error };
};
