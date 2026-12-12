import { Router, type RequestHandler } from 'express';
import type { BookingsController } from './bookings.controller.js';

export function createBookingsRouter(
  controller: BookingsController,
  requireAuth: RequestHandler
): Router {
  const router = Router();

  router.use(requireAuth);

  router.get('/me', controller.listMine);

  return router;
}
