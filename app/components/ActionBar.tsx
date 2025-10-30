import { FaRegComment } from "react-icons/fa";
import LikeBtn from "./LikeBtn";

interface ActionBarProps {
  postId: number;
  userId: number;
};

const ActionBar = ({ postId, userId }: ActionBarProps) => {
  return (
    <div className="border-t border-b border-gray-200 mt-2 py-1 flex justify-around text-gray-500 text-sm font-medium	">
      <LikeBtn postId={postId} />
      <button className="flex w-full items-center justify-center gap-1 hover:bg-gray-100 px-3 py-2 rounded cursor-pointer">
        <FaRegComment size={20} />
        Comment
      </button>
    </div>
  )
}

export default ActionBar