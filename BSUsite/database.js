import mongoose from 'mongoose';

export function sendServerError(res, message, error) {
  console.error(message, error);

  const body = { error: message };

  if (process.env.NODE_ENV !== 'production') {
    body.details = error instanceof Error ? error.stack : String(error);
  }
  return res.status(500).json(body)
}

export async function initializeDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || uri === 'your_connection_string_here_without_quotes') {
    throw new Error('Set MONGODB_URI in BSUsite/.env before starting the server.');
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
}

export async function checkDatabaseHealth(_req, res) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ status: 'error', error: 'Database is not connected' });
  }

  try {
    await mongoose.connection.db.admin().ping();
    return res.json({ status: 'ok' });
  } catch (error) {
    console.error('MongoDB health check failed:', error);
    return res.status(503).json({ status: 'error', error: 'Database ping failed' });
  }
}
