import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Certification from '@/models/Certification';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const certifications = await Certification.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json(certifications);
  } catch (err) {
    console.error('Certifications GET error:', err);
    return NextResponse.json({ error: 'Failed to fetch certifications' }, { status: 500 });
  }
}

export async function POST(request) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const body = await request.json();
    const certification = await Certification.create(body);
    return NextResponse.json(certification, { status: 201 });
  } catch (err) {
    console.error('Certification POST error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to create certification' },
      { status: 400 }
    );
  }
}

