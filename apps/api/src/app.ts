import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Database } from '@event-booking/db';
import { AppError } from './errors/app-error.js';
import { createAuthMiddleware } from './middleware/auth.middleware.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import { AuthController } from './modules/auth/auth.controller.js';
import { createAuthRouter } from './modules/auth/auth.routes.js';
import { AuthService } from './modules/auth/auth.service.js';
import { EventsController } from './modules/events/events.controller.js';
import { createEventsRouter } from './modules/events/events.routes.js';
import { EventsService } from './modules/events/events.service.js';

export interface AppDependencies {
  db: Database;
  jwtSecret: string;
  jwtExpiresIn: string;
  corsOrigin: string;
}

export function createApp(deps: AppDependencies): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: deps.corsOrigin,
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
  });

  const { requireAuth, requireAdmin } = createAuthMiddleware(deps.jwtSecret);
  const authService = new AuthService(
    deps.db,
    deps.jwtSecret,
    deps.jwtExpiresIn
  );
  const authController = new AuthController(authService);
  app.use('/api/auth', createAuthRouter(authController, requireAuth));

  const eventsService = new EventsService(deps.db);
  const eventsController = new EventsController(eventsService);
  app.use(
    '/api/events',
    createEventsRouter(eventsController, requireAuth, requireAdmin)
  );

  app.use((_req, _res, next) => {
    next(AppError.notFound('Endpoint not found.', 'ROUTE_NOT_FOUND'));
  });

  app.use(errorMiddleware);

  return app;
}
