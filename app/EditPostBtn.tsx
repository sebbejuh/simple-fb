import { MdEdit } from "react-icons/md";
import { useState } from 'react';
import UserCard from './components/UserCard';
import { FaUserFriends, FaGlobeAmericas, FaLock } from "react-icons/fa";
import { useCurrentUser } from './components/useCurrentUser';
import { useRouter } from 'next/navigation';
import { validateMediaLink } from './components/functions'
import type { Post } from '@prisma/client';

interface EditPostBtnProps {
  post: Post;
  onDone?: () => void
}
type Visibility = 'PUBLIC' | 'FRIENDS' | 'PRIVATE';

const EditPostBtn = ({ post, onDone }: EditPostBtnProps) => {
  const { user, loading } = useCurrentUser();
  const [isOpen, setIsOpen] = useState(false);
  const [visibility, setVisibility] = useState<Visibility>(post.visibility || 'FRIENDS');
  const [text, setText] = useState(post.text || '');
  const [mediaLinks, setMediaLinks] = useState(post.mediaLinks || '');
  const router = useRouter();

  if (loading || !user) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !user.id) { //checking if user is logged in
      alert('You must be logged in to edit a post');
      router.push('/login');
      return;
    }
    const validation = validateMediaLink(mediaLinks);// checks if input is one media link
    if (!validation.valid) {
      alert(validation.error);
      return;
    }
    const res = await fetch(`/api/posts/${post.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ text, mediaLinks, visibility, userId: user?.id }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      setIsOpen(false);
      router.refresh()
      onDone?.(); //close dropdown
    } else {
      alert('Error editing post');
    }
  }

  return (
    <>
      <button
        className="flex items-center gap-1 w-full text-left px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <MdEdit size={17} />
        Edit post
      </button>
      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/50 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
            <div className="flex justify-between items-center border-b px-4 py-2 border-zinc-300">
              <div className='flex w-full justify-center'>
                <h2 className="text-lg font-semibold">Edit post</h2>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);   // close the modal
                  onDone?.();         // close dropdown
                }}
                className="text-gray-500 hover:text-gray-700 cursor-pointer bg-gray-300 rounded-full w-7 h-6.5"
              >
                ✕
              </button>
            </div>
            <div className="p-4 pb-0 flex flex-col gap-3">
              <UserCard user={user} />
              {/* Visibility dropdown */}
              <div className="relative">
                <div className="flex items-center absolute -top-10 left-16 rounded px-1 py-0.5 text-xs focus:outline-none bg-gray-300 shadow cursor-pointer">
                  {visibility === 'FRIENDS' && <FaUserFriends />}
                  {visibility === 'PUBLIC' && <FaGlobeAmericas />}
                  {visibility === 'PRIVATE' && <FaLock />}
                  <select
                    value={visibility}
                    onChange={e => setVisibility(e.target.value as Visibility)}
                    className='focus:outline-none cursor-pointer'
                  >
                    <option value="FRIENDS">Friends</option>
                    <option value="PUBLIC">Public</option>
                    <option value="PRIVATE">Private</option>
                  </select>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="p-3 pt-0 flex flex-col gap-3">
              <textarea
                placeholder="What's on your mind?"
                value={text}
                onChange={e => setText(e.target.value)}
                className="w-full border rounded-lg p-2 resize-none focus:outline-none border-white"
                rows={4}
                required
              />
              <input
                type="text"
                placeholder="Image link (optional)"
                value={mediaLinks}
                onChange={e => setMediaLinks(e.target.value)}
                className="w-full border rounded-lg p-2 focus:outline-none border-zinc-300"
              />
              <button
                type="submit"
                className="cursor-pointer w-full bg-[#1877F2] text-white font-semibold py-2 rounded-lg hover:bg-[#166FE5] transition"
              >
                Save
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default EditPostBtn