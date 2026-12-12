import { Router, type RequestHandler } from 'express';
import {
  validateBody,
  validateParams,
  validateQuery,
} from '../../middleware/validate.middleware.js';
import type { EventsController } from './events.controller.js';
import {
  addSeatsSchema,
  createEventSchema,
  eventIdParamsSchema,
  searchEventsQuerySchema,
  updateEventSchema,
} from './events.schema.js';

export function createEventsRouter(
  controller: EventsController,
  requireAuth: RequestHandler,
  requireAdmin: RequestHandler
): Router {
  const router = Router();

  router.use(requireAuth);

  router.post(
    '/',
    requireAdmin,
    validateBody(createEventSchema),
    controller.create
  );
  router.get('/', controller.list);
  router.get(
    '/search',
    validateQuery(searchEventsQuerySchema),
    controller.search
  );
  router.put(
    '/:id',
    requireAdmin,
    validateParams(eventIdParamsSchema),
    validateBody(updateEventSchema),
    controller.update
  );
  router.delete(
    '/:id',
    requireAdmin,
    validateParams(eventIdParamsSchema),
    controller.remove
  );
  router.post(
    '/:id/add-seats',
    requireAdmin,
    validateParams(eventIdParamsSchema),
    validateBody(addSeatsSchema),
    controller.addSeats
  );

  return router;
}
