import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Database } from '@event-booking/db';
import { AppError } from './errors/app-error.js';
import { errorMiddleware } from './middleware/error.middleware.js';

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

  app.use((_req, _res, next) => {
    next(AppError.notFound('Endpoint not found.', 'ROUTE_NOT_FOUND'));
  });

  app.use(errorMiddleware);

  return app;
}
