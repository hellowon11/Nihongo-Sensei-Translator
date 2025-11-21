// Supabase service for data persistence
import { createClient } from '@supabase/supabase-js';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get Supabase credentials from environment variables
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

// Create Supabase client
let supabase = null;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
} else {
  console.warn('Supabase credentials not found. Data will not be persisted.');
}

// User data operations
export const userService = {
  async getOrCreate(userId) {
    if (!supabase) {
      console.warn('Supabase not initialized');
      return { userId, notebook: [], searchHistory: [] };
    }

    try {
      // Try to get existing user
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('user_id', userId)
        .single();

      // PGRST116 = not found, which is OK - we'll create a new user
      if (error && error.code === 'PGRST116') {
        console.log(`User ${userId} not found, creating new user...`);
        
        // Create new user
        const { data: newUser, error: insertError } = await supabase
          .from('users')
          .insert({
            user_id: userId,
            notebook: [],
            search_history: []
          })
          .select()
          .single();

        if (insertError) {
          console.error('Error creating user:', insertError);
          console.error('Insert error details:', JSON.stringify(insertError, null, 2));
          return { userId, notebook: [], searchHistory: [] };
        }

        console.log(`Successfully created user: ${userId}`);
        return {
          userId: newUser.user_id,
          notebook: newUser.notebook || [],
          searchHistory: newUser.search_history || []
        };
      }

      // Other errors
      if (error) {
        console.error('Error fetching user:', error);
        console.error('Error details:', JSON.stringify(error, null, 2));
        return { userId, notebook: [], searchHistory: [] };
      }

      // User exists
      if (data) {
        console.log(`User ${userId} found in database`);
        return {
          userId: data.user_id,
          notebook: data.notebook || [],
          searchHistory: data.search_history || []
        };
      }

      // Fallback - shouldn't reach here
      return { userId, notebook: [], searchHistory: [] };
    } catch (error) {
      console.error('Error in getOrCreate:', error);
      console.error('Error stack:', error.stack);
      return { userId, notebook: [], searchHistory: [] };
    }
  },

  async save(userId, data) {
    if (!supabase) {
      return false;
    }

    try {
      const { error } = await supabase
        .from('users')
        .upsert({
          user_id: userId,
          notebook: data.notebook || [],
          search_history: data.searchHistory || [],
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id'
        });

      if (error) {
        console.error('Error saving user data:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in save:', error);
      return false;
    }
  },

  async getNotebook(userId) {
    if (!supabase) {
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching notebook:', error);
        return [];
      }

      return data?.notebook || [];
    } catch (error) {
      console.error('Error in getNotebook:', error);
      return [];
    }
  },

  async addToNotebook(userId, item) {
    if (!supabase) {
      return false;
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        console.error('Error fetching notebook:', fetchError);
        return false;
      }

      const notebook = data?.notebook || [];
      
      // Check if item already exists
      if (notebook.find(i => i.id === item.id)) {
        return true; // Already exists
      }

      // Add new item
      notebook.push(item);

      // Update notebook
      const { error: updateError } = await supabase
        .from('users')
        .update({ notebook, updated_at: new Date().toISOString() })
        .eq('user_id', userId);

      if (updateError) {
        console.error('Error updating notebook:', updateError);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in addToNotebook:', error);
      return false;
    }
  },

  async removeFromNotebook(userId, itemId) {
    if (!supabase) {
      return false;
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        console.error('Error fetching notebook:', fetchError);
        return false;
      }

      const notebook = (data?.notebook || []).filter(item => item.id !== itemId);

      // Update notebook
      const { error: updateError } = await supabase
        .from('users')
        .update({ notebook, updated_at: new Date().toISOString() })
        .eq('user_id', userId);

      if (updateError) {
        console.error('Error updating notebook:', updateError);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in removeFromNotebook:', error);
      return false;
    }
  },

  async getHistory(userId) {
    if (!supabase) {
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .select('search_history')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('Error fetching history:', error);
        return [];
      }

      return data?.search_history || [];
    } catch (error) {
      console.error('Error in getHistory:', error);
      return [];
    }
  },

  async syncHistory(userId, history) {
    if (!supabase) {
      return false;
    }

    try {
      // Get current history
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('search_history')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        console.error('Error fetching history:', fetchError);
        return false;
      }

      const currentHistory = data?.search_history || [];
      
      // Merge and deduplicate by id
      const existingIds = new Set(currentHistory.map(item => item.id));
      const newItems = history.filter(item => !existingIds.has(item.id));
      const mergedHistory = [...currentHistory, ...newItems].slice(0, 1000); // Limit to 1000 items

      // Update history
      const { error: updateError } = await supabase
        .from('users')
        .update({ 
          search_history: mergedHistory, 
          updated_at: new Date().toISOString() 
        })
        .eq('user_id', userId);

      if (updateError) {
        console.error('Error updating history:', updateError);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in syncHistory:', error);
      return false;
    }
  }
};

