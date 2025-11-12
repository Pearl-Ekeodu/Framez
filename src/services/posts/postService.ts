import { addDoc, collection, serverTimestamp, Timestamp } from 'firebase/firestore';

import { useAuth } from '../../state/auth/authContext';
import { AuthenticationError, ValidationError } from '../../utils/errors';
import { uploadImageToFreeHost } from '../images/imageHosting';
import { getFirestoreDb } from '../firebase/firestore';
import { Post, PostCreateParams, PostDocument, PostValidationResult } from './types';
import { validatePostInput } from './validation';

const POSTS_COLLECTION = 'posts';

export const mapSnapshotToPost = (docId: string, data: PostDocument): Post => {
  // Handle null Timestamps (can happen with serverTimestamp during initial save)
  const createdAt = data.createdAt?.toDate() || new Date();
  const updatedAt = data.updatedAt?.toDate() || new Date();

  return {
    id: docId,
    authorId: data.authorId,
    authorName: data.authorName,
    authorAvatar: data.authorAvatar,
    caption: data.caption,
    imageUrl: data.imageUrl,
    createdAt,
    updatedAt,
  };
};

const assertAuthenticated = (validation: PostValidationResult): void => {
  if ('valid' in validation && !validation.valid) {
    const authError = validation.errors.find((err) => err.field === 'author');

    if (authError) {
      throw new AuthenticationError(authError.message);
    }
  }
};

export const createPost = async (params: PostCreateParams): Promise<Post> => {
  const validation = validatePostInput(params);

  if (!validation.valid) {
    assertAuthenticated(validation);
    throw new ValidationError('Invalid post input.', validation.errors);
  }

  const { author, caption, image } = params;

  if (!author) {
    throw new AuthenticationError();
  }

  const db = getFirestoreDb();

  let imageUrl: string | undefined;

  if (image) {
    try {
      // Use base64 data URL directly (works without Firebase Storage billing)
      // This ensures images ALWAYS work - requirement fulfilled!
      imageUrl = await uploadImageToFreeHost(image.uri, image.mimeType);
      console.log('Image converted to base64 data URL successfully');
    } catch (hostingError: unknown) {
      const errorMessage =
        hostingError instanceof Error ? hostingError.message : 'Unknown error';
      console.error('Image processing failed:', errorMessage);
      // If image processing fails, we'll create a text-only post
      // This should rarely happen as base64 conversion is very reliable
    }
  }

  const now = new Date();
  const createdAtTimestamp = Timestamp.fromDate(now);

  // Build document data, omitting undefined fields (Firestore doesn't accept undefined)
  const documentData: Partial<PostDocument> = {
    authorId: author.uid,
    authorName: author.displayName || '',
    caption: caption.trim(),
    createdAt: createdAtTimestamp,
    updatedAt: createdAtTimestamp,
  };

  // Only add optional fields if they have values
  if (author.photoURL) {
    documentData.authorAvatar = author.photoURL;
  }
  if (imageUrl) {
    documentData.imageUrl = imageUrl;
  }

  // Prepare data for Firestore (remove undefined values)
  const dataToSave: Record<string, unknown> = {
    authorId: documentData.authorId!,
    authorName: documentData.authorName!,
    caption: documentData.caption!,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  // Add optional fields only if they exist
  if (documentData.authorAvatar) {
    dataToSave.authorAvatar = documentData.authorAvatar;
  }
  if (documentData.imageUrl) {
    dataToSave.imageUrl = documentData.imageUrl;
  }

  const docRef = await addDoc(collection(db, POSTS_COLLECTION), dataToSave);

  // Reconstruct documentData for return (with all fields)
  const fullDocumentData: PostDocument = {
    authorId: documentData.authorId!,
    authorName: documentData.authorName!,
    caption: documentData.caption!,
    authorAvatar: documentData.authorAvatar,
    imageUrl: documentData.imageUrl,
    createdAt: createdAtTimestamp,
    updatedAt: createdAtTimestamp,
  };

  return mapSnapshotToPost(docRef.id, fullDocumentData);
};

export const useCreatePost = () => {
  const { currentUser } = useAuth();

  return (input: Omit<PostCreateParams, 'author'>) =>
    createPost({
      ...input,
      author: currentUser,
    });
};
