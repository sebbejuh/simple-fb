'use client'
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { PostWithSafeUser } from '@/types';
import { FaUserFriends, FaGlobeAmericas, FaLock } from "react-icons/fa";
import PostDropDown from './PostDropDown';
import { useCurrentUser } from './components/useCurrentUser';
import ActionBar from './components/ActionBar';
import { AiFillLike } from "react-icons/ai";

const PostWall = ({ posts }: { posts: PostWithSafeUser[] }) => {
  const { user, loading } = useCurrentUser();
  const router = useRouter();
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);

  if (loading || !user) return null;
  return (
    <div className="w-full max-w-xl flex flex-col gap-4">
      {posts.map(post => (
        <div key={post.id} className="bg-white rounded-lg shadow px-4 pt-4">
          <div className='flex justify-between'>
            <div className="flex items-center gap-2 mb-2">
              {post.user.image ? (
                <img
                  src={post.user.image}
                  alt={post.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-300" />
              )}
              <div className='flex flex-col'>
                <span className="font-semibold">{post.user.name}</span>
                <span className="flex gap-2 text-xs text-gray-500">
                  {new Date(post.createdAt).toLocaleString()}
                  {post.visibility === 'PUBLIC' && <FaGlobeAmericas />}
                  {post.visibility === 'FRIENDS' && <FaUserFriends />}
                  {post.visibility === 'PRIVATE' && <FaLock />}
                </span>
              </div>
            </div>
            {user && post.user.id === user.id && (
              <div>
                <PostDropDown post={post} userId={user.id} />
              </div>
            )}
          </div>
          <div className='w-full mb-2'>
            <p className="mb-2">{post.text}</p>
            {post.mediaLinks && (
              <img
                src={post.mediaLinks}
                alt="Post media"
                className="rounded-lg max-h-80 object-cover min-w-full"
              />
            )}
          </div>
          {post.reactionsCount > 0 && (
            <div className='flex items-center gap-1 text-blue-500'>
              <AiFillLike />
              <span className='text-black text-gray-600'>
                {post.reactionsCount}
              </span>
            </div>
          )}
          <ActionBar postId={post.id} userId={user.id} />
        </div>
      ))}
    </div>
  )
}

export default PostWall