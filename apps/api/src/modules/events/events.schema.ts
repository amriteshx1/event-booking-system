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

const discountPercentageSchema = z
  .number({ invalid_type_error: 'discountPercentage must be a number.' })
  .finite('discountPercentage must be a finite number.')
  .min(0, 'discountPercentage cannot be negative.')
  .max(100, 'discountPercentage cannot exceed 100.')
  .refine((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6, {
    message: 'discountPercentage can have at most 2 decimal places.',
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
  discountPercentage: discountPercentageSchema.default(0),
  seatsAvailable: z
    .number({ invalid_type_error: 'seatsAvailable must be a number.' })
    .int('seatsAvailable must be a whole number.')
    .min(0, 'seatsAvailable cannot be negative.'),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

const optionalTrimmedString = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined));

const optionalDateQuery = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined))
  .refine((val) => val === undefined || !Number.isNaN(Date.parse(val)), {
    message: 'Date filter must be a valid ISO date string.',
  })
  .transform((val) => (val ? new Date(val) : undefined));

const optionalPriceQuery = z
  .string()
  .trim()
  .optional()
  .transform((val) => (val && val.length > 0 ? val : undefined))
  .refine(
    (val) => {
      if (val === undefined) return true;
      const num = Number(val);
      return Number.isFinite(num) && num >= 0;
    },
    { message: 'Price filter must be a non-negative number.' }
  )
  .transform((val) => (val !== undefined ? Number(val) : undefined));

export const searchEventsQuerySchema = z
  .object({
    name: optionalTrimmedString,
    venue: optionalTrimmedString,
    category: optionalTrimmedString,
    startDate: optionalDateQuery,
    endDate: optionalDateQuery,
    minPrice: optionalPriceQuery,
    maxPrice: optionalPriceQuery,
  })
  .superRefine((data, ctx) => {
    if (
      data.startDate &&
      data.endDate &&
      data.startDate.getTime() > data.endDate.getTime()
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['startDate'],
        message: 'startDate cannot be after endDate.',
      });
    }
    if (
      data.minPrice !== undefined &&
      data.maxPrice !== undefined &&
      data.minPrice > data.maxPrice
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['minPrice'],
        message: 'minPrice cannot be greater than maxPrice.',
      });
    }
  });

export type SearchEventsQuery = z.infer<typeof searchEventsQuerySchema>;

export const eventIdParamsSchema = z.object({
  id: z.string().uuid('Event ID must be a valid UUID.'),
});

export const updateEventSchema = z
  .object({
    eventCode: z
      .string()
      .trim()
      .min(1, 'eventCode cannot be empty.')
      .max(64, 'eventCode must be at most 64 characters.')
      .optional(),
    name: z
      .string()
      .trim()
      .min(1, 'name cannot be empty.')
      .max(200, 'name must be at most 200 characters.')
      .optional(),
    venue: z
      .string()
      .trim()
      .min(1, 'venue cannot be empty.')
      .max(200, 'venue must be at most 200 characters.')
      .optional(),
    category: z
      .string()
      .trim()
      .min(1, 'category cannot be empty.')
      .max(80, 'category must be at most 80 characters.')
      .optional(),
    dateTime: isoDateTimeSchema.optional(),
    ticketPrice: priceSchema.optional(),
    discountPercentage: discountPercentageSchema.optional(),
  })
  .strict('Unknown or disallowed field in update payload (use add-seats to modify seat capacity).')
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided to update an event.',
  });

export const addSeatsSchema = z.object({
  seats: z
    .number({ invalid_type_error: 'seats must be a number.' })
    .int('seats must be a whole number.')
    .min(1, 'seats must be at least 1.'),
});

export type UpdateEventInput = z.infer<typeof updateEventSchema>;
export type AddSeatsInput = z.infer<typeof addSeatsSchema>;
