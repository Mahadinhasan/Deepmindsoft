import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase } from '@/lib/db';
import {
  hashPassword,
  verifyPassword,
  createSessionToken,
  verifySessionToken,
  checkRateLimit,
  recordFailedLogin,
  resetLoginAttempts,
  isAuthorizedAdmin,
} from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, username, password, newPassword } = body;

    const db = readDatabase();
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'admin-client';
    const rateLimitKey = `${ip}-${username || 'unknown'}`;

    // ─── ACTION: Change Password ─────────────────────────────────────────────
    if (action === 'change-password') {
      // Must be authorized admin
      if (!isAuthorizedAdmin(request)) {
        return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 });
      }

      if (!username || !password || !newPassword) {
        return NextResponse.json({ error: 'Current password and new password are required.' }, { status: 400 });
      }

      if (newPassword.length < 6) {
        return NextResponse.json({ error: 'New password must be at least 6 characters long.' }, { status: 400 });
      }

      // Verify current password
      const storedSalt = db.admin.salt || 'legacy_salt';
      let isValidCurrent = false;

      if (db.admin.salt) {
        isValidCurrent = verifyPassword(password, db.admin.passwordHash, db.admin.salt);
      } else {
        // Legacy fallback
        isValidCurrent = password === db.admin.passwordHash;
      }

      if (!isValidCurrent || username !== db.admin.username) {
        return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 401 });
      }

      // Hash new password with fresh salt
      const { hash, salt } = hashPassword(newPassword);
      db.admin.passwordHash = hash;
      db.admin.salt = salt;
      writeDatabase(db);

      // Generate fresh token
      const token = createSessionToken(db.admin.username);
      const response = NextResponse.json({
        success: true,
        message: 'Password changed successfully! Secure token refreshed.',
        token,
      });

      response.cookies.set('deepmind_admin_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return response;
    }

    // ─── ACTION: Admin Login ─────────────────────────────────────────────────
    // Check brute-force rate limit
    const rateCheck = checkRateLimit(rateLimitKey);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Access blocked for security. Please try again in ${rateCheck.waitTimeMinutes} minutes.`,
        },
        { status: 429 }
      );
    }

    if (!username || !password) {
      return NextResponse.json({ error: 'Please provide admin username and password.' }, { status: 400 });
    }

    // Check username match
    const usernameMatch = username.trim().toLowerCase() === db.admin.username.toLowerCase();

    let passwordMatch = false;
    if (usernameMatch) {
      if (db.admin.salt) {
        passwordMatch = verifyPassword(password, db.admin.passwordHash, db.admin.salt);
      } else {
        // Upgrade legacy unhashed password if needed
        if (password === db.admin.passwordHash) {
          passwordMatch = true;
          const { hash, salt } = hashPassword(password);
          db.admin.passwordHash = hash;
          db.admin.salt = salt;
          writeDatabase(db);
        }
      }
    }

    if (usernameMatch && passwordMatch) {
      // Clear failed attempts upon successful authentication
      resetLoginAttempts(rateLimitKey);

      // Generate cryptographically signed HMAC token
      const token = createSessionToken(db.admin.username);

      const response = NextResponse.json({
        success: true,
        message: 'Admin authenticated successfully.',
        user: { username: db.admin.username, role: 'Super Admin' },
        token,
      });

      // Set HttpOnly, Secure, SameSite=Strict cookie
      response.cookies.set('deepmind_admin_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return response;
    }

    // Record failed attempt
    const attemptResult = recordFailedLogin(rateLimitKey);
    if (attemptResult.blocked) {
      return NextResponse.json(
        {
          error: 'Maximum failed login attempts reached (5). Access locked for 15 minutes to protect against unauthorized access.',
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        error: `Invalid credentials. Unauthorized access is forbidden. (${attemptResult.remainingAttempts} attempts remaining)`,
      },
      { status: 401 }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Server authentication security error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    const match = cookieHeader.match(/deepmind_admin_token=([^;]+)/);
    const authHeader = request.headers.get('authorization') || '';
    const token = (match && match[1]) || (authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null);

    const verification = verifySessionToken(token);

    if (!verification.valid) {
      return NextResponse.json({ authenticated: false, error: 'Unauthenticated' }, { status: 401 });
    }

    const db = readDatabase();
    return NextResponse.json({
      authenticated: true,
      adminUsername: db.admin.username,
      role: 'Super Admin',
    });
  } catch (error) {
    return NextResponse.json({ authenticated: false, error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true, message: 'Logged out securely' });
  response.cookies.delete('deepmind_admin_token');
  return response;
}
