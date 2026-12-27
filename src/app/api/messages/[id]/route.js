import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Message from '@/models/Message';
import { requireAdmin } from '@/lib/auth';

export async function PATCH(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const { read } = await request.json();
    const updated = await Message.findByIdAndUpdate(
      id,
      { read: Boolean(read) },
      { new: true }
    );
    if (!updated) {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (err) {
    console.error('Message PATCH error:', err);
    return NextResponse.json({ error: 'Failed to update message' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await Message.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Message DELETE error:', err);
    return NextResponse.json({ error: 'Failed to delete message' }, { status: 500 });
  }
}

