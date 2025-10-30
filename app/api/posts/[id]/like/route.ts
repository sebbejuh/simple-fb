import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/prisma/prisma';

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const body = await req.json();
    const userId = Number(body.userId);
    const { id } = await context.params; //unwrapping promise
    const postId = Number(id);

    if (!userId) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
    }
    if (isNaN(postId)) {
      return NextResponse.json({ error: 'Invalid post id' }, { status: 400 });
    }

    // check user exists
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // check post exists
    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    //increment reactions
    await prisma.post.update({
      where: { id: postId },
      data: { reactionsCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Error liking post:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
