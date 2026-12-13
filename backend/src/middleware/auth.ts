import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { forbidden, unauthorized } from '../errors';
import { findUserById, toPublicUser } from '../services/auth.service';

interface TokenPayload {
  sub?: string;
}

/** Rejects the request unless it carries a valid bearer token for an existing user. */
export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization ?? '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    next(unauthorized('A bearer token is required'));
    return;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET ?? 'development-secret-change-me') as TokenPayload;
    const user = payload.sub ? findUserById(Number(payload.sub)) : undefined;

    if (!user) {
      next(unauthorized('This token is no longer valid'));
      return;
    }

    req.user = toPublicUser(user);
    next();
  } catch {
    next(unauthorized('This token is invalid or has expired'));
  }
}

/** Requires an authenticated admin. Always runs after requireAuth. */
export function requireAdmin(req: Request, _res: Response, next: NextFunction): void {
  if (!req.user) {
    next(unauthorized('A bearer token is required'));
    return;
  }

  if (req.user.role !== 'admin') {
    next(forbidden('Only an admin can do that'));
    return;
  }

  next();
}
