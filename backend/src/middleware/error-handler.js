import { env } from '../config/env.js';
import { ApiError } from '../utils/api-error.js';
import { logger } from '../utils/logger.js';

// eslint-disable-next-line no-unused-vars
export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error instanceof ApiError ? error.statusCode : 500;

  if (statusCode >= 500) {
    logger.error(error.message, error.stack);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message: statusCode >= 500 && env.nodeEnv === 'production'
        ? 'Internal server error'
        : error.message,
      ...(error.details ? { details: error.details } : {}),
    },
  });
};
