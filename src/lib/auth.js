import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

const JWT_SECRET =
  process.env.JWT_SECRET || 'super-secret-jwt-key-change-me-in-production';

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function getTokenFromRequest(request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookieToken = request.cookies.get('admin_token')?.value;
  return cookieToken || null;
}

export function requireAdmin(request) {
  const token = getTokenFromRequest(request);
  if (!token) {
    return {
      error: NextResponse.json(
        { error: 'Unauthorized: Missing authentication token' },
        { status: 401 }
      ),
    };
  }
  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== 'admin') {
    return {
      error: NextResponse.json(
        { error: 'Unauthorized: Invalid or expired token' },
        { status: 401 }
      ),
    };
  }
  return { user: decoded };
}

