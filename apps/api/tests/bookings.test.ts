import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

const NON_EXISTENT_UUID = '00000000-0000-4000-8000-000000000000';

describe('Bookings API (POST /api/events/:id/book, GET /api/bookings/me)', () => {
  let ctx: TestContext;
  let adminToken: string;
  let userToken: string;
  let userId: string;

  beforeAll(async () => {
    ctx = await createTestContext();
  });

  beforeEach(async () => {
    await ctx.resetDb();
    const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
    const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });
    adminToken = admin.token;
    userToken = user.token;
    userId = user.id;
  });

  afterAll(async () => {
    await ctx.close();
  });

  async function createEvent(overrides: Record<string, unknown> = {}) {
    const res = await request(ctx.app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: `BK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        name: 'Symphony Night',
        venue: 'City Hall',
        category: 'concert',
        dateTime: hoursFromNowIso(48),
        ticketPrice: 19.99,
        seatsAvailable: 10,
        ...overrides,
      });
    return res.body.event as {
      id: string;
      eventCode: string;
      seatsAvailable: number;
    };
  }

  describe('POST /api/events/:id/book', () => {
    it('rejects unauthenticated requests with 401', async () => {
      const event = await createEvent();
      const res = await request(ctx.app)
        .post(`/api/events/${event.id}/book`)
        .send({ tickets: 2 });

      expect(res.status).toBe(401);
    });

    it('books tickets, decrements seats, and calculates exact totalPrice without float drift', async () => {
      const event = await createEvent({ ticketPrice: 19.99, seatsAvailable: 10 });

      const res = await request(ctx.app)
        .post(`/api/events/${event.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 3 });

      expect(res.status).toBe(201);
      expect(res.body.booking).toMatchObject({
        id: expect.any(String),
        userId,
        eventId: event.id,
        tickets: 3,
        unitPrice: 19.99,
        totalPrice: 59.97,
        status: 'confirmed',
        bookedAt: expect.any(String),
        cancelledAt: null,
      });
      expect(res.body.event).toEqual({
        id: event.id,
        seatsAvailable: 7,
      });
    });

    it('preserves historical booking price snapshot if admin later updates event ticketPrice', async () => {
      const event = await createEvent({ ticketPrice: 40, seatsAvailable: 10 });

      const bookRes = await request(ctx.app)
        .post(`/api/events/${event.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 2 });
      expect(bookRes.status).toBe(201);
      expect(bookRes.body.booking.totalPrice).toBe(80);

      await request(ctx.app)
        .put(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ ticketPrice: 100 });

      const myBookings = await request(ctx.app)
        .get('/api/bookings/me')
        .set('Authorization', `Bearer ${userToken}`);
      expect(myBookings.status).toBe(200);
      expect(myBookings.body.bookings[0].totalPrice).toBe(80);
      expect(myBookings.body.bookings[0].unitPrice).toBe(40);
    });

    it('rejects invalid ticket counts (0, negative, float, string) without changing seats', async () => {
      const event = await createEvent({ seatsAvailable: 10 });

      for (const badTickets of [0, -1, 1.5, '2']) {
        const res = await request(ctx.app)
          .post(`/api/events/${event.id}/book`)
          .set('Authorization', `Bearer ${userToken}`)
          .send({ tickets: badTickets });
        expect(res.status).toBe(400);
      }

      const listRes = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      expect(listRes.body.events[0].seatsAvailable).toBe(10);
    });

    it('rejects booking when requested tickets exceed available seats without changing seats', async () => {
      const event = await createEvent({ seatsAvailable: 3 });

      const res = await request(ctx.app)
        .post(`/api/events/${event.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 4 });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('INSUFFICIENT_SEATS');

      const listRes = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${userToken}`);
      expect(listRes.body.events[0].seatsAvailable).toBe(3);
    });

    it('rejects booking an event whose date and time have already passed', async () => {
      const pastEvent = await createEvent({
        dateTime: hoursFromNowIso(-2),
        seatsAvailable: 20,
      });

      const res = await request(ctx.app)
        .post(`/api/events/${pastEvent.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 1 });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('EVENT_ALREADY_STARTED');
    });

    it('returns 404 when booking a non-existent event', async () => {
      const res = await request(ctx.app)
        .post(`/api/events/${NON_EXISTENT_UUID}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 1 });

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('EVENT_NOT_FOUND');
    });

    it('prevents overbooking under concurrent booking requests', async () => {
      const event = await createEvent({ seatsAvailable: 5, ticketPrice: 25 });

      const users = await Promise.all(
        Array.from({ length: 6 }, () =>
          createTestUser(ctx.dbClient.db, { role: 'USER' })
        )
      );

      const responses = await Promise.all(
        users.map((u) =>
          request(ctx.app)
            .post(`/api/events/${event.id}/book`)
            .set('Authorization', `Bearer ${u.token}`)
            .send({ tickets: 2 })
        )
      );

      const succeeded = responses.filter((r) => r.status === 201);
      const conflicted = responses.filter((r) => r.status === 409);

      expect(succeeded).toHaveLength(2);
      expect(conflicted).toHaveLength(4);
      expect(
        conflicted.every((r) => r.body.error.code === 'INSUFFICIENT_SEATS')
      ).toBe(true);

      const eventsRes = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(eventsRes.body.events[0].seatsAvailable).toBe(1);
    });
  });

  describe('GET /api/bookings/me', () => {
    it('rejects unauthenticated requests with 401', async () => {
      const res = await request(ctx.app).get('/api/bookings/me');
      expect(res.status).toBe(401);
    });

    it('returns only the logged-in user bookings with embedded event details in descending order', async () => {
      const otherUser = await createTestUser(ctx.dbClient.db, { role: 'USER' });
      const ev1 = await createEvent({ eventCode: 'EV-1', name: 'First Show' });
      const ev2 = await createEvent({ eventCode: 'EV-2', name: 'Second Show' });

      await request(ctx.app)
        .post(`/api/events/${ev1.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 1 });

      await request(ctx.app)
        .post(`/api/events/${ev2.id}/book`)
        .set('Authorization', `Bearer ${otherUser.token}`)
        .send({ tickets: 2 });

      await request(ctx.app)
        .post(`/api/events/${ev2.id}/book`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ tickets: 3 });

      const res = await request(ctx.app)
        .get('/api/bookings/me')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.status).toBe(200);
      expect(res.body.bookings).toHaveLength(2);
      expect(res.body.bookings[0].event.eventCode).toBe('EV-2');
      expect(res.body.bookings[0].tickets).toBe(3);
      expect(res.body.bookings[1].event.eventCode).toBe('EV-1');
      expect(res.body.bookings[1].tickets).toBe(1);
      expect(
        res.body.bookings.every((b: { userId: string }) => b.userId === userId)
      ).toBe(true);
    });
  });
});
