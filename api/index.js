// Vercel Serverless Function wrapper for Express app
// This file is used by Vercel to handle all /api/* routes
import app from '../server.js';

// Export the Express app as a serverless function
// Vercel will automatically detect this as a Node.js serverless function
export default app;

// Also export as handler for compatibility
export const handler = app;

