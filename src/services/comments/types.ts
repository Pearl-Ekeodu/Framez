import { Timestamp } from 'firebase/firestore';

import { AuthUser } from '../../state/auth/types';

export type CommentCreateParams = {
  postId: string;
  text: string;
  author: AuthUser | null;
};

export type CommentDocument = {
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  text: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Comment = Omit<CommentDocument, 'createdAt' | 'updatedAt'> & {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};

export type LikeDocument = {
  postId: string;
  userId: string;
  createdAt: Timestamp;
};

export type PostLikeStats = {
  postId: string;
  likeCount: number;
  isLikedByCurrentUser: boolean;
};
