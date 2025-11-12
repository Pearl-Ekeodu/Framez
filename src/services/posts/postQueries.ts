import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  QuerySnapshot,
  Timestamp,
  collection,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  where,
} from 'firebase/firestore';

import { getFirestoreDb } from '../firebase/firestore';
import { mapSnapshotToPost } from './postService';
import { Post, PostDocument } from './types';

const POSTS_COLLECTION = 'posts';

const postConverter: FirestoreDataConverter<PostDocument> = {
  toFirestore(post: PostDocument): PostDocument {
    return post;
  },
  fromFirestore(snapshot: QueryDocumentSnapshot<PostDocument>): PostDocument {
    const data = snapshot.data() as PostDocument;
    // Ensure timestamps exist (fallback to current time if null)
    if (!data.createdAt) {
      data.createdAt = Timestamp.now();
    }
    if (!data.updatedAt) {
      data.updatedAt = Timestamp.now();
    }
    return data;
  },
};

const postsCollectionRef = () =>
  collection(getFirestoreDb(), POSTS_COLLECTION).withConverter(postConverter);

const baseFeedQuery = (pageSize: number) =>
  query(postsCollectionRef(), orderBy('createdAt', 'desc'), limit(pageSize));

const feedPageQuery = (cursor: QueryDocumentSnapshot<PostDocument>, pageSize: number) =>
  query(
    postsCollectionRef(),
    orderBy('createdAt', 'desc'),
    startAfter(cursor),
    limit(pageSize),
  );

// Note: Removed orderBy to avoid requiring a composite index
// Posts will be sorted client-side in useUserPosts hook
const userPostsQuery = (userId: string) =>
  query(postsCollectionRef(), where('authorId', '==', userId));

// Simplified pagination - will fetch all and paginate client-side
// For production, create the composite index: authorId (Ascending), createdAt (Descending)
const userPostsPageQuery = (userId: string) =>
  query(postsCollectionRef(), where('authorId', '==', userId));

export const subscribeToRecentPosts = (
  pageSize: number,
  onSnapshotSuccess: (snapshot: QuerySnapshot<PostDocument>) => void,
  onSnapshotError: (error: Error) => void,
) => onSnapshot(baseFeedQuery(pageSize), onSnapshotSuccess, onSnapshotError);

export const subscribeToUserPosts = (
  userId: string,
  onSnapshotSuccess: (snapshot: QuerySnapshot<PostDocument>) => void,
  onSnapshotError: (error: Error) => void,
) => onSnapshot(userPostsQuery(userId), onSnapshotSuccess, onSnapshotError);

export const fetchMoreFeedPosts = async (
  cursor: QueryDocumentSnapshot<PostDocument>,
  pageSize: number,
) => getDocs(feedPageQuery(cursor, pageSize));

export const fetchMoreUserPosts = async (userId: string) =>
  getDocs(userPostsPageQuery(userId));

export const mapSnapshotToPosts = (snapshot: QuerySnapshot<PostDocument>): Post[] =>
  snapshot.docs.map((doc) => mapSnapshotToPost(doc.id, doc.data()));
