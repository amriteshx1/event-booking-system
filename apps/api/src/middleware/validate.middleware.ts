import type { NextFunction, Request, Response } from 'express';
import { ZodError, type ZodTypeAny } from 'zod';
import { AppError } from '../errors/app-error.js';

function formatZodError(error: ZodError): AppError {
  const details = error.issues.map((issue) => ({
    field: issue.path.join('.') || undefined,
    message: issue.message,
  }));
  const firstMessage = details[0]?.message ?? 'Invalid request payload.';
  return AppError.badRequest(firstMessage, 'VALIDATION_ERROR', details);
}

export function validateBody<T extends ZodTypeAny>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      next(formatZodError(parsed.error));
      return;
    }
    req.body = parsed.data;
    next();
  };
}

export function validateQuery<T extends ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.query);
    if (!parsed.success) {
      next(formatZodError(parsed.error));
      return;
    }
    res.locals.validatedQuery = parsed.data;
    next();
  };
}

export function validateParams<T extends ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.params);
    if (!parsed.success) {
      next(formatZodError(parsed.error));
      return;
    }
    res.locals.validatedParams = parsed.data;
    next();
  };
}
