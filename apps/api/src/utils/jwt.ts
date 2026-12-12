import jwt, { type SignOptions } from 'jsonwebtoken';
import type { UserRole } from '@event-booking/db';

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: UserRole;
}

export function signAccessToken(
  payload: AuthTokenPayload,
  secret: string,
  expiresIn: string
): string {
  const options: SignOptions = {
    expiresIn: expiresIn as SignOptions['expiresIn'],
  };
  return jwt.sign(payload, secret, options);
}

export function verifyAccessToken(
  token: string,
  secret: string
): AuthTokenPayload {
  const decoded = jwt.verify(token, secret);
  if (
    !decoded ||
    typeof decoded !== 'object' ||
    typeof decoded.sub !== 'string' ||
    typeof decoded.email !== 'string' ||
    (decoded.role !== 'USER' && decoded.role !== 'ADMIN')
  ) {
    throw new Error('Invalid token payload');
  }

  return {
    sub: decoded.sub,
    email: decoded.email,
    role: decoded.role,
  };
}
