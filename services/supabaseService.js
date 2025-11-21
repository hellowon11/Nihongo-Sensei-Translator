// Supabase service for data persistence
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client lazily to avoid module load failures
let supabase = null;
let supabaseInitialized = false;

function initializeSupabase() {
  if (supabaseInitialized) {
    return supabase;
  }
  
  try {
    // Get Supabase credentials from environment variables
    const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

    // Log Supabase initialization status
    console.log('[Supabase] Initializing...');
    console.log('[Supabase] URL:', supabaseUrl ? `${supabaseUrl.substring(0, 30)}...` : 'NOT SET');
    console.log('[Supabase] Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT SET');

    if (supabaseUrl && supabaseKey) {
      try {
        supabase = createClient(supabaseUrl, supabaseKey);
        console.log('[Supabase] Client created successfully');
      } catch (error) {
        console.error('[Supabase] Failed to create client:', error);
        supabase = null;
      }
    } else {
      console.warn('[Supabase] Credentials not found. Data will not be persisted.');
      console.warn('[Supabase] SUPABASE_URL:', supabaseUrl ? 'SET' : 'NOT SET');
      console.warn('[Supabase] SUPABASE_ANON_KEY:', supabaseKey ? 'SET' : 'NOT SET');
      supabase = null;
    }
    
    supabaseInitialized = true;
  } catch (error) {
    console.error('[Supabase] Initialization error:', error);
    supabase = null;
    supabaseInitialized = true;
  }
  
  return supabase;
}

// User data operations
export const userService = {
  async getOrCreate(userId) {
    console.log(`[Supabase] getOrCreate called for userId: ${userId}`);
    
    // Initialize Supabase if not already done
    const client = initializeSupabase();
    
    if (!client) {
      console.warn('[Supabase] Client not initialized - returning empty data');
      console.warn('[Supabase] This is OK - login will still work, but data won\'t persist');
      // Return user data anyway so login doesn't fail
      return { userId, notebook: [], searchHistory: [] };
    }

    try {
      console.log(`[Supabase] Attempting to fetch user: ${userId}`);
      
      // Try to get existing user
      const { data, error } = await client
        .from('users')
        .select('*')
        .eq('user_id', userId)
        .single();

      // PGRST116 = not found, which is OK - we'll create a new user
      if (error && error.code === 'PGRST116') {
        console.log(`[Supabase] User ${userId} not found, creating new user...`);
        
        // Create new user
        const { data: newUser, error: insertError } = await client
          .from('users')
          .insert({
            user_id: userId,
            notebook: [],
            search_history: []
          })
          .select()
          .single();

        if (insertError) {
          console.error('[Supabase] Error creating user:', insertError);
          console.error('[Supabase] Insert error code:', insertError.code);
          console.error('[Supabase] Insert error message:', insertError.message);
          console.error('[Supabase] Insert error details:', JSON.stringify(insertError, null, 2));
          
          // Return user data anyway so login doesn't fail
          return { userId, notebook: [], searchHistory: [] };
        }

        console.log(`[Supabase] Successfully created user: ${userId}`);
        console.log(`[Supabase] New user data:`, { 
          userId: newUser.user_id, 
          hasNotebook: !!newUser.notebook,
          hasHistory: !!newUser.search_history 
        });
        
        return {
          userId: newUser.user_id,
          notebook: newUser.notebook || [],
          searchHistory: newUser.search_history || []
        };
      }

      // Other errors
      if (error) {
        console.error('[Supabase] Error fetching user:', error);
        console.error('[Supabase] Error code:', error.code);
        console.error('[Supabase] Error message:', error.message);
        console.error('[Supabase] Error details:', JSON.stringify(error, null, 2));
        
        // Return user data anyway so login doesn't fail
        return { userId, notebook: [], searchHistory: [] };
      }

      // User exists
      if (data) {
        console.log(`[Supabase] User ${userId} found in database`);
        console.log(`[Supabase] User data:`, { 
          userId: data.user_id, 
          hasNotebook: !!data.notebook,
          hasHistory: !!data.search_history 
        });
        
        return {
          userId: data.user_id,
          notebook: data.notebook || [],
          searchHistory: data.search_history || []
        };
      }

      // Fallback - shouldn't reach here
      console.warn('[Supabase] Unexpected state - no data and no error');
      return { userId, notebook: [], searchHistory: [] };
    } catch (error) {
      console.error('[Supabase] Exception in getOrCreate:', error);
      console.error('[Supabase] Error message:', error.message);
      console.error('[Supabase] Error stack:', error.stack);
      
      // Return user data anyway so login doesn't fail
      return { userId, notebook: [], searchHistory: [] };
    }
  },

  async save(userId, data) {
    const client = initializeSupabase();
    if (!client) {
      return false;
    }

    try {
      const { error } = await client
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
    const client = initializeSupabase();
    if (!client) {
      return [];
    }

    try {
      const { data, error } = await client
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
    const client = initializeSupabase();
    if (!client) {
      return false;
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await client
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
      const { error: updateError } = await client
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
    const client = initializeSupabase();
    if (!client) {
      return false;
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await client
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
      const { error: updateError } = await client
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
    const client = initializeSupabase();
    if (!client) {
      return [];
    }

    try {
      const { data, error } = await client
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
    const client = initializeSupabase();
    if (!client) {
      return false;
    }

    try {
      // Get current history
      const { data, error: fetchError } = await client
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
      const { error: updateError } = await client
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

