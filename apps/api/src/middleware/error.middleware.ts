import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/app-error.js';

interface PostgresErrorLike {
  code?: string;
  constraint?: string;
  cause?: PostgresErrorLike;
}

function extractPgError(err: unknown): PostgresErrorLike | null {
  if (!err || typeof err !== 'object') {
    return null;
  }
  const candidate = err as PostgresErrorLike;
  if (typeof candidate.code === 'string') {
    return candidate;
  }
  if (candidate.cause && typeof candidate.cause === 'object') {
    return extractPgError(candidate.cause);
  }
  return null;
}

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  // Handle malformed JSON body from express.json()
  if (
    err instanceof SyntaxError &&
    'status' in err &&
    (err as { status?: number }).status === 400
  ) {
    res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body.',
        details: [],
      },
    });
    return;
  }

  const pgErr = extractPgError(err);
  if (pgErr?.code === '23505') {
    const constraint = pgErr.constraint ?? '';
    if (constraint.includes('event_code')) {
      res.status(409).json({
        error: {
          code: 'DUPLICATE_EVENT_CODE',
          message: 'An event with this event code already exists.',
          details: [],
        },
      });
      return;
    }
    if (constraint.includes('email')) {
      res.status(409).json({
        error: {
          code: 'EMAIL_ALREADY_EXISTS',
          message: 'An account with this email already exists.',
          details: [],
        },
      });
      return;
    }
    res.status(409).json({
      error: {
        code: 'CONFLICT',
        message: 'A record with these unique details already exists.',
        details: [],
      },
    });
    return;
  }

  if (pgErr?.code === '23503') {
    res.status(409).json({
      error: {
        code: 'RESOURCE_IN_USE',
        message: 'Cannot delete resource because it has related records.',
        details: [],
      },
    });
    return;
  }

  if (pgErr?.code === '22P02') {
    res.status(400).json({
      error: {
        code: 'INVALID_IDENTIFIER',
        message: 'Invalid identifier format.',
        details: [],
      },
    });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred.',
      details: [],
    },
  });
}
