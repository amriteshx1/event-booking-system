import { relations, sql } from 'drizzle-orm';
import {
  check,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['USER', 'ADMIN']);

export const bookingStatusEnum = pgEnum('booking_status', [
  'confirmed',
  'cancelled',
]);

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 120 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    passwordHash: text('password_hash').notNull(),
    role: userRoleEnum('role').default('USER').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('users_email_lower_unique').on(sql`lower(${table.email})`),
  ]
);

export const events = pgTable(
  'events',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    eventCode: varchar('event_code', { length: 64 }).notNull(),
    name: varchar('name', { length: 200 }).notNull(),
    venue: varchar('venue', { length: 200 }).notNull(),
    category: varchar('category', { length: 80 }).notNull(),
    dateTime: timestamp('date_time', { withTimezone: true }).notNull(),
    ticketPrice: numeric('ticket_price', { precision: 10, scale: 2 }).notNull(),
    discountPercentage: numeric('discount_percentage', {
      precision: 5,
      scale: 2,
    })
      .default('0.00')
      .notNull(),
    seatsAvailable: integer('seats_available').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('events_event_code_lower_unique').on(
      sql`lower(${table.eventCode})`
    ),
    index('events_date_time_idx').on(table.dateTime),
    index('events_category_idx').on(table.category),
    index('events_ticket_price_idx').on(table.ticketPrice),
    index('events_discount_percentage_idx').on(table.discountPercentage),
    index('events_effective_price_idx').on(
      sql`round(${table.ticketPrice} * (100 - ${table.discountPercentage}) / 100.0, 2)`
    ),
    check('events_ticket_price_non_negative', sql`${table.ticketPrice} >= 0`),
    check(
      'events_discount_percentage_range',
      sql`${table.discountPercentage} >= 0 AND ${table.discountPercentage} <= 100`
    ),
    check(
      'events_seats_available_non_negative',
      sql`${table.seatsAvailable} >= 0`
    ),
  ]
);

export const bookings = pgTable(
  'bookings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'restrict' }),
    eventId: uuid('event_id')
      .notNull()
      .references(() => events.id, { onDelete: 'restrict' }),
    tickets: integer('tickets').notNull(),
    unitPrice: numeric('unit_price', { precision: 10, scale: 2 }).notNull(),
    discountPercentage: numeric('discount_percentage', {
      precision: 5,
      scale: 2,
    })
      .default('0.00')
      .notNull(),
    discountedUnitPrice: numeric('discounted_unit_price', {
      precision: 10,
      scale: 2,
    }).notNull(),
    totalPrice: numeric('total_price', { precision: 14, scale: 2 }).notNull(),
    status: bookingStatusEnum('status').default('confirmed').notNull(),
    bookedAt: timestamp('booked_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
  },
  (table) => [
    index('bookings_user_booked_at_idx').on(table.userId, table.bookedAt.desc()),
    index('bookings_event_id_idx').on(table.eventId),
    check('bookings_tickets_positive', sql`${table.tickets} >= 1`),
    check('bookings_unit_price_non_negative', sql`${table.unitPrice} >= 0`),
    check(
      'bookings_discount_percentage_range',
      sql`${table.discountPercentage} >= 0 AND ${table.discountPercentage} <= 100`
    ),
    check(
      'bookings_discounted_unit_price_non_negative',
      sql`${table.discountedUnitPrice} >= 0`
    ),
    check('bookings_total_price_non_negative', sql`${table.totalPrice} >= 0`),
  ]
);

export const usersRelations = relations(users, ({ many }) => ({
  bookings: many(bookings),
}));

export const eventsRelations = relations(events, ({ many }) => ({
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
  event: one(events, {
    fields: [bookings.eventId],
    references: [events.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type UserRole = (typeof userRoleEnum.enumValues)[number];

export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;

export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type BookingStatus = (typeof bookingStatusEnum.enumValues)[number];
