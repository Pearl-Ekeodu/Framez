import { PostCreateParams, PostValidationResult } from './types';

const MIN_CAPTION_LENGTH = 1;
const MAX_CAPTION_LENGTH = 400;

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
]);

export const validatePostInput = (params: PostCreateParams): PostValidationResult => {
  const errors = [];

  if (!params.author) {
    errors.push({
      field: 'author',
      message: 'You must be signed in to create a post.',
    });
  }

  const trimmedCaption = params.caption.trim();

  if (trimmedCaption.length < MIN_CAPTION_LENGTH) {
    errors.push({
      field: 'caption',
      message: 'Caption cannot be empty.',
    });
  }

  if (trimmedCaption.length > MAX_CAPTION_LENGTH) {
    errors.push({
      field: 'caption',
      message: `Caption cannot exceed ${MAX_CAPTION_LENGTH} characters.`,
    });
  }

  if (params.image?.mimeType && !ALLOWED_IMAGE_MIME_TYPES.has(params.image.mimeType)) {
    errors.push({
      field: 'image',
      message: 'Unsupported image type. Please upload a JPG, PNG, GIF, or WebP file.',
    });
  }

  if (errors.length) {
    return { valid: false, errors };
  }

  return { valid: true };
};
