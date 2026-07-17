import { ApiError } from '../utils/api-error.js';
import { verifyToken } from '../utils/jwt.js';
import { getUserById } from '../services/auth.service.js';
import { asyncHandler } from '../utils/async-handler.js';

export const authenticate = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    throw ApiError.unauthorized('Authentication required');
  }

  const payload = verifyToken(token);
  if (!payload) {
    throw ApiError.unauthorized('Invalid or expired token');
  }

  const user = await getUserById(payload.sub);
  if (!user) {
    throw ApiError.unauthorized('Account no longer exists');
  }

  req.user = user;
  next();
});
