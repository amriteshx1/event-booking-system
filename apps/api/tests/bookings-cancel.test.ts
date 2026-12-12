import { eq } from 'drizzle-orm';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { events } from '@event-booking/db';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

const NON_EXISTENT_UUID = '00000000-0000-4000-8000-000000000000';

describe('Booking Cancellation API (POST /api/bookings/:id/cancel)', () => {
  let ctx: TestContext;
  let adminToken: string;
  let ownerToken: string;
  let otherUserToken: string;

  beforeAll(async () => {
    ctx = await createTestContext();
  });

  beforeEach(async () => {
    await ctx.resetDb();
    const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
    const owner = await createTestUser(ctx.dbClient.db, { role: 'USER' });
    const other = await createTestUser(ctx.dbClient.db, { role: 'USER' });
    adminToken = admin.token;
    ownerToken = owner.token;
    otherUserToken = other.token;
  });

  afterAll(async () => {
    await ctx.close();
  });

  async function createEventAndBooking(options: {
    seatsAvailable?: number;
    tickets?: number;
  } = {}) {
    const seatsAvailable = options.seatsAvailable ?? 10;
    const tickets = options.tickets ?? 3;

    const eventRes = await request(ctx.app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: `CNCL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        name: 'Theatre Premiere',
        venue: 'Royal Stage',
        category: 'theatre',
        dateTime: hoursFromNowIso(48),
        ticketPrice: 50,
        seatsAvailable,
      });

    const event = eventRes.body.event as { id: string };

    const bookRes = await request(ctx.app)
      .post(`/api/events/${event.id}/book`)
      .set('Authorization', `Bearer ${ownerToken}`)
      .send({ tickets });

    return {
      eventId: event.id,
      bookingId: bookRes.body.booking.id as string,
    };
  }

  it('rejects unauthenticated requests with 401', async () => {
    const { bookingId } = await createEventAndBooking();
    const res = await request(ctx.app).post(`/api/bookings/${bookingId}/cancel`);
    expect(res.status).toBe(401);
  });

  it('cancels a confirmed booking before event start and restores seats', async () => {
    const { eventId, bookingId } = await createEventAndBooking({
      seatsAvailable: 10,
      tickets: 3,
    });

    const res = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${ownerToken}`);

    expect(res.status).toBe(200);
    expect(res.body.booking).toMatchObject({
      id: bookingId,
      status: 'cancelled',
      cancelledAt: expect.any(String),
    });
    expect(res.body.event).toEqual({
      id: eventId,
      seatsAvailable: 10,
    });
  });

  it('forbids another user (and even an admin who did not make the booking) from cancelling it', async () => {
    const { bookingId } = await createEventAndBooking({
      seatsAvailable: 10,
      tickets: 2,
    });

    const otherRes = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${otherUserToken}`);
    expect(otherRes.status).toBe(403);

    const adminRes = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminRes.status).toBe(403);

    const eventsRes = await request(ctx.app)
      .get('/api/events')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(eventsRes.body.events[0].seatsAvailable).toBe(8);
  });

  it('rejects cancelling a booking twice without double-returning seats', async () => {
    const { bookingId } = await createEventAndBooking({
      seatsAvailable: 10,
      tickets: 4,
    });

    const first = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(first.status).toBe(200);
    expect(first.body.event.seatsAvailable).toBe(10);

    const second = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(second.status).toBe(409);
    expect(second.body.error.code).toBe('BOOKING_ALREADY_CANCELLED');

    const eventsRes = await request(ctx.app)
      .get('/api/events')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(eventsRes.body.events[0].seatsAvailable).toBe(10);
  });

  it('rejects cancelling a booking once the event has started', async () => {
    const { eventId, bookingId } = await createEventAndBooking({
      seatsAvailable: 10,
      tickets: 2,
    });

    // Move event start time into the past to simulate time passing after booking
    await ctx.dbClient.db
      .update(events)
      .set({ dateTime: new Date(Date.now() - 60_000) })
      .where(eq(events.id, eventId));

    const res = await request(ctx.app)
      .post(`/api/bookings/${bookingId}/cancel`)
      .set('Authorization', `Bearer ${ownerToken}`);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('EVENT_ALREADY_STARTED');

    const myBookings = await request(ctx.app)
      .get('/api/bookings/me')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(myBookings.body.bookings[0].status).toBe('confirmed');
  });

  it('returns 404 for non-existent booking and 400 for invalid UUID', async () => {
    const notFound = await request(ctx.app)
      .post(`/api/bookings/${NON_EXISTENT_UUID}/cancel`)
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(notFound.status).toBe(404);
    expect(notFound.body.error.code).toBe('BOOKING_NOT_FOUND');

    const badId = await request(ctx.app)
      .post('/api/bookings/invalid-uuid/cancel')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(badId.status).toBe(400);
  });

  it('prevents duplicate cancellation and double seat restoration under concurrent requests', async () => {
    const { bookingId } = await createEventAndBooking({
      seatsAvailable: 10,
      tickets: 4,
    });

    const responses = await Promise.all(
      Array.from({ length: 5 }, () =>
        request(ctx.app)
          .post(`/api/bookings/${bookingId}/cancel`)
          .set('Authorization', `Bearer ${ownerToken}`)
      )
    );

    const succeeded = responses.filter((r) => r.status === 200);
    const conflicted = responses.filter((r) => r.status === 409);

    expect(succeeded).toHaveLength(1);
    expect(conflicted).toHaveLength(4);
    expect(
      conflicted.every((r) => r.body.error.code === 'BOOKING_ALREADY_CANCELLED')
    ).toBe(true);

    const eventsRes = await request(ctx.app)
      .get('/api/events')
      .set('Authorization', `Bearer ${ownerToken}`);
    expect(eventsRes.body.events[0].seatsAvailable).toBe(10);
  });
});
