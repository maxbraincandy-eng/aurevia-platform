import 'dotenv/config';

const required = (name, fallback) => {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number.parseInt(process.env.PORT ?? '5000', 10),
  mongodbUri: required('MONGODB_URI', 'mongodb://localhost:27017/aurevia'),
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:3000',
};
