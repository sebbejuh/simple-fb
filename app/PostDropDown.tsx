'use client'
import { BiDotsHorizontalRounded } from "react-icons/bi";
import { useState, useRef, useEffect } from 'react'
import DeletePostBtn from "./DeletePostBtn";
import EditPostBtn from "./EditPostBtn";
import type { PostWithUserId } from '@/types';

const PostDropDown = ({ post, userId }: PostWithUserId) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  //close when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(prev => !prev)}
        className="p-1 rounded-full hover:bg-gray-100 cursor-pointer"
      >
        <BiDotsHorizontalRounded size={20} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-62 bg-white border rounded shadow-lg z-10">
          <EditPostBtn post={post} onDone={() => setOpen(false)} />
          <DeletePostBtn postId={post.id} userId={userId} />
        </div>
      )}
    </div>
  )
}

export default PostDropDown