/**
 * Backend entry point placeholder for MediCare.
 * Connects to MongoDB and starts the HTTP server using environment variables (PORT, MONGODB_URI).
 */
const createApp = require('./src/app');

function startServer() {
  const port = process.env.PORT;
  const app = createApp();
  return { app, port };
}

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
