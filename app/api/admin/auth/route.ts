import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, username, password, newPassword } = body;

    const db = readDatabase();

    // Check action: change password
    if (action === 'change-password') {
      if (!username || !password || !newPassword) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      if (username !== db.admin.username || password !== db.admin.passwordHash) {
        return NextResponse.json({ error: 'Current credentials invalid' }, { status: 401 });
      }

      db.admin.passwordHash = newPassword;
      writeDatabase(db);

      return NextResponse.json({ success: true, message: 'Password updated successfully' });
    }

    // Default action: login
    if (!username || !password) {
      return NextResponse.json({ error: 'Please provide username and password' }, { status: 400 });
    }

    if (username === db.admin.username && password === db.admin.passwordHash) {
      const response = NextResponse.json({
        success: true,
        user: { username: db.admin.username, role: 'Super Admin' },
      });

      // Set cookie for session
      response.cookies.set('deepmind_admin_session', 'authenticated', {
        httpOnly: false,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return response;
    }

    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Server authentication error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = readDatabase();
    return NextResponse.json({
      authenticated: true,
      adminUsername: db.admin.username,
      updatedAt: db.updatedAt,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out' });
  response.cookies.delete('deepmind_admin_session');
  return response;
}
