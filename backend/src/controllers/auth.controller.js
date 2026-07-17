import { asyncHandler } from '../utils/async-handler.js';
import { ApiError } from '../utils/api-error.js';
import * as authService from '../services/auth.service.js';
import { USER_ROLES } from '../models/user.model.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

const assertEmail = (email) => {
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email)) {
    throw ApiError.badRequest('A valid email address is required');
  }
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'collector' } = req.body ?? {};

  if (typeof name !== 'string' || name.trim().length < 2) {
    throw ApiError.badRequest('Name is required');
  }
  assertEmail(email);
  if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
    throw ApiError.badRequest(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }
  if (!USER_ROLES.includes(role)) {
    throw ApiError.badRequest(`Invalid role. Expected one of: ${USER_ROLES.join(', ')}`);
  }

  const result = await authService.register({ name: name.trim(), email, password, role });
  res.status(201).json({ success: true, data: result });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body ?? {};

  assertEmail(email);
  if (typeof password !== 'string' || password.length === 0) {
    throw ApiError.badRequest('Password is required');
  }

  const result = await authService.login({ email, password });
  res.json({ success: true, data: result });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { user: req.user } });
});
