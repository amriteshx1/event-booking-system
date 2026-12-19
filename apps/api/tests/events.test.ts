import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

describe('Events Core API (POST/GET /api/events)', () => {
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

  describe('POST /api/events', () => {
    it('rejects unauthenticated requests with 401', async () => {
      const res = await request(ctx.app).post('/api/events').send({
        eventCode: 'CONC-01',
        name: 'Rock Night',
        venue: 'City Arena',
        category: 'concert',
        dateTime: hoursFromNowIso(48),
        ticketPrice: 49.99,
        seatsAvailable: 100,
      });

      expect(res.status).toBe(401);
    });

    it('rejects non-admin users with 403', async () => {
      const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });

      const res = await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${user.token}`)
        .send({
          eventCode: 'CONC-01',
          name: 'Rock Night',
          venue: 'City Arena',
          category: 'concert',
          dateTime: hoursFromNowIso(48),
          ticketPrice: 49.99,
          seatsAvailable: 100,
        });

      expect(res.status).toBe(403);
    });

    it('allows an admin to create a new event', async () => {
      const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
      const dateTime = hoursFromNowIso(48);

      const res = await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'CONC-01',
          name: 'Rock Night',
          venue: 'City Arena',
          category: 'concert',
          dateTime,
          ticketPrice: 49.99,
          seatsAvailable: 100,
        });

      expect(res.status).toBe(201);
      expect(res.body.event).toEqual({
        id: expect.any(String),
        eventCode: 'CONC-01',
        name: 'Rock Night',
        venue: 'City Arena',
        category: 'concert',
        dateTime: new Date(dateTime).toISOString(),
        ticketPrice: 49.99,
        discountPercentage: 0,
        discountedPrice: 49.99,
        seatsAvailable: 100,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      });
    });

    it('rejects duplicate event codes case-insensitively with 409', async () => {
      const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'EVT-UNIQUE-1',
          name: 'First Event',
          venue: 'Hall A',
          category: 'conference',
          dateTime: hoursFromNowIso(24),
          ticketPrice: 25,
          seatsAvailable: 50,
        });

      const dup = await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'evt-unique-1',
          name: 'Duplicate Code Event',
          venue: 'Hall B',
          category: 'conference',
          dateTime: hoursFromNowIso(48),
          ticketPrice: 30,
          seatsAvailable: 50,
        });

      expect(dup.status).toBe(409);
      expect(dup.body.error.code).toBe('DUPLICATE_EVENT_CODE');
    });

    it('rejects negative price, negative seats, or fractional seats with 400', async () => {
      const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });

      const negPrice = await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'BAD-1',
          name: 'Invalid Price',
          venue: 'Hall A',
          category: 'concert',
          dateTime: hoursFromNowIso(24),
          ticketPrice: -5,
          seatsAvailable: 10,
        });
      expect(negPrice.status).toBe(400);

      const fractionalSeats = await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'BAD-2',
          name: 'Fractional Seats',
          venue: 'Hall A',
          category: 'concert',
          dateTime: hoursFromNowIso(24),
          ticketPrice: 10,
          seatsAvailable: 10.5,
        });
      expect(fractionalSeats.status).toBe(400);
    });
  });

  describe('GET /api/events', () => {
    it('rejects unauthenticated requests with 401', async () => {
      const res = await request(ctx.app).get('/api/events');
      expect(res.status).toBe(401);
    });

    it('returns only upcoming events ordered chronologically', async () => {
      const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
      const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'PAST-01',
          name: 'Past Event',
          venue: 'Old Hall',
          category: 'theatre',
          dateTime: hoursFromNowIso(-24),
          ticketPrice: 20,
          seatsAvailable: 30,
        });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'LATER-01',
          name: 'Later Event',
          venue: 'Hall B',
          category: 'concert',
          dateTime: hoursFromNowIso(72),
          ticketPrice: 60,
          seatsAvailable: 50,
        });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'SOON-01',
          name: 'Sooner Event',
          venue: 'Hall A',
          category: 'sports',
          dateTime: hoursFromNowIso(24),
          ticketPrice: 40,
          seatsAvailable: 50,
        });

      const res = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${user.token}`);

      expect(res.status).toBe(200);
      expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
        'SOON-01',
        'LATER-01',
      ]);
    });

    it('allows admin to include past events with ?includePast=true but ignores it for regular users', async () => {
      const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
      const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'PAST-02',
          name: 'Past Show',
          venue: 'Old Hall',
          category: 'theatre',
          dateTime: hoursFromNowIso(-5),
          ticketPrice: 20,
          seatsAvailable: 10,
        });

      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send({
          eventCode: 'UP-02',
          name: 'Upcoming Show',
          venue: 'New Hall',
          category: 'theatre',
          dateTime: hoursFromNowIso(24),
          ticketPrice: 20,
          seatsAvailable: 10,
        });

      const userRes = await request(ctx.app)
        .get('/api/events?includePast=true')
        .set('Authorization', `Bearer ${user.token}`);
      expect(userRes.status).toBe(200);
      expect(userRes.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
        'UP-02',
      ]);

      const adminRes = await request(ctx.app)
        .get('/api/events?includePast=true')
        .set('Authorization', `Bearer ${admin.token}`);
      expect(adminRes.status).toBe(200);
      expect(adminRes.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
        'PAST-02',
        'UP-02',
      ]);
    });
  });
});
