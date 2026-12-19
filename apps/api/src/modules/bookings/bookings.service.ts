import { desc, eq } from 'drizzle-orm';
import {
  type Booking,
  type BookingStatus,
  bookings,
  type Database,
  events,
} from '@event-booking/db';
import { AppError } from '../../errors/app-error.js';
import {
  applyPercentageDiscount,
  fromMoneyString,
  multiplyMoneyByInteger,
} from '../../utils/money.js';

export interface SerializedBooking {
  id: string;
  userId: string;
  eventId: string;
  tickets: number;
  unitPrice: number;
  discountPercentage: number;
  discountedUnitPrice: number;
  totalPrice: number;
  status: BookingStatus;
  bookedAt: string;
  cancelledAt: string | null;
}

export interface SerializedBookingWithEvent extends SerializedBooking {
  event: {
    id: string;
    eventCode: string;
    name: string;
    venue: string;
    category: string;
    dateTime: string;
    ticketPrice: number;
  };
}

export interface BookingMutationResult {
  booking: SerializedBooking;
  event: {
    id: string;
    seatsAvailable: number;
  };
}

function serializeBooking(booking: Booking): SerializedBooking {
  return {
    id: booking.id,
    userId: booking.userId,
    eventId: booking.eventId,
    tickets: booking.tickets,
    unitPrice: fromMoneyString(booking.unitPrice),
    discountPercentage: fromMoneyString(booking.discountPercentage),
    discountedUnitPrice: fromMoneyString(booking.discountedUnitPrice),
    totalPrice: fromMoneyString(booking.totalPrice),
    status: booking.status,
    bookedAt: booking.bookedAt.toISOString(),
    cancelledAt: booking.cancelledAt ? booking.cancelledAt.toISOString() : null,
  };
}

export class BookingsService {
  constructor(private readonly db: Database) {}

  async bookEvent(
    userId: string,
    eventId: string,
    tickets: number
  ): Promise<BookingMutationResult> {
    return this.db.transaction(async (tx) => {
      const [event] = await tx
        .select()
        .from(events)
        .where(eq(events.id, eventId))
        .for('update');

      if (!event) {
        throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
      }

      if (event.dateTime.getTime() <= Date.now()) {
        throw AppError.conflict(
          'Cannot book tickets for an event that has already started.',
          'EVENT_ALREADY_STARTED'
        );
      }

      if (event.seatsAvailable < tickets) {
        throw AppError.conflict(
          `Requested ${tickets} ticket(s), but only ${event.seatsAvailable} seat(s) are available.`,
          'INSUFFICIENT_SEATS'
        );
      }

      const [updatedEvent] = await tx
        .update(events)
        .set({
          seatsAvailable: event.seatsAvailable - tickets,
          updatedAt: new Date(),
        })
        .where(eq(events.id, eventId))
        .returning();

      if (!updatedEvent) {
        throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
      }

      const discountedUnitPrice = applyPercentageDiscount(
        event.ticketPrice,
        event.discountPercentage
      );
      const totalPrice = multiplyMoneyByInteger(discountedUnitPrice, tickets);

      const [createdBooking] = await tx
        .insert(bookings)
        .values({
          userId,
          eventId,
          tickets,
          unitPrice: event.ticketPrice,
          discountPercentage: event.discountPercentage,
          discountedUnitPrice,
          totalPrice,
          status: 'confirmed',
        })
        .returning();

      if (!createdBooking) {
        throw new Error('Failed to create booking.');
      }

      return {
        booking: serializeBooking(createdBooking),
        event: {
          id: updatedEvent.id,
          seatsAvailable: updatedEvent.seatsAvailable,
        },
      };
    });
  }

  async getUserBookings(userId: string): Promise<SerializedBookingWithEvent[]> {
    const rows = await this.db
      .select({
        booking: bookings,
        event: {
          id: events.id,
          eventCode: events.eventCode,
          name: events.name,
          venue: events.venue,
          category: events.category,
          dateTime: events.dateTime,
          ticketPrice: events.ticketPrice,
        },
      })
      .from(bookings)
      .innerJoin(events, eq(bookings.eventId, events.id))
      .where(eq(bookings.userId, userId))
      .orderBy(desc(bookings.bookedAt));

    return rows.map(({ booking, event }) => ({
      ...serializeBooking(booking),
      event: {
        id: event.id,
        eventCode: event.eventCode,
        name: event.name,
        venue: event.venue,
        category: event.category,
        dateTime: event.dateTime.toISOString(),
        ticketPrice: fromMoneyString(event.ticketPrice),
      },
    }));
  }

  async cancelBooking(
    userId: string,
    bookingId: string
  ): Promise<BookingMutationResult> {
    return this.db.transaction(async (tx) => {
      const [booking] = await tx
        .select()
        .from(bookings)
        .where(eq(bookings.id, bookingId))
        .for('update');

      if (!booking) {
        throw AppError.notFound('Booking not found.', 'BOOKING_NOT_FOUND');
      }

      if (booking.userId !== userId) {
        throw AppError.forbidden(
          'Only the user who made this booking can cancel it.'
        );
      }

      if (booking.status === 'cancelled') {
        throw AppError.conflict(
          'This booking has already been cancelled.',
          'BOOKING_ALREADY_CANCELLED'
        );
      }

      const [event] = await tx
        .select()
        .from(events)
        .where(eq(events.id, booking.eventId))
        .for('update');

      if (!event) {
        throw AppError.notFound('Event not found.', 'EVENT_NOT_FOUND');
      }

      const now = new Date();
      if (event.dateTime.getTime() <= now.getTime()) {
        throw AppError.conflict(
          'Cannot cancel a booking after the event has started.',
          'EVENT_ALREADY_STARTED'
        );
      }

      const [updatedBooking] = await tx
        .update(bookings)
        .set({
          status: 'cancelled',
          cancelledAt: now,
        })
        .where(eq(bookings.id, bookingId))
        .returning();

      const [updatedEvent] = await tx
        .update(events)
        .set({
          seatsAvailable: event.seatsAvailable + booking.tickets,
          updatedAt: now,
        })
        .where(eq(events.id, event.id))
        .returning();

      if (!updatedBooking || !updatedEvent) {
        throw new Error('Failed to cancel booking.');
      }

      return {
        booking: serializeBooking(updatedBooking),
        event: {
          id: updatedEvent.id,
          seatsAvailable: updatedEvent.seatsAvailable,
        },
      };
    });
  }
}
