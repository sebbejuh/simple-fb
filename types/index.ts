import type { Post } from '@prisma/client';

type SafeUser = {
  id: number;
  name: string;
  image: string | null;
};

export type PostWithUserId = {
  userId: number;
  post: Post
}

export type PostWithSafeUser = Post & { user: SafeUser };