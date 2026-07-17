import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/api-error.js';
import { signToken } from '../utils/jwt.js';
import { shouldUseFallback } from './fallback-catalog.js';
import { fallbackUsers } from './fallback-store.js';

const SALT_ROUNDS = 10;

const toAuthResponse = (user) => ({
  user: typeof user.toJSON === 'function' ? user.toJSON() : user,
  token: signToken(user),
});

export const register = async ({ name, email, password, role }) => {
  const normalizedEmail = email.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  if (shouldUseFallback()) {
    if (fallbackUsers.findByEmail(normalizedEmail)) {
      throw ApiError.badRequest('An account with this email already exists');
    }
    const user = fallbackUsers.create({ name, email: normalizedEmail, passwordHash, role });
    return toAuthResponse(user);
  }

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw ApiError.badRequest('An account with this email already exists');
  }

  const user = await User.create({ name, email: normalizedEmail, passwordHash, role });
  return toAuthResponse(user);
};

export const login = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase().trim();
  const invalidCredentials = ApiError.unauthorized('Invalid email or password');

  if (shouldUseFallback()) {
    const user = fallbackUsers.findByEmail(normalizedEmail);
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw invalidCredentials;
    }
    const { passwordHash, ...publicUser } = user;
    return toAuthResponse(publicUser);
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw invalidCredentials;
  }
  return toAuthResponse(user);
};

export const getUserById = async (id) => {
  if (shouldUseFallback()) {
    return fallbackUsers.findById(id);
  }
  return User.findById(id);
};
