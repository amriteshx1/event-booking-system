import { Router, type RequestHandler } from 'express';
import { validateBody } from '../../middleware/validate.middleware.js';
import type { AuthController } from './auth.controller.js';
import { loginSchema, registerSchema } from './auth.schema.js';

export function createAuthRouter(
  controller: AuthController,
  requireAuth: RequestHandler
): Router {
  const router = Router();

  router.post('/register', validateBody(registerSchema), controller.register);
  router.post('/login', validateBody(loginSchema), controller.login);
  router.get('/me', requireAuth, controller.me);

  return router;
}
