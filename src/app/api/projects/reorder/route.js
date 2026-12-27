import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { orderedIds } = await request.json();
    if (!Array.isArray(orderedIds)) {
      return NextResponse.json({ error: 'orderedIds array is required' }, { status: 400 });
    }

    await Promise.all(
      orderedIds.map((id, index) =>
        Project.findByIdAndUpdate(id, { order: index })
      )
    );

    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json(projects);
  } catch (err) {
    console.error('Projects reorder error:', err);
    return NextResponse.json({ error: 'Failed to reorder projects' }, { status: 500 });
  }
}

