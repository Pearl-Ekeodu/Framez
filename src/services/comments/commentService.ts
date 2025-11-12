import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import { QuerySnapshot } from 'firebase/firestore';

import { useAuth } from '../../state/auth/authContext';
import { AuthenticationError, ValidationError } from '../../utils/errors';
import { getFirestoreDb } from '../firebase/firestore';
import {
  Comment,
  CommentCreateParams,
  CommentDocument,
  LikeDocument,
  PostLikeStats,
} from './types';

const COMMENTS_COLLECTION = 'comments';
const LIKES_COLLECTION = 'likes';

const mapCommentDocument = (id: string, data: CommentDocument): Comment => {
  // Handle null Timestamps (can happen with serverTimestamp during initial save)
  const createdAt = data.createdAt?.toDate() || new Date();
  const updatedAt = data.updatedAt?.toDate() || new Date();

  return {
    id,
    postId: data.postId,
    authorId: data.authorId,
    authorName: data.authorName,
    authorAvatar: data.authorAvatar,
    text: data.text,
    createdAt,
    updatedAt,
  };
};

export const createComment = async (params: CommentCreateParams): Promise<Comment> => {
  const { postId, text, author } = params;

  if (!author) {
    throw new AuthenticationError('You must be signed in to comment.');
  }

  const trimmedText = text.trim();

  if (trimmedText.length === 0) {
    throw new ValidationError('Comment cannot be empty.', []);
  }

  if (trimmedText.length > 500) {
    throw new ValidationError('Comment cannot exceed 500 characters.', []);
  }

  const db = getFirestoreDb();
  const now = Timestamp.fromDate(new Date());

  // Build comment data, omitting undefined fields (Firestore doesn't accept undefined)
  const commentData: Partial<CommentDocument> = {
    postId,
    authorId: author.uid,
    authorName: author.displayName || 'Anonymous',
    text: trimmedText,
    createdAt: now,
    updatedAt: now,
  };

  // Only add optional fields if they have values
  if (author.photoURL) {
    commentData.authorAvatar = author.photoURL;
  }

  // Prepare data for Firestore (remove undefined values)
  const dataToSave: Record<string, unknown> = {
    postId: commentData.postId!,
    authorId: commentData.authorId!,
    authorName: commentData.authorName!,
    text: commentData.text!,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  // Add optional fields only if they exist
  if (commentData.authorAvatar) {
    dataToSave.authorAvatar = commentData.authorAvatar;
  }

  const docRef = await addDoc(collection(db, COMMENTS_COLLECTION), dataToSave);

  // Reconstruct commentData for return (with all fields)
  const fullCommentData: CommentDocument = {
    postId: commentData.postId!,
    authorId: commentData.authorId!,
    authorName: commentData.authorName!,
    text: commentData.text!,
    authorAvatar: commentData.authorAvatar,
    createdAt: now,
    updatedAt: now,
  };

  return mapCommentDocument(docRef.id, fullCommentData);
};

export const subscribeToPostComments = (
  postId: string,
  onSnapshotSuccess: (comments: Comment[]) => void,
  onSnapshotError: (error: Error) => void,
) => {
  const db = getFirestoreDb();
  const commentsQuery = query(
    collection(db, COMMENTS_COLLECTION),
    where('postId', '==', postId),
  );

  return onSnapshot(
    commentsQuery,
    (snapshot: QuerySnapshot) => {
      const comments: Comment[] = [];
      snapshot.forEach((docSnapshot) => {
        const data = docSnapshot.data() as CommentDocument;
        // Ensure timestamps exist (fallback to current time if null)
        if (!data.createdAt) {
          data.createdAt = Timestamp.now();
        }
        if (!data.updatedAt) {
          data.updatedAt = Timestamp.now();
        }
        comments.push(mapCommentDocument(docSnapshot.id, data));
      });
      comments.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      onSnapshotSuccess(comments);
    },
    (error) => {
      onSnapshotError(error as Error);
    },
  );
};

export const togglePostLike = async (
  postId: string,
  userId: string,
): Promise<boolean> => {
  const db = getFirestoreDb();
  const likeQuery = query(
    collection(db, LIKES_COLLECTION),
    where('postId', '==', postId),
    where('userId', '==', userId),
  );

  const existingLikes = await getDocs(likeQuery);

  if (!existingLikes.empty) {
    const likeDoc = existingLikes.docs[0];
    await deleteDoc(doc(db, LIKES_COLLECTION, likeDoc.id));
    return false;
  }

  await addDoc(collection(db, LIKES_COLLECTION), {
    postId,
    userId,
    createdAt: serverTimestamp(),
  });

  return true;
};

export const subscribeToPostLikeStats = (
  postId: string,
  currentUserId: string | undefined,
  onSnapshotSuccess: (stats: PostLikeStats) => void,
  onSnapshotError: (error: Error) => void,
) => {
  const db = getFirestoreDb();
  const likesQuery = query(
    collection(db, LIKES_COLLECTION),
    where('postId', '==', postId),
  );

  return onSnapshot(
    likesQuery,
    (snapshot: QuerySnapshot) => {
      const likes = snapshot.docs.map(
        (docSnapshot) => docSnapshot.data() as LikeDocument,
      );
      const likeCount = likes.length;
      const isLikedByCurrentUser =
        currentUserId !== undefined &&
        likes.some((like) => like.userId === currentUserId);

      onSnapshotSuccess({
        postId,
        likeCount,
        isLikedByCurrentUser,
      });
    },
    (error) => {
      onSnapshotError(error as Error);
    },
  );
};

export const useCreateComment = () => {
  const { currentUser } = useAuth();

  return async (postId: string, text: string): Promise<Comment> => {
    return createComment({
      postId,
      text,
      author: currentUser,
    });
  };
};

export const useToggleLike = () => {
  const { currentUser } = useAuth();

  return async (postId: string): Promise<boolean> => {
    if (!currentUser) {
      throw new AuthenticationError('You must be signed in to like posts.');
    }

    return togglePostLike(postId, currentUser.uid);
  };
};
