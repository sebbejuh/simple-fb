'use client'
import { useState } from 'react';
import { AiOutlineLike } from "react-icons/ai";
import { useCurrentUser } from './useCurrentUser';
import { useRouter } from 'next/navigation';

const LikeBtn = ({ postId }: { postId: number }) => {
  const { user, loading } = useCurrentUser();
  const [disabled, setDisabled] = useState(false);
  const router = useRouter();

  if (loading || !user) return null;

  async function likePost() {
    if (disabled) return; //prevent spamming
    setDisabled(true);

    const res = await fetch(`/api/posts/${postId}/like`, {
      method: 'POST',
      body: JSON.stringify({ userId: user?.id }),
      headers: { 'Content-Type': 'application/json' },
    });

    // re‑enable btn after a short delay
    setTimeout(() => setDisabled(false), 1000);
    router.refresh()
    if (!res.ok) {
      alert('Failed to like post')
      console.error('Failed to like post');
    }
  }

  return (
    <button
      onClick={likePost}
      disabled={disabled}
      className={`flex w-full items-center justify-center gap-1 px-3 py-2 rounded cursor-pointer 
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
    >
      <AiOutlineLike size={20} />
      Like
    </button>
  );
};

export default LikeBtn;
