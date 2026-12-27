import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Certification from '@/models/Certification';
import { requireAdmin } from '@/lib/auth';

export async function PUT(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const certification = await Certification.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
    if (!certification) {
      return NextResponse.json({ error: 'Certification not found' }, { status: 404 });
    }
    return NextResponse.json(certification);
  } catch (err) {
    console.error('Certification PUT error:', err);
    return NextResponse.json({ error: 'Failed to update certification' }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const { error } = requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const { id } = await params;
    const deleted = await Certification.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Certification not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Certification DELETE error:', err);
    return NextResponse.json({ error: 'Failed to delete certification' }, { status: 500 });
  }
}

