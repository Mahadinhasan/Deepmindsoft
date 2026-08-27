import crypto from 'crypto';

// Server-side secret key for cryptographic signing
const SERVER_SECRET = process.env.ADMIN_JWT_SECRET || 'deepmind_enterprise_sec_key_99887766554433221100_banani_dhaka';

// In-memory rate limiting map for brute-force prevention
interface LoginAttempt {
  count: number;
  lastAttempt: number;
  blockedUntil: number | null;
}

const loginAttempts = new Map<string, LoginAttempt>();

const MAX_FAILED_ATTEMPTS = 5;
const BLOCK_DURATION_MS = 15 * 60 * 1000; // 15 minutes lockout

/**
 * Hash password with PBKDF2 (100,000 iterations, 64 bytes)
 */
export function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const generatedSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, generatedSalt, 100000, 64, 'sha512').toString('hex');
  return { hash, salt: generatedSalt };
}

/**
 * Constant-time password verification to prevent timing side-channel attacks
 */
export function verifyPassword(password: string, storedHash: string, salt: string): boolean {
  try {
    const { hash } = hashPassword(password, salt);
    const storedBuffer = Buffer.from(storedHash, 'hex');
    const computedBuffer = Buffer.from(hash, 'hex');
    if (storedBuffer.length !== computedBuffer.length) {
      return false;
    }
    return crypto.timingSafeEqual(storedBuffer, computedBuffer);
  } catch {
    return false;
  }
}

/**
 * Generate a cryptographically signed HMAC token for Admin session
 */
export function createSessionToken(username: string): string {
  const payload = {
    username,
    role: 'super_admin',
    issuedAt: Date.now(),
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    nonce: crypto.randomBytes(8).toString('hex'),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SERVER_SECRET)
    .update(payloadB64)
    .digest('base64url');

  return `${payloadB64}.${signature}`;
}

/**
 * Verify HMAC signed session token
 */
export function verifySessionToken(token: string | null | undefined): { valid: boolean; username?: string; role?: string } {
  if (!token) return { valid: false };

  try {
    const parts = token.split('.');
    if (parts.length !== 2) return { valid: false };

    const [payloadB64, signature] = parts;
    const expectedSignature = crypto
      .createHmac('sha256', SERVER_SECRET)
      .update(payloadB64)
      .digest('base64url');

    const expectedBuffer = Buffer.from(expectedSignature);
    const providedBuffer = Buffer.from(signature);

    if (expectedBuffer.length !== providedBuffer.length || !crypto.timingSafeEqual(expectedBuffer, providedBuffer)) {
      return { valid: false };
    }

    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));

    // Check expiration
    if (Date.now() > payload.expiresAt) {
      return { valid: false };
    }

    return { valid: true, username: payload.username, role: payload.role };
  } catch {
    return { valid: false };
  }
}

/**
 * Check if an IP / identifier is currently rate limited / blocked
 */
export function checkRateLimit(identifier: string): { allowed: boolean; waitTimeMinutes?: number } {
  const record = loginAttempts.get(identifier);
  if (!record) return { allowed: true };

  const now = Date.now();

  // If currently blocked
  if (record.blockedUntil && now < record.blockedUntil) {
    const remainingMs = record.blockedUntil - now;
    const waitTimeMinutes = Math.ceil(remainingMs / 60000);
    return { allowed: false, waitTimeMinutes };
  }

  // If block expired, reset
  if (record.blockedUntil && now >= record.blockedUntil) {
    loginAttempts.delete(identifier);
    return { allowed: true };
  }

  return { allowed: true };
}

/**
 * Record a failed login attempt
 */
export function recordFailedLogin(identifier: string): { blocked: boolean; remainingAttempts: number; waitTimeMinutes?: number } {
  const now = Date.now();
  const record = loginAttempts.get(identifier) || { count: 0, lastAttempt: now, blockedUntil: null };

  // Reset count if last attempt was more than 15 mins ago
  if (now - record.lastAttempt > BLOCK_DURATION_MS) {
    record.count = 0;
  }

  record.count += 1;
  record.lastAttempt = now;

  if (record.count >= MAX_FAILED_ATTEMPTS) {
    record.blockedUntil = now + BLOCK_DURATION_MS;
    loginAttempts.set(identifier, record);
    return { blocked: true, remainingAttempts: 0, waitTimeMinutes: 15 };
  }

  loginAttempts.set(identifier, record);
  return { blocked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - record.count };
}

/**
 * Reset failed attempts upon successful login
 */
export function resetLoginAttempts(identifier: string) {
  loginAttempts.delete(identifier);
}

/**
 * Server guard helper to check Authorization in Next.js Request
 */
export function isAuthorizedAdmin(request: Request): boolean {
  // 1. Check HttpOnly Cookie
  const cookieHeader = request.headers.get('cookie') || '';
  const match = cookieHeader.match(/deepmind_admin_token=([^;]+)/);
  if (match && match[1]) {
    const res = verifySessionToken(match[1]);
    if (res.valid) return true;
  }

  // 2. Check Authorization Header Bearer token
  const authHeader = request.headers.get('authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    const res = verifySessionToken(token);
    if (res.valid) return true;
  }

  return false;
}
