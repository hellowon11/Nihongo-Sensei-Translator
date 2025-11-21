import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;

// Check if running in Vercel serverless environment
const isVercel = process.env.VERCEL || process.env.VERCEL_ENV;

// For Vercel serverless, use /tmp directory (writable in serverless)
// For traditional hosting, use data directory
const DATA_DIR = isVercel 
  ? '/tmp/data' 
  : path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.warn('Failed to create data directory:', e);
  }
}

const getUserDataFile = (userId) => path.join(DATA_DIR, `user-${userId}.json`);

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

// Helper to get or create user data
const getUserData = (userId) => {
  try {
    const file = getUserDataFile(userId);
    if (fs.existsSync(file)) {
      try {
        return JSON.parse(fs.readFileSync(file, 'utf-8'));
      } catch (e) {
        console.error('Failed to parse user data:', e);
        return { userId, notebook: [], searchHistory: [] };
      }
    }
  } catch (e) {
    console.error('Failed to read user data file:', e);
  }
  return { userId, notebook: [], searchHistory: [] };
};

const saveUserData = (userId, data) => {
  try {
    const file = getUserDataFile(userId);
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Failed to save user data:', e);
    // In serverless, if file write fails, we can't persist data
    // This is a limitation of serverless functions
  }
};

// Get or create user
app.post('/api/user', (req, res) => {
  try {
    const { username } = req.body;
    if (!username || username.trim() === '') {
      return res.status(400).json({ error: 'Username is required' });
    }
    
    const userId = username.trim().toLowerCase();
    const userData = getUserData(userId);
    
    // Try to save, but don't fail if it doesn't work (serverless limitation)
    try {
      saveUserData(userId, userData);
    } catch (saveError) {
      console.warn('Failed to save user data (may be serverless limitation):', saveError);
      // Continue anyway - return user data even if we can't persist
    }
    
    res.json({ userId, username: userId });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user', details: error.message });
  }
});

// Get all notebook items for a user
app.get('/api/notebook/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userData = getUserData(userId);
    res.json(userData.notebook || []);
  } catch (error) {
    console.error('Error reading notebook:', error);
    res.status(500).json({ error: 'Failed to read notebook' });
  }
});

// Add item to notebook
app.post('/api/notebook/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userData = getUserData(userId);
    
    if (!userData.notebook) {
      userData.notebook = [];
    }
    
    const newItem = req.body;
    // Check if already exists
    if (!userData.notebook.find(item => item.id === newItem.id)) {
      userData.notebook.push(newItem);
      saveUserData(userId, userData);
      res.json({ success: true, item: newItem });
    } else {
      res.json({ success: true, item: newItem, message: 'Already in notebook' });
    }
  } catch (error) {
    console.error('Error saving to notebook:', error);
    res.status(500).json({ error: 'Failed to save to notebook' });
  }
});

// Remove item from notebook
app.delete('/api/notebook/:userId/:id', (req, res) => {
  try {
    const { userId, id } = req.params;
    const userData = getUserData(userId);
    
    if (!userData.notebook) {
      userData.notebook = [];
    }
    
    userData.notebook = userData.notebook.filter(item => item.id !== id);
    saveUserData(userId, userData);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting from notebook:', error);
    res.status(500).json({ error: 'Failed to delete from notebook' });
  }
});

// Get search history for a user
app.get('/api/history/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userData = getUserData(userId);
    res.json(userData.searchHistory || []);
  } catch (error) {
    console.error('Error reading history:', error);
    res.status(500).json({ error: 'Failed to read history' });
  }
});

// Sync search history for a user
app.post('/api/history/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const { history } = req.body;
    
    if (!Array.isArray(history)) {
      return res.status(400).json({ error: 'History must be an array' });
    }
    
    const userData = getUserData(userId);
    // Merge and deduplicate by id
    const existingIds = new Set((userData.searchHistory || []).map(item => item.id));
    const newItems = history.filter(item => !existingIds.has(item.id));
    userData.searchHistory = [...(userData.searchHistory || []), ...newItems].slice(0, 1000); // Limit to 1000 items
    saveUserData(userId, userData);
    
    res.json({ success: true, history: userData.searchHistory });
  } catch (error) {
    console.error('Error syncing history:', error);
    res.status(500).json({ error: 'Failed to sync history' });
  }
});

// Serve static files in production (after API routes)
// Note: In Vercel, static files are served automatically, so we skip this
const isVercel = process.env.VERCEL || process.env.VERCEL_ENV;

if (process.env.NODE_ENV === 'production' && !isVercel) {
  app.use(express.static(path.join(__dirname, 'dist')));
  
  // Serve React app for all non-API routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

// Export app for Vercel serverless, or start server for traditional hosting
if (isVercel) {
  // Vercel serverless environment - export app
  export default app;
} else {
  // Traditional Node.js server - start listening
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    if (process.env.NODE_ENV === 'production') {
      console.log(`Production mode: Serving frontend and API`);
    } else {
      console.log(`Development mode: Backend API only`);
    }
  });
}

