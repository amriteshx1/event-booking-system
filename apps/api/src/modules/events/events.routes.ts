import { Router, type RequestHandler } from 'express';
import {
  validateBody,
  validateQuery,
} from '../../middleware/validate.middleware.js';
import type { EventsController } from './events.controller.js';
import {
  createEventSchema,
  searchEventsQuerySchema,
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

  return router;
}
