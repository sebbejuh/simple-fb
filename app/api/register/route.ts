import { NextResponse } from 'next/server';
import { prisma } from '@/prisma/prisma';

export async function POST(req: Request) {
  try {
    const { email, password, name, image } = await req.json();

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // Create new user plain text password - not secure
    const user = await prisma.user.create({
      data: { email, password, name, image },
    });

    return NextResponse.json({
      message: 'Registration successful',
      user: { id: user.id, email: user.email, name: user.name, image: user.image },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
