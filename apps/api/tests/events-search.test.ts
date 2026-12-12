import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestUser, hoursFromNowIso } from './helpers.js';
import { createTestContext, type TestContext } from './setup.js';

describe('Event Search API (GET /api/events/search)', () => {
  let ctx: TestContext;
  let userToken: string;

  beforeAll(async () => {
    ctx = await createTestContext();
  });

  beforeEach(async () => {
    await ctx.resetDb();
    const admin = await createTestUser(ctx.dbClient.db, { role: 'ADMIN' });
    const user = await createTestUser(ctx.dbClient.db, { role: 'USER' });
    userToken = user.token;

    const fixtures = [
      {
        eventCode: 'SRCH-01',
        name: 'Summer Jazz Festival',
        venue: 'Harbor Amphitheatre',
        category: 'concert',
        dateTime: '2027-06-10T19:00:00.000Z',
        ticketPrice: 75,
        seatsAvailable: 100,
      },
      {
        eventCode: 'SRCH-02',
        name: 'Winter Rock Jam',
        venue: 'Grand Arena',
        category: 'concert',
        dateTime: '2027-12-05T20:00:00.000Z',
        ticketPrice: 120,
        seatsAvailable: 80,
      },
      {
        eventCode: 'SRCH-03',
        name: 'TypeScript Conf 2027',
        venue: 'Harbor Convention Hall',
        category: 'conference',
        dateTime: '2027-07-15T09:00:00.000Z',
        ticketPrice: 250,
        seatsAvailable: 200,
      },
      {
        eventCode: 'SRCH-04',
        name: 'City Marathon Cup',
        venue: 'National Stadium',
        category: 'sports',
        dateTime: '2027-06-20T07:00:00.000Z',
        ticketPrice: 35,
        seatsAvailable: 500,
      },
      {
        eventCode: 'SRCH-PAST',
        name: 'Archive Jazz Gala',
        venue: 'Old Opera House',
        category: 'concert',
        dateTime: hoursFromNowIso(-48),
        ticketPrice: 40,
        seatsAvailable: 10,
      },
    ];

    for (const fixture of fixtures) {
      await request(ctx.app)
        .post('/api/events')
        .set('Authorization', `Bearer ${admin.token}`)
        .send(fixture);
    }
  });

  afterAll(async () => {
    await ctx.close();
  });

  it('rejects unauthenticated requests with 401', async () => {
    const res = await request(ctx.app).get('/api/events/search?name=jazz');
    expect(res.status).toBe(401);
  });

  it('searches by name case-insensitively with partial match', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({ name: 'JAZZ' })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-PAST',
      'SRCH-01',
    ]);
  });

  it('searches by venue case-insensitively with partial match', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({ venue: 'harbor' })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-01',
      'SRCH-03',
    ]);
  });

  it('filters by category case-insensitively', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({ category: 'CONFERENCE' })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-03',
    ]);
  });

  it('filters by date range inclusively', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({
        startDate: '2027-06-10T19:00:00.000Z',
        endDate: '2027-07-01T00:00:00.000Z',
      })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-01',
      'SRCH-04',
    ]);
  });

  it('filters by price range inclusively', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({ minPrice: '40', maxPrice: '120' })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-PAST',
      'SRCH-01',
      'SRCH-02',
    ]);
  });

  it('combines multiple filters using AND logic', async () => {
    const res = await request(ctx.app)
      .get('/api/events/search')
      .query({
        category: 'concert',
        venue: 'harbor',
        minPrice: '50',
        maxPrice: '100',
        startDate: '2027-01-01T00:00:00.000Z',
        endDate: '2027-12-31T23:59:59.000Z',
      })
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.events.map((e: { eventCode: string }) => e.eventCode)).toEqual([
      'SRCH-01',
    ]);
  });

  it('rejects invalid price or date ranges with 400', async () => {
    const badPriceRange = await request(ctx.app)
      .get('/api/events/search')
      .query({ minPrice: '100', maxPrice: '50' })
      .set('Authorization', `Bearer ${userToken}`);
    expect(badPriceRange.status).toBe(400);

    const badDateRange = await request(ctx.app)
      .get('/api/events/search')
      .query({
        startDate: '2027-08-01T00:00:00.000Z',
        endDate: '2027-07-01T00:00:00.000Z',
      })
      .set('Authorization', `Bearer ${userToken}`);
    expect(badDateRange.status).toBe(400);

    const badDateValue = await request(ctx.app)
      .get('/api/events/search')
      .query({ startDate: 'not-a-date' })
      .set('Authorization', `Bearer ${userToken}`);
    expect(badDateValue.status).toBe(400);
  });
});
