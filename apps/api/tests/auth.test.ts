import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestContext, type TestContext } from './setup.js';

describe('Auth API (/api/auth)', () => {
  let ctx: TestContext;

  beforeAll(async () => {
    ctx = await createTestContext();
  });

  beforeEach(async () => {
    await ctx.resetDb();
  });

  afterAll(async () => {
    await ctx.close();
  });

  describe('POST /api/auth/register', () => {
    it('registers a new user, normalizes email, hashes password, and returns a JWT', async () => {
      const res = await request(ctx.app).post('/api/auth/register').send({
        name: 'Alice Walker',
        email: '  Alice@Example.COM ',
        password: 'Password123!',
      });

      expect(res.status).toBe(201);
      expect(res.body.token).toEqual(expect.any(String));
      expect(res.body.user).toEqual({
        id: expect.any(String),
        name: 'Alice Walker',
        email: 'alice@example.com',
        role: 'USER',
      });
      expect(res.body.user.passwordHash).toBeUndefined();
      expect(res.body.user.password).toBeUndefined();
    });

    it('always assigns USER role even if client sends role=ADMIN', async () => {
      const res = await request(ctx.app).post('/api/auth/register').send({
        name: 'Sneaky User',
        email: 'sneaky@example.com',
        password: 'Password123!',
        role: 'ADMIN',
      });

      expect(res.status).toBe(201);
      expect(res.body.user.role).toBe('USER');
    });

    it('rejects duplicate email case-insensitively with 409', async () => {
      await request(ctx.app).post('/api/auth/register').send({
        name: 'First User',
        email: 'dup@example.com',
        password: 'Password123!',
      });

      const res = await request(ctx.app).post('/api/auth/register').send({
        name: 'Second User',
        email: 'DUP@Example.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('EMAIL_ALREADY_EXISTS');
    });

    it('rejects invalid input with 400', async () => {
      const res = await request(ctx.app).post('/api/auth/register').send({
        name: '',
        email: 'not-an-email',
        password: 'short',
      });

      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      await request(ctx.app).post('/api/auth/register').send({
        name: 'Bob Builder',
        email: 'bob@example.com',
        password: 'Password123!',
      });
    });

    it('logs in an existing user case-insensitively and returns JWT', async () => {
      const res = await request(ctx.app).post('/api/auth/login').send({
        email: 'BOB@Example.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(200);
      expect(res.body.token).toEqual(expect.any(String));
      expect(res.body.user).toEqual({
        id: expect.any(String),
        name: 'Bob Builder',
        email: 'bob@example.com',
        role: 'USER',
      });
    });

    it('rejects wrong password with 401', async () => {
      const res = await request(ctx.app).post('/api/auth/login').send({
        email: 'bob@example.com',
        password: 'WrongPassword!',
      });

      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
    });

    it('rejects unknown email with 401', async () => {
      const res = await request(ctx.app).post('/api/auth/login').send({
        email: 'nobody@example.com',
        password: 'Password123!',
      });

      expect(res.status).toBe(401);
      expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
    });
  });

  describe('GET /api/auth/me', () => {
    it('returns the authenticated user profile for a valid JWT', async () => {
      const reg = await request(ctx.app).post('/api/auth/register').send({
        name: 'Carol Danvers',
        email: 'carol@example.com',
        password: 'Password123!',
      });

      const res = await request(ctx.app)
        .get('/api/auth/me')
        .set('Authorization', `Bearer ${reg.body.token}`);

      expect(res.status).toBe(200);
      expect(res.body.user).toEqual(reg.body.user);
    });

    it('rejects missing or invalid Bearer tokens with 401', async () => {
      const noHeader = await request(ctx.app).get('/api/auth/me');
      expect(noHeader.status).toBe(401);

      const badToken = await request(ctx.app)
        .get('/api/auth/me')
        .set('Authorization', 'Bearer not-a-real-token');
      expect(badToken.status).toBe(401);
    });
  });
});
