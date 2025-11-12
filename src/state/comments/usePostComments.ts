import { useEffect, useState } from 'react';

import { Comment } from '../../services/comments/types';
import { subscribeToPostComments } from '../../services/comments/commentService';

export const usePostComments = (postId: string) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!postId) {
      setComments([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe = subscribeToPostComments(
      postId,
      (updatedComments) => {
        setComments(updatedComments);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [postId]);

  return { comments, loading, error };
};
