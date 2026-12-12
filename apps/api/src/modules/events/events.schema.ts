import { z } from 'zod';

const isoDateTimeSchema = z
  .string()
  .trim()
  .refine((val) => !Number.isNaN(Date.parse(val)), {
    message: 'dateTime must be a valid ISO date-time string.',
  })
  .transform((val) => new Date(val));

const priceSchema = z
  .number({ invalid_type_error: 'ticketPrice must be a number.' })
  .finite('ticketPrice must be a finite number.')
  .min(0, 'ticketPrice cannot be negative.')
  .max(99999999.99, 'ticketPrice exceeds maximum allowed value.')
  .refine((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6, {
    message: 'ticketPrice can have at most 2 decimal places.',
  });

export const createEventSchema = z.object({
  eventCode: z
    .string()
    .trim()
    .min(1, 'eventCode is required.')
    .max(64, 'eventCode must be at most 64 characters.'),
  name: z
    .string()
    .trim()
    .min(1, 'name is required.')
    .max(200, 'name must be at most 200 characters.'),
  venue: z
    .string()
    .trim()
    .min(1, 'venue is required.')
    .max(200, 'venue must be at most 200 characters.'),
  category: z
    .string()
    .trim()
    .min(1, 'category is required.')
    .max(80, 'category must be at most 80 characters.'),
  dateTime: isoDateTimeSchema,
  ticketPrice: priceSchema,
  seatsAvailable: z
    .number({ invalid_type_error: 'seatsAvailable must be a number.' })
    .int('seatsAvailable must be a whole number.')
    .min(0, 'seatsAvailable cannot be negative.'),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;
