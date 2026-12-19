import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { bookings } from '@event-booking/db';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

const NON_EXISTENT_UUID = '00000000-0000-4000-8000-000000000000';

describe('Admin Event Operations (PUT/DELETE /api/events/:id, POST /add-seats)', () => {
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

  async function createSampleEvent(overrides: Record<string, unknown> = {}) {
    const res = await request(ctx.app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: 'ADM-01',
        name: 'Original Name',
        venue: 'Original Venue',
        category: 'concert',
        dateTime: hoursFromNowIso(48),
        ticketPrice: 50,
        seatsAvailable: 100,
        ...overrides,
      });
    return res.body.event as {
      id: string;
      eventCode: string;
      seatsAvailable: number;
    };
  }

  describe('PUT /api/events/:id', () => {
    it('rejects non-admin users with 403', async () => {
      const event = await createSampleEvent();
      const res = await request(ctx.app)
        .put(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ name: 'Hacked Name' });

      expect(res.status).toBe(403);
    });

    it('updates allowed event details and allows keeping the same eventCode', async () => {
      const event = await createSampleEvent();
      const newDate = hoursFromNowIso(96);

      const res = await request(ctx.app)
        .put(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          eventCode: 'adm-01',
          name: 'Updated Concert',
          venue: 'New Stadium',
          category: 'sports',
          dateTime: newDate,
          ticketPrice: 89.5,
        });

      expect(res.status).toBe(200);
      expect(res.body.event).toMatchObject({
        id: event.id,
        eventCode: 'adm-01',
        name: 'Updated Concert',
        venue: 'New Stadium',
        category: 'sports',
        dateTime: new Date(newDate).toISOString(),
        ticketPrice: 89.5,
        seatsAvailable: 100,
      });
    });

    it('rejects direct modification of seatsAvailable with 400', async () => {
      const event = await createSampleEvent({ seatsAvailable: 100 });

      const res = await request(ctx.app)
        .put(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Try Seat Edit',
          seatsAvailable: 999,
        });

      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('rejects updating eventCode to a code already used by another event with 409', async () => {
      const first = await createSampleEvent({ eventCode: 'CODE-A' });
      await createSampleEvent({ eventCode: 'CODE-B' });

      const res = await request(ctx.app)
        .put(`/api/events/${first.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ eventCode: 'code-b' });

      expect(res.status).toBe(409);
      expect(res.body.error.code).toBe('DUPLICATE_EVENT_CODE');
    });

    it('returns 404 for a non-existent event ID and 400 for invalid UUID', async () => {
      const notFound = await request(ctx.app)
        .put(`/api/events/${NON_EXISTENT_UUID}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Ghost Event' });
      expect(notFound.status).toBe(404);
      expect(notFound.body.error.code).toBe('EVENT_NOT_FOUND');

      const badId = await request(ctx.app)
        .put('/api/events/not-a-uuid')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Bad ID' });
      expect(badId.status).toBe(400);
    });
  });

  describe('DELETE /api/events/:id', () => {
    it('rejects non-admin users with 403', async () => {
      const event = await createSampleEvent();
      const res = await request(ctx.app)
        .delete(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.status).toBe(403);
    });

    it('deletes an event that has no bookings', async () => {
      const event = await createSampleEvent();

      const delRes = await request(ctx.app)
        .delete(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(delRes.status).toBe(200);

      const listRes = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(listRes.body.events).toHaveLength(0);
    });

    it('rejects deleting an event with existing bookings with 409 and preserves the event', async () => {
      const event = await createSampleEvent();

      await ctx.dbClient.db.insert(bookings).values({
        userId,
        eventId: event.id,
        tickets: 2,
        unitPrice: '50.00',
        discountedUnitPrice: '50.00',
        totalPrice: '100.00',
        status: 'confirmed',
      });

      const delRes = await request(ctx.app)
        .delete(`/api/events/${event.id}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(delRes.status).toBe(409);
      expect(delRes.body.error.code).toBe('EVENT_HAS_BOOKINGS');

      const listRes = await request(ctx.app)
        .get('/api/events')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(listRes.body.events).toHaveLength(1);
    });

    it('returns 404 when deleting a non-existent event', async () => {
      const res = await request(ctx.app)
        .delete(`/api/events/${NON_EXISTENT_UUID}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('EVENT_NOT_FOUND');
    });
  });

  describe('POST /api/events/:id/add-seats', () => {
    it('rejects non-admin users with 403', async () => {
      const event = await createSampleEvent();
      const res = await request(ctx.app)
        .post(`/api/events/${event.id}/add-seats`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({ seats: 50 });

      expect(res.status).toBe(403);
    });

    it('atomically adds seats to an event for an admin', async () => {
      const event = await createSampleEvent({ seatsAvailable: 25 });

      const res = await request(ctx.app)
        .post(`/api/events/${event.id}/add-seats`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ seats: 50 });

      expect(res.status).toBe(200);
      expect(res.body.event.seatsAvailable).toBe(75);
    });

    it('rejects zero, negative, or fractional seat counts with 400', async () => {
      const event = await createSampleEvent({ seatsAvailable: 25 });

      for (const badSeats of [0, -10, 5.5, '50']) {
        const res = await request(ctx.app)
          .post(`/api/events/${event.id}/add-seats`)
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ seats: badSeats });
        expect(res.status).toBe(400);
      }
    });

    it('returns 404 when adding seats to a non-existent event', async () => {
      const res = await request(ctx.app)
        .post(`/api/events/${NON_EXISTENT_UUID}/add-seats`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ seats: 10 });

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('EVENT_NOT_FOUND');
    });
  });
});
