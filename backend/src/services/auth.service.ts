import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import db from '../db';
import { badRequest, conflict, unauthorized } from '../errors';
import type { PublicUser, Role, UserRow } from '../types';

const SALT_ROUNDS = 10;
const MIN_PASSWORD_LENGTH = 8;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
  return { id: row.id, name: row.name, email: row.email, role: row.role };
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
