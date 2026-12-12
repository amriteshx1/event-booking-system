export interface ErrorDetail {
  field?: string;
  message: string;
}

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details: ErrorDetail[];

  constructor(
    statusCode: number,
    code: string,
    message: string,
    details: ErrorDetail[] = []
  ) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }

  static badRequest(
    message: string,
    code = 'BAD_REQUEST',
    details: ErrorDetail[] = []
  ): AppError {
    return new AppError(400, code, message, details);
  }

  static unauthorized(
    message = 'Authentication required.',
    code = 'UNAUTHORIZED'
  ): AppError {
    return new AppError(401, code, message);
  }

  static forbidden(
    message = 'You do not have permission to perform this action.',
    code = 'FORBIDDEN'
  ): AppError {
    return new AppError(403, code, message);
  }

  static notFound(message = 'Resource not found.', code = 'NOT_FOUND'): AppError {
    return new AppError(404, code, message);
  }

  static conflict(message: string, code = 'CONFLICT'): AppError {
    return new AppError(409, code, message);
  }
}
