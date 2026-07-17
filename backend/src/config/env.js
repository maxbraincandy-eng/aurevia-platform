import 'dotenv/config';

const required = (name, fallback) => {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const nodeEnv = process.env.NODE_ENV ?? 'development';

const jwtSecret =
  process.env.JWT_SECRET ??
  (nodeEnv === 'production'
    ? undefined
    : 'aurevia-dev-secret-never-use-in-production');

if (!jwtSecret) {
  throw new Error('Missing required environment variable: JWT_SECRET');
}

export const env = {
  nodeEnv,
  port: Number.parseInt(process.env.PORT ?? '5000', 10),
  mongodbUri: required('MONGODB_URI', 'mongodb://localhost:27017/aurevia'),
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:3000',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
};
