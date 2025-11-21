import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { userService } from './services/supabaseService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.path}`, {
    body: req.body,
    query: req.query,
    headers: req.headers['content-type']
  });
  next();
});

// Get or create user
app.post('/api/user', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username || username.trim() === '') {
      return res.status(400).json({ error: 'Username is required' });
    }
    
    const userId = username.trim().toLowerCase();
    console.log(`[API] POST /api/user - Creating/getting user: ${userId}`);
    console.log(`[API] Request body:`, { username });
    
    try {
      const userData = await userService.getOrCreate(userId);
      
      console.log(`[API] User data retrieved successfully:`, { 
        userId: userData.userId, 
        hasNotebook: !!userData.notebook, 
        hasHistory: !!userData.searchHistory 
      });
      
      // Return user data from Supabase
      res.json({ userId: userData.userId, username: userData.userId });
    } catch (supabaseError) {
      console.error('[API] Supabase error:', supabaseError);
      console.error('[API] Supabase error details:', {
        message: supabaseError.message,
        code: supabaseError.code,
        details: supabaseError.details
      });
      
      // Check if Supabase is configured
      const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
      const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;
      
      if (!supabaseUrl || !supabaseKey) {
        console.error('[API] Supabase credentials not configured!');
        console.error('[API] SUPABASE_URL:', supabaseUrl ? 'SET' : 'NOT SET');
        console.error('[API] SUPABASE_ANON_KEY:', supabaseKey ? 'SET' : 'NOT SET');
        console.error('[API] Please set SUPABASE_URL and SUPABASE_ANON_KEY environment variables');
      }
      
      // Still return user data so login doesn't fail, but log the issue
      console.warn('[API] Returning user data despite Supabase error - data will not persist');
      res.json({ userId, username: userId });
    }
  } catch (error) {
    console.error('[API] Error in /api/user:', error);
    console.error('[API] Error message:', error.message);
    console.error('[API] Error stack:', error.stack);
    
    // Even on error, try to return user data so login doesn't fail
    const userId = req.body?.username?.trim().toLowerCase();
    if (userId) {
      console.log('[API] Returning user data despite error to allow login');
      res.json({ userId, username: userId });
    } else {
      res.status(500).json({ error: 'Failed to create user', details: error.message });
    }
  }
});

// Get all notebook items for a user
app.get('/api/notebook/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const notebook = await userService.getNotebook(userId);
    res.json(notebook);
  } catch (error) {
    console.error('Error reading notebook:', error);
    res.status(500).json({ error: 'Failed to read notebook' });
  }
});

// Add item to notebook
app.post('/api/notebook/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const newItem = req.body;
    
    const success = await userService.addToNotebook(userId, newItem);
    
    if (success) {
      res.json({ success: true, item: newItem });
    } else {
      res.status(500).json({ error: 'Failed to save to notebook' });
    }
  } catch (error) {
    console.error('Error saving to notebook:', error);
    res.status(500).json({ error: 'Failed to save to notebook' });
  }
});

// Remove item from notebook
app.delete('/api/notebook/:userId/:id', async (req, res) => {
  try {
    const { userId, id } = req.params;
    
    const success = await userService.removeFromNotebook(userId, id);
    
    if (success) {
      res.json({ success: true });
    } else {
      res.status(500).json({ error: 'Failed to delete from notebook' });
    }
  } catch (error) {
    console.error('Error deleting from notebook:', error);
    res.status(500).json({ error: 'Failed to delete from notebook' });
  }
});

// Get search history for a user
app.get('/api/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const history = await userService.getHistory(userId);
    res.json(history);
  } catch (error) {
    console.error('Error reading history:', error);
    res.status(500).json({ error: 'Failed to read history' });
  }
});

// Sync search history for a user
app.post('/api/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { history } = req.body;
    
    if (!Array.isArray(history)) {
      return res.status(400).json({ error: 'History must be an array' });
    }
    
    const success = await userService.syncHistory(userId, history);
    
    if (success) {
      // Get updated history
      const updatedHistory = await userService.getHistory(userId);
      res.json({ success: true, history: updatedHistory });
    } else {
      res.status(500).json({ error: 'Failed to sync history' });
    }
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

