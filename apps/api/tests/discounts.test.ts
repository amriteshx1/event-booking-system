import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

describe('Event Discounts API (Events, Search & Bookings)', () => {
  let ctx: TestContext;
  let adminToken: string;
  let userToken: string;

  beforeAll(async () => {
    ctx = await createTestContext();
  });

  beforeEach(async () => {
    await ctx.resetDb();
    const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
    const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });
    adminToken = admin.token;
    userToken = user.token;
  });

  afterAll(async () => {
    await ctx.close();
  });

  async function createDiscountedEvent(overrides: Record<string, unknown> = {}) {
    return request(ctx.app)
      .post('/api/events')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        eventCode: `DISC-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        name: 'Discounted Gala',
        venue: 'Grand Hall',
        category: 'concert',
        dateTime: hoursFromNowIso(48),
        ticketPrice: 100,
        seatsAvailable: 20,
        ...overrides,
      });
  }

  it('creates an event with decimal discountPercentage and exposes discountedPrice', async () => {
    const res = await createDiscountedEvent({
      ticketPrice: 100,
      discountPercentage: 25.5,
    });

    expect(res.status).toBe(201);
    expect(res.body.event).toMatchObject({
      ticketPrice: 100,
      discountPercentage: 25.5,
      discountedPrice: 74.5,
    });
  });

  it('defaults discountPercentage to 0 when omitted', async () => {
    const res = await createDiscountedEvent({ ticketPrice: 50 });

    expect(res.status).toBe(201);
    expect(res.body.event).toMatchObject({
      ticketPrice: 50,
      discountPercentage: 0,
      discountedPrice: 50,
    });
  });

  it('rejects invalid discountPercentage values on create with 400', async () => {
    for (const badDiscount of [-1, 100.01, 225.5, 12.345, '10']) {
      const res = await createDiscountedEvent({
        discountPercentage: badDiscount,
      });
      expect(res.status).toBe(400);
    }
  });

  it('allows admin to update discountPercentage via PUT /api/events/:id and rejects invalid values', async () => {
    const created = await createDiscountedEvent({
      ticketPrice: 80,
      discountPercentage: 10,
    });
    const eventId = created.body.event.id as string;

    const updated = await request(ctx.app)
      .put(`/api/events/${eventId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ discountPercentage: 25 });

    expect(updated.status).toBe(200);
    expect(updated.body.event).toMatchObject({
      ticketPrice: 80,
      discountPercentage: 25,
      discountedPrice: 60,
    });

    const invalid = await request(ctx.app)
      .put(`/api/events/${eventId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ discountPercentage: 150 });
    expect(invalid.status).toBe(400);
  });

  it('charges discounted price on booking with exact cent arithmetic and stores immutable snapshot', async () => {
    const created = await createDiscountedEvent({
      ticketPrice: 19.99,
      discountPercentage: 10,
      seatsAvailable: 10,
    });
    const eventId = created.body.event.id as string;

    const bookRes = await request(ctx.app)
      .post(`/api/events/${eventId}/book`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ tickets: 3 });

    expect(bookRes.status).toBe(201);
    expect(bookRes.body.booking).toMatchObject({
      tickets: 3,
      unitPrice: 19.99,
      discountPercentage: 10,
      discountedUnitPrice: 17.99,
      totalPrice: 53.97,
      status: 'confirmed',
    });

    // Admin removes discount later — booking history must stay immutable
    await request(ctx.app)
      .put(`/api/events/${eventId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ discountPercentage: 0, ticketPrice: 50 });

    const historyRes = await request(ctx.app)
      .get('/api/bookings/me')
      .set('Authorization', `Bearer ${userToken}`);

    expect(historyRes.status).toBe(200);
    expect(historyRes.body.bookings[0]).toMatchObject({
      unitPrice: 19.99,
      discountPercentage: 10,
      discountedUnitPrice: 17.99,
      totalPrice: 53.97,
    });
  });

  it('supports 100% discount (free ticket = $0.00)', async () => {
    const created = await createDiscountedEvent({
      ticketPrice: 49.99,
      discountPercentage: 100,
    });
    const eventId = created.body.event.id as string;

    const bookRes = await request(ctx.app)
      .post(`/api/events/${eventId}/book`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ tickets: 2 });

    expect(bookRes.status).toBe(201);
    expect(bookRes.body.booking).toMatchObject({
      unitPrice: 49.99,
      discountPercentage: 100,
      discountedUnitPrice: 0,
      totalPrice: 0,
    });
  });

  it('filters GET /api/events/search minPrice/maxPrice by effective discounted price', async () => {
    await createDiscountedEvent({
      eventCode: 'FULL-100',
      ticketPrice: 100,
      discountPercentage: 0,
    });
    await createDiscountedEvent({
      eventCode: 'DISC-70',
      ticketPrice: 100,
      discountPercentage: 30, // effective price = $70.00
    });

    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({ minPrice: '65', maxPrice: '75' })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(
      res.body.events.map((e: { eventCode: string }) => e.eventCode)
    ).toEqual(['DISC-70']);
  });
});
