import mongoose from 'mongoose';

const DB_STATES = ['disconnected', 'connected', 'connecting', 'disconnecting'];

export const getHealth = (_req, res) => {
  res.json({
    success: true,
    data: {
      service: 'aurevia-api',
      status: 'ok',
      database: DB_STATES[mongoose.connection.readyState] ?? 'unknown',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
};
