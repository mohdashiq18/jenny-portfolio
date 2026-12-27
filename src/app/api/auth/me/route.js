import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export async function GET(request) {
  const { error, user } = requireAdmin(request);
  if (error) return error;
  return NextResponse.json({ user });
}

