import { asc, gt, sql } from 'drizzle-orm';
import { type Database, type Event, events } from '@event-booking/db';
import { AppError } from '../../errors/app-error.js';
import { fromMoneyString, toMoneyString } from '../../utils/money.js';
import type { CreateEventInput } from './events.schema.js';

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
}
