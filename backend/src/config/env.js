import 'dotenv/config';

const required = (name, fallback) => {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const nodeEnv = process.env.NODE_ENV ?? 'development';
const isProduction = nodeEnv === 'production';

// Secrets are required in production and fall back to safe local defaults
// otherwise — so a missing Railway variable fails fast with a clear message
// instead of a confusing connection timeout or an insecure default in prod.
const jwtSecret = isProduction
  ? required('JWT_SECRET')
  : process.env.JWT_SECRET ?? 'aurevia-dev-secret-never-use-in-production';

const mongodbUri = isProduction
  ? required('MONGODB_URI')
  : process.env.MONGODB_URI ?? 'mongodb://localhost:27017/aurevia';

export const env = {
  nodeEnv,
  port: Number.parseInt(process.env.PORT ?? '5000', 10),
  mongodbUri,
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:3000',
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
};
