import { prisma } from '@/prisma/prisma';
import PostForm from './PostForm';
import PostWall from './PostWall';
import type { PostWithSafeUser } from '@/types';


const Home = async () => {
  const posts: PostWithSafeUser[] = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { id: true, name: true, image: true },
      },
    },
  });

  return (
    <div className="p-6 flex flex-col justify-center items-center gap-4">
      <PostForm />
      <PostWall posts={posts} />
    </div>
  );
}
export default Home;