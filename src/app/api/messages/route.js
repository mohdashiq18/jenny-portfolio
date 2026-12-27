import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(messages);
  } catch (err) {
    console.error('Messages GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields (name, email, subject, message) are required' },
        { status: 400 }
      );
    }

    const saved = await Message.create({ name, email, subject, message });
    return NextResponse.json(saved, { status: 201 });
  } catch (err) {
    console.error('Message POST error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}

