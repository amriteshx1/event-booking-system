import bcrypt from 'bcryptjs';
import { type Database, type UserRole, users } from '@event-booking/db';
import { signAccessToken } from '../src/utils/jwt.js';
import { TEST_JWT_EXPIRES_IN, TEST_JWT_SECRET } from './setup.js';

export interface CreatedTestUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
}

export async function createTestUser(
  db: Database,
  overrides: {
    name?: string;
    email?: string;
    password?: string;
    role?: UserRole;
  } = {}
): Promise<CreatedTestUser> {
  const role = overrides.role ?? 'USER';
  const suffix = Math.random().toString(36).slice(2, 8);
  const name = overrides.name ?? (role === 'ADMIN' ? 'Test Admin' : 'Test User');
  const email = (
    overrides.email ?? `${role.toLowerCase()}-${suffix}@example.com`
  ).toLowerCase();
  const passwordHash = await bcrypt.hash(overrides.password ?? 'Password123!', 4);

  const [created] = await db
    .insert(users)
    .values({ name, email, passwordHash, role })
    .returning();

  if (!created) {
    throw new Error('Failed to create test user');
  }

  const token = signAccessToken(
    { sub: created.id, email: created.email, role: created.role },
    TEST_JWT_SECRET,
    TEST_JWT_EXPIRES_IN
  );

  return {
    id: created.id,
    name: created.name,
    email: created.email,
    role: created.role,
    token,
  };
}

export function hoursFromNowIso(hours: number): string {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}
