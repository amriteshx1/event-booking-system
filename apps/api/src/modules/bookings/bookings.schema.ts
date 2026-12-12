import { z } from 'zod';

export const bookEventSchema = z.object({
  tickets: z
    .number({ invalid_type_error: 'tickets must be a number.' })
    .int('tickets must be a whole number.')
    .min(1, 'tickets must be at least 1.'),
});

export const bookingIdParamsSchema = z.object({
  id: z.string().uuid('Booking ID must be a valid UUID.'),
});

export type BookEventInput = z.infer<typeof bookEventSchema>;
