import { and, asc, eq, gt, gte, ilike, lte, ne, type SQL, sql } from 'drizzle-orm';
import { bookings, type Database, type Event, events } from '@event-booking/db';
import { AppError } from '../../errors/app-error.js';
import { fromMoneyString, toMoneyString } from '../../utils/money.js';
import type {
  CreateEventInput,
  SearchEventsQuery,
  UpdateEventInput,
} from './events.schema.js';

export interface SerializedEvent {
  id: string;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
  createdAt: string;
  updatedAt: string;
}

export function serializeEvent(event: Event): SerializedEvent {
  return {
    id: event.id,
    eventCode: event.eventCode,
    name: event.name,
    venue: event.venue,
    category: event.category,
    dateTime: event.dateTime.toISOString(),
    ticketPrice: fromMoneyString(event.ticketPrice),
    seatsAvailable: event.seatsAvailable,
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  };
}

export class EventsService {
  constructor(private readonly db: Database) {}

  async createEvent(input: CreateEventInput): Promise<SerializedEvent> {
    const existing = await this.db
      .select({ id: events.id })
      .from(events)
      .where(sql`lower(${events.eventCode}) = ${input.eventCode.toLowerCase()}`)
      .limit(1);

    if (existing.length > 0) {
      throw AppError.conflict(
        `An event with code "${input.eventCode}" already exists.`,
        'DUPLICATE_EVENT_CODE'
      );
    }

    const [created] = await this.db
      .insert(events)
      .values({
        eventCode: input.eventCode,
        name: input.name,
        venue: input.venue,
        category: input.category,
        dateTime: input.dateTime,
        ticketPrice: toMoneyString(input.ticketPrice),
        seatsAvailable: input.seatsAvailable,
      })
      .returning();

    if (!created) {
      throw new Error('Failed to create event.');
    }

    return serializeEvent(created);
  }

  async listEvents(options: { includePast: boolean }): Promise<SerializedEvent[]> {
    const rows = options.includePast
      ? await this.db.select().from(events).orderBy(asc(events.dateTime))
      : await this.db
          .select()
          .from(events)
          .where(gt(events.dateTime, new Date()))
          .orderBy(asc(events.dateTime));

    return rows.map(serializeEvent);
  }

  async searchEvents(query: SearchEventsQuery): Promise<SerializedEvent[]> {
    const conditions: SQL[] = [];

    if (query.name) {
      conditions.push(ilike(events.name, `%${query.name}%`));
    }
    if (query.venue) {
      conditions.push(ilike(events.venue, `%${query.venue}%`));
    }
    if (query.category) {
      conditions.push(
        sql`lower(${events.category}) = ${query.category.toLowerCase()}`
      );
    }
    if (query.startDate) {
      conditions.push(gte(events.dateTime, query.startDate));
    }
    if (query.endDate) {
      conditions.push(lte(events.dateTime, query.endDate));
    }
    if (query.minPrice !== undefined) {
      conditions.push(gte(events.ticketPrice, toMoneyString(query.minPrice)));
    }
    if (query.maxPrice !== undefined) {
      conditions.push(lte(events.ticketPrice, toMoneyString(query.maxPrice)));
    }

    const rows =
      conditions.length > 0
        ? await this.db
            .select()
            .from(events)
            .where(and(...conditions))
            .orderBy(asc(events.dateTime))
        : await this.db.select().from(events).orderBy(asc(events.dateTime));

    return rows.map(serializeEvent);
  }

  async updateEvent(
    eventId: string,
    input: UpdateEventInput
  ): Promise<SerializedEvent> {
    const [existing] = await this.db
      .select()
      .from(events)
      .where(eq(events.id, eventId))
      .limit(1);

    if (!existing) {
      throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
    }

    if (input.eventCode !== undefined) {
      const duplicate = await this.db
        .select({ id: events.id })
        .from(events)
        .where(
          and(
            sql`lower(${events.eventCode}) = ${input.eventCode.toLowerCase()}`,
            ne(events.id, eventId)
          )
        )
        .limit(1);

      if (duplicate.length > 0) {
        throw AppError.conflict(
          `An event with code "${input.eventCode}" already exists.`,
          'DUPLICATE_EVENT_CODE'
        );
      }
    }

    const updateValues: Partial<typeof events.$inferInsert> = {
      updatedAt: new Date(),
    };
    if (input.eventCode !== undefined) updateValues.eventCode = input.eventCode;
    if (input.name !== undefined) updateValues.name = input.name;
    if (input.venue !== undefined) updateValues.venue = input.venue;
    if (input.category !== undefined) updateValues.category = input.category;
    if (input.dateTime !== undefined) updateValues.dateTime = input.dateTime;
    if (input.ticketPrice !== undefined) {
      updateValues.ticketPrice = toMoneyString(input.ticketPrice);
    }

    const [updated] = await this.db
      .update(events)
      .set(updateValues)
      .where(eq(events.id, eventId))
      .returning();

    if (!updated) {
      throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
    }

    return serializeEvent(updated);
  }

  async deleteEvent(eventId: string): Promise<void> {
    const [existing] = await this.db
      .select({ id: events.id })
      .from(events)
      .where(eq(events.id, eventId))
      .limit(1);

    if (!existing) {
      throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
    }

    const existingBooking = await this.db
      .select({ id: bookings.id })
      .from(bookings)
      .where(eq(bookings.eventId, eventId))
      .limit(1);

    if (existingBooking.length > 0) {
      throw AppError.conflict(
        'Cannot delete an event that has existing bookings.',
        'EVENT_HAS_BOOKINGS'
      );
    }

    await this.db.delete(events).where(eq(events.id, eventId));
  }

  async addSeats(eventId: string, seats: number): Promise<SerializedEvent> {
    const [updated] = await this.db
      .update(events)
      .set({
        seatsAvailable: sql`${events.seatsAvailable} + ${seats}`,
        updatedAt: new Date(),
      })
      .where(eq(events.id, eventId))
      .returning();

    if (!updated) {
      throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
    }

    return serializeEvent(updated);
  }
}
