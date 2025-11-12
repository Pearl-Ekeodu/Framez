import { Timestamp } from 'firebase/firestore';

import { AuthUser } from '../../state/auth/types';

export type PostCreateParams = {
  caption: string;
  author: AuthUser | null;
  image?: {
    uri: string;
    mimeType?: string;
  };
};

export type PostDocument = {
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  caption: string;
  imageUrl?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};

export type Post = Omit<PostDocument, 'createdAt' | 'updatedAt'> & {
  id: string;
  createdAt: Date;
  updatedAt: Date;
};

export type PostValidationError = {
  field: string;
  message: string;
};

export type PostValidationResult =
  | { valid: true }
  | { valid: false; errors: PostValidationError[] };
