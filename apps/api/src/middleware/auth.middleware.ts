import type { NextFunction, Request, Response } from 'express';
import type { UserRole } from '@event-booking/db';
import { AppError } from '../errors/app-error.js';
import { verifyAccessToken } from '../utils/jwt.js';

export interface AuthenticatedUser {
  id: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

export function createAuthMiddleware(jwtSecret: string) {
  function requireAuth(req: Request, _res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      next(AppError.unauthorized('Missing or invalid authorization header.'));
      return;
    }

    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
      next(AppError.unauthorized('Missing bearer token.'));
      return;
    }

    try {
      const payload = verifyAccessToken(token, jwtSecret);
      req.user = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
      next();
    } catch {
      next(AppError.unauthorized('Invalid or expired authentication token.'));
    }
  }

  function requireAdmin(req: Request, _res: Response, next: NextFunction): void {
    if (!req.user) {
      next(AppError.unauthorized());
      return;
    }
    if (req.user.role !== 'ADMIN') {
      next(AppError.forbidden('Admin privileges are required for this action.'));
      return;
    }
    next();
  }

  return { requireAuth, requireAdmin };
}
