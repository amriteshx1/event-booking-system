import bcrypt from 'bcryptjs';
import { eq, sql } from 'drizzle-orm';
import { type Database, type User, type UserRole, users } from '@event-booking/db';
import { AppError } from '../../errors/app-error.js';
import { signAccessToken } from '../../utils/jwt.js';
import type { LoginInput, RegisterInput } from './auth.schema.js';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResult {
  user: PublicUser;
  token: string;
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}

export class AuthService {
  constructor(
    private readonly db: Database,
    private readonly jwtSecret: string,
    private readonly jwtExpiresIn: string
  ) {}

  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await this.db
      .select({ id: users.id })
      .from(users)
      .where(sql`lower(${users.email}) = ${input.email}`)
      .limit(1);

    if (existing.length > 0) {
      throw AppError.conflict(
        'An account with this email already exists.',
        'EMAIL_ALREADY_EXISTS'
      );
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const [created] = await this.db
      .insert(users)
      .values({
        name: input.name,
        email: input.email,
        passwordHash,
        role: 'USER',
      })
      .returning();

    if (!created) {
      throw new Error('Failed to create user.');
    }

    const token = signAccessToken(
      { sub: created.id, email: created.email, role: created.role },
      this.jwtSecret,
      this.jwtExpiresIn
    );

    return { user: toPublicUser(created), token };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const [found] = await this.db
      .select()
      .from(users)
      .where(sql`lower(${users.email}) = ${input.email}`)
      .limit(1);

    if (!found) {
      throw AppError.unauthorized(
        'Invalid email or password.',
        'INVALID_CREDENTIALS'
      );
    }

    const valid = await bcrypt.compare(input.password, found.passwordHash);
    if (!valid) {
      throw AppError.unauthorized(
        'Invalid email or password.',
        'INVALID_CREDENTIALS'
      );
    }

    const token = signAccessToken(
      { sub: found.id, email: found.email, role: found.role },
      this.jwtSecret,
      this.jwtExpiresIn
    );

    return { user: toPublicUser(found), token };
  }

  async getUserById(userId: string): Promise<PublicUser> {
    const [found] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!found) {
      throw AppError.unauthorized('User account no longer exists.');
    }

    return toPublicUser(found);
  }
}
