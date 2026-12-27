import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Experience from '@/models/Experience';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const experience = await Experience.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!experience) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    return NextResponse.json(experience);
  } catch (err) {
    console.error('Experience PUT error:', err);
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await Experience.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Experience DELETE error:', err);
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 });
  }
}

