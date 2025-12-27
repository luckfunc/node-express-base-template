import type { NextFunction, Request, Response } from 'express';
import { logger } from '../utils/logger';

type ErrorWithStatus = Error & { status?: number };

export const errorHandler = (
  err: ErrorWithStatus,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const status = err.status ?? 500;
  const message = status === 500 ? 'Internal server error' : err.message;

  logger.error('Request failed', { status, message, stack: err.stack });

  res.status(status).json({
    status: 'error',
    message,
  });
};
