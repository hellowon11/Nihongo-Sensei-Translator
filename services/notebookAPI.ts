// Direct Supabase API - no Express server needed
import { getSupabaseClient } from './supabaseClient';

// User API - direct Supabase connection
export const userAPI = {
  async createOrGet(username: string): Promise<{ userId: string; username: string }> {
    console.log(`[Frontend] Attempting to login with username: ${username}`);
    
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client not initialized. Please check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.');
    }

    const userId = username.trim().toLowerCase();
    
    try {
      console.log(`[Frontend] Checking if user exists: ${userId}`);
      
      // Try to get existing user
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('user_id', userId)
        .single();

      // User not found - create new user
      if (error && error.code === 'PGRST116') {
        console.log(`[Frontend] User ${userId} not found, creating new user...`);
        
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
          console.error('[Frontend] Error creating user:', insertError);
          throw new Error(`Failed to create user: ${insertError.message}`);
        }

        console.log(`[Frontend] Successfully created user: ${userId}`);
        return { userId: newUser.user_id, username: newUser.user_id };
      }

      // Other errors
      if (error) {
        console.error('[Frontend] Error fetching user:', error);
        throw new Error(`Failed to get user: ${error.message}`);
      }

      // User exists
      if (data) {
        console.log(`[Frontend] User ${userId} found in database`);
        return { userId: data.user_id, username: data.user_id };
      }

      // Fallback
      throw new Error('Unexpected error: no data and no error');
    } catch (error: any) {
      console.error(`[Frontend] Login error:`, error);
      console.error(`[Frontend] Error message:`, error.message);
      throw error;
    }
  }
};

// Notebook API - direct Supabase connection
export const notebookAPI = {
  async getAll(userId: string): Promise<any[]> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      console.warn('[Frontend] Supabase not initialized, returning empty notebook');
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('[Frontend] Error fetching notebook:', error);
        return [];
      }

      return data?.notebook || [];
    } catch (error) {
      console.error('[Frontend] Error in getAll notebook:', error);
      return [];
    }
  },

  async add(userId: string, item: any): Promise<any> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client not initialized');
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        throw new Error(`Failed to fetch notebook: ${fetchError.message}`);
      }

      const notebook = data?.notebook || [];
      
      // Check if item already exists
      if (notebook.find((i: any) => i.id === item.id)) {
        return item; // Already exists
      }

      // Add new item
      notebook.push(item);

      // Update notebook
      const { error: updateError } = await supabase
        .from('users')
        .update({ notebook, updated_at: new Date().toISOString() })
        .eq('user_id', userId);

      if (updateError) {
        throw new Error(`Failed to update notebook: ${updateError.message}`);
      }

      return item;
    } catch (error: any) {
      console.error('[Frontend] Error adding to notebook:', error);
      throw error;
    }
  },

  async remove(userId: string, id: string): Promise<void> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client not initialized');
    }

    try {
      // Get current notebook
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('notebook')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        throw new Error(`Failed to fetch notebook: ${fetchError.message}`);
      }

      const notebook = (data?.notebook || []).filter((item: any) => item.id !== id);

      // Update notebook
      const { error: updateError } = await supabase
        .from('users')
        .update({ notebook, updated_at: new Date().toISOString() })
        .eq('user_id', userId);

      if (updateError) {
        throw new Error(`Failed to update notebook: ${updateError.message}`);
      }
    } catch (error: any) {
      console.error('[Frontend] Error removing from notebook:', error);
      throw error;
    }
  }
};

// History API - direct Supabase connection
export const historyAPI = {
  async getAll(userId: string): Promise<any[]> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      console.warn('[Frontend] Supabase not initialized, returning empty history');
      return [];
    }

    try {
      const { data, error } = await supabase
        .from('users')
        .select('search_history')
        .eq('user_id', userId)
        .single();

      if (error) {
        console.error('[Frontend] Error fetching history:', error);
        return [];
      }

      return data?.search_history || [];
    } catch (error) {
      console.error('[Frontend] Error in getAll history:', error);
      return [];
    }
  },

  async sync(userId: string, history: any[]): Promise<any[]> {
    const supabase = getSupabaseClient();
    if (!supabase) {
      console.warn('[Frontend] Supabase not initialized, cannot sync history');
      return history;
    }

    try {
      // Get current history
      const { data, error: fetchError } = await supabase
        .from('users')
        .select('search_history')
        .eq('user_id', userId)
        .single();

      if (fetchError) {
        console.error('[Frontend] Error fetching history for sync:', fetchError);
        return history;
      }

      const currentHistory = data?.search_history || [];
      
      // Merge and deduplicate by id
      const existingIds = new Set(currentHistory.map((item: any) => item.id));
      const newItems = history.filter((item: any) => !existingIds.has(item.id));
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
        console.error('[Frontend] Error updating history:', updateError);
        return history;
      }

      return mergedHistory;
    } catch (error) {
      console.error('[Frontend] Error in sync history:', error);
      return history;
    }
  }
};
