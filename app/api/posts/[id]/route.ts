import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/prisma/prisma';
import { validateMediaLink } from '@/app/components/functions'

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const { text, mediaLinks, visibility, userId } = await req.json();

  //basic validation
  const post = await prisma.post.findUnique({ where: { id: Number(id) } });
  if (!post || post.userId !== userId) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  }
  if (!text || text.trim() === '') {
    return NextResponse.json({ error: 'Post text is required' }, { status: 400 });
  }
  const validation = validateMediaLink(mediaLinks);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }
  try {
    const updated = await prisma.post.update({
      where: { id: Number(id) },
      data: { text, mediaLinks, visibility },
    });

    return NextResponse.json(updated);
  } catch (err) {
    console.error('PATCH /api/posts/[id] failed:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { userId } = await req.json();

  // await the params promise
  const { id } = await context.params;
  const postId = parseInt(id, 10);

  // check that the post belongs to this user
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post || post.userId !== userId) {
    return NextResponse.json({ error: 'Not authorized' }, { status: 403 });
  }
  try {
    await prisma.post.delete({ where: { id: postId } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/posts/[id] failed:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

