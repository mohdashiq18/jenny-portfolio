import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Experience from '@/models/Experience';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json(experiences);
  } catch (err) {
    console.error('Experiences GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch experiences' }, { status: 500 });
  }
}

export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const body = await request.json();
    const experience = await Experience.create(body);
    return NextResponse.json(experience, { status: 201 });
  } catch (err) {
    console.error('Experience POST error:', err);
    return NextResponse.json({ error: err.message || 'Failed to create experience' }, { status: 400 });
  }
}

