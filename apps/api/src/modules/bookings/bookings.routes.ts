import { Router, type RequestHandler } from 'express';
import { validateParams } from '../../middleware/validate.middleware.js';
import type { BookingsController } from './bookings.controller.js';
import { bookingIdParamsSchema } from './bookings.schema.js';

export function createBookingsRouter(
  controller: BookingsController,
  requireAuth: RequestHandler
): Router {
  const router = Router();

  router.use(requireAuth);

  router.get('/me', controller.listMine);
  router.post(
    '/:id/cancel',
    validateParams(bookingIdParamsSchema),
    controller.cancel
  );

  return router;
}
