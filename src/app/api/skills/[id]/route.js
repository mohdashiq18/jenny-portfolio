import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Skill from '@/models/Skill';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const skill = await Skill.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!skill) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }
    return NextResponse.json(skill);
  } catch (err) {
    console.error('Skill PUT error:', err);
    return NextResponse.json({ error: 'Failed to update skill' }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await Skill.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Skill DELETE error:', err);
    return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 });
  }
}

