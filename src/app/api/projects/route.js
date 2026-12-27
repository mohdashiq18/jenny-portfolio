import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export async function GET() {
  try {
    await dbConnect();
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json(projects);
  } catch (err) {
    console.error('Projects GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const body = await request.json();
    const baseSlug = slugify(body.slug || body.title || 'project');
    const existing = await Project.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const count = await Project.countDocuments();
    const project = await Project.create({
      ...body,
      slug,
      order: body.order ?? count,
    });
    return NextResponse.json(project, { status: 201 });
  } catch (err) {
    console.error('Projects POST error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to create project' },
      { status: 400 }
    );
  }
}

