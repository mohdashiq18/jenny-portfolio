import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Skill from '@/models/Skill';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const skills = await Skill.find().sort({ order: 1, proficiency: -1 }).lean();
    return NextResponse.json(skills);
  } catch (err) {
    console.error('Skills GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 });
  }
}

export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const body = await request.json();
    const skill = await Skill.create(body);
    return NextResponse.json(skill, { status: 201 });
  } catch (err) {
    console.error('Skills POST error:', err);
    return NextResponse.json({ error: err.message || 'Failed to create skill' }, { status: 400 });
  }
}

