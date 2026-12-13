import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import jwt, { SignOptions } from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import db from '../db';
import { ApiError, badRequest, conflict, unauthorized } from '../errors';
import type { PublicUser, Role, UserRow } from '../types';

const SALT_ROUNDS = 10;
const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const googleClient = new OAuth2Client();

export interface RegisterInput {
  name?: unknown;
  email?: unknown;
  password?: unknown;
  role?: unknown;
}

export interface AuthResult {
  token: string;
  user: PublicUser;
}

function jwtSecret(): string {
  return process.env.JWT_SECRET ?? 'development-secret-change-me';
}

export function toPublicUser(row: UserRow): PublicUser {
  return { id: row.id, name: row.name, email: row.email, phone: row.phone, role: row.role };
}

export function updateProfile(userId: number, input: { name?: unknown; phone?: unknown }): PublicUser {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const phone = typeof input.phone === 'string' ? input.phone.trim() : '';

  if (!name || name.length > 100) {
    throw badRequest('Name must be between 1 and 100 characters');
  }

  if (phone.length > 30 || (phone && !/^[+\d\s().-]+$/.test(phone))) {
    throw badRequest('Enter a valid phone number');
  }

  db.prepare('UPDATE users SET name = ?, phone = ? WHERE id = ?').run(name, phone, userId);
  const row = findUserById(userId);

  if (!row) {
    throw unauthorized('User no longer exists');
  }

  return toPublicUser(row);
}

export function issueToken(user: PublicUser): string {
  const options = { expiresIn: (process.env.JWT_EXPIRES_IN ?? '1h') as SignOptions['expiresIn'] };
  return jwt.sign({ sub: String(user.id), role: user.role }, jwtSecret(), options);
}

function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

function validateRegistration(input: RegisterInput): { name: string; email: string; password: string } {
  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const email = typeof input.email === 'string' ? normaliseEmail(input.email) : '';
  const password = typeof input.password === 'string' ? input.password : '';

  if (!name) {
    throw badRequest('Name is required');
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    throw badRequest('A valid email address is required');
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    throw badRequest(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }

  return { name, email, password };
}

export function findUserById(id: number): UserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as UserRow | undefined;
}

export function findUserByEmail(email: string): UserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(normaliseEmail(email)) as UserRow | undefined;
}

export function registerUser(input: RegisterInput): AuthResult {
  const { name, email, password } = validateRegistration(input);

  if (findUserByEmail(email)) {
    throw conflict('An account with this email already exists');
  }

  // Nobody becomes an admin by asking. Admins are created by the seed script.
  const role: Role = 'user';
  const passwordHash = bcrypt.hashSync(password, SALT_ROUNDS);

  const result = db
    .prepare('INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(name, email, passwordHash, role, new Date().toISOString());

  const user = findUserById(Number(result.lastInsertRowid)) as UserRow;

  return { token: issueToken(toPublicUser(user)), user: toPublicUser(user) };
}

export function login(input: { email?: unknown; password?: unknown }): AuthResult {
  const email = typeof input.email === 'string' ? normaliseEmail(input.email) : '';
  const password = typeof input.password === 'string' ? input.password : '';

  const row = email ? findUserByEmail(email) : undefined;

  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    throw unauthorized('Invalid email or password');
  }

  return { token: issueToken(toPublicUser(row)), user: toPublicUser(row) };
}

function signInWithVerifiedIdentity(provider: 'google' | 'microsoft', subject: string, emailValue: string, nameValue: string): AuthResult {
  const email = normaliseEmail(emailValue);
  const name = nameValue.trim().slice(0, 100) || email;
  if (!EMAIL_PATTERN.test(email)) {
    throw unauthorized('The identity provider did not return a valid email address');
  }

  const signIn = db.transaction(() => {
    const identity = db
      .prepare('SELECT user_id FROM oauth_identities WHERE provider = ? AND subject = ?')
      .get(provider, subject) as { user_id: number } | undefined;
    if (identity) {
      const linkedUser = findUserById(identity.user_id);
      if (!linkedUser) throw unauthorized('The linked account no longer exists');
      return linkedUser;
    }

    let user = findUserByEmail(email);
    if (!user) {
      const result = db
        .prepare('INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)')
        .run(name, email, bcrypt.hashSync(randomBytes(32).toString('hex'), SALT_ROUNDS), 'user', new Date().toISOString());
      user = findUserById(Number(result.lastInsertRowid));
    }
    if (!user) throw unauthorized('Could not create the account');

    try {
      db.prepare('INSERT INTO oauth_identities (user_id, provider, subject, created_at) VALUES (?, ?, ?, ?)')
        .run(user.id, provider, subject, new Date().toISOString());
    } catch (error) {
      if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
        throw conflict(`This ${provider === 'google' ? 'Google' : 'Microsoft'} account is already linked elsewhere`);
      }
      throw error;
    }

    return user;
  });

  const user = signIn();
  const publicUser = toPublicUser(user);
  return { token: issueToken(publicUser), user: publicUser };
}

export async function loginWithGoogle(rawIdToken: unknown): Promise<AuthResult> {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) throw new ApiError(503, 'Google sign-in is not configured on this server');
  if (typeof rawIdToken !== 'string' || !rawIdToken) throw badRequest('Google credential is required');

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({ idToken: rawIdToken, audience: clientId });
    payload = ticket.getPayload();
  } catch {
    throw unauthorized('Google could not verify this sign-in. Please try again.');
  }

  if (!payload?.sub || !payload.email || payload.email_verified !== true) {
    throw unauthorized('Google must provide a verified email address to sign in');
  }

  return signInWithVerifiedIdentity('google', payload.sub, payload.email, payload.name ?? '');
}

interface MicrosoftProfile {
  id?: string;
  displayName?: string;
  mail?: string | null;
  userPrincipalName?: string;
}

export async function loginWithMicrosoft(rawAccessToken: unknown): Promise<AuthResult> {
  if (!process.env.MICROSOFT_CLIENT_ID || !process.env.MICROSOFT_TENANT_ID) {
    throw new ApiError(503, 'Microsoft sign-in is not configured on this server');
  }
  if (typeof rawAccessToken !== 'string' || !rawAccessToken) throw badRequest('Microsoft credential is required');

  let response: Response;
  try {
    response = await fetch('https://graph.microsoft.com/v1.0/me?$select=id,displayName,mail,userPrincipalName', {
      headers: { Authorization: `Bearer ${rawAccessToken}` },
    });
  } catch {
    throw new ApiError(502, 'Microsoft sign-in verification is temporarily unavailable');
  }

  if (response.status === 401 || response.status === 403) {
    throw unauthorized('Microsoft could not verify this sign-in. Please try again.');
  }
  if (!response.ok) throw new ApiError(502, 'Microsoft sign-in verification is temporarily unavailable');

  const profile = await response.json() as MicrosoftProfile;
  const email = profile.mail ?? profile.userPrincipalName;
  if (!profile.id || !email) throw unauthorized('Microsoft did not return an account email');

  return signInWithVerifiedIdentity('microsoft', profile.id, email, profile.displayName ?? '');
}
