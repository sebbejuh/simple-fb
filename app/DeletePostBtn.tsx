'use client'
import { useRouter } from 'next/navigation';
import { BsTrash3Fill } from "react-icons/bs";

interface PostDeleteProps {
  postId: number;
  userId: number;
}

const DeletePostBtn = ({ postId, userId }: PostDeleteProps) => {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm('Are you sure you want to move this post to trash?')) return;

    const res = await fetch(`/api/posts/${postId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId }),
    });

    if (res.ok) {
      router.refresh();
    } else {
      alert('Error deleting post');
    }
  }
  return (
    <button
      onClick={handleDelete}
      className="flex items-center gap-1 w-full text-left px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
    >
      <BsTrash3Fill />
      Move to trash
    </button>

  )
}

export default DeletePostBtn