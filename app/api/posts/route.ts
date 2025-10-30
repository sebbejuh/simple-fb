import { NextResponse } from 'next/server';
import { prisma } from '@/prisma/prisma';
import { validateMediaLink } from '@/app/components/functions'

export async function POST(req: Request) {
  try {
    const { text, mediaLinks, visibility, userId } = await req.json();

    //Basic validation
    if (!userId) {
      return NextResponse.json({ error: 'User not included in body' }, { status: 401 });
    }
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    if (!text || text.trim() === '') {
      return NextResponse.json({ error: 'Post text is required' }, { status: 400 });
    }
    const validation = validateMediaLink(mediaLinks);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    // Creates the post
    const post = await prisma.post.create({
      data: {
        text,
        mediaLinks: mediaLinks || null,
        visibility: visibility || 'FRIENDS',
        user: {
          connect: { id: userId },
        },
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, image: true },
        },
      },
    });

    return NextResponse.json({ message: 'Post created successfully', post });
  } catch (err) {
    console.error('Error creating post:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

