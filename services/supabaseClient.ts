// Supabase client for frontend (direct connection)
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
let supabase: any = null;
let supabaseInitialized = false;

function getSupabaseClient() {
  if (supabaseInitialized) {
    return supabase;
  }

  try {
    // Get Supabase credentials from environment variables
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.SUPABASE_ANON_KEY;

    console.log('[Supabase Client] Initializing...');
    console.log('[Supabase Client] URL:', supabaseUrl ? `${supabaseUrl.substring(0, 30)}...` : 'NOT SET');
    console.log('[Supabase Client] Key:', supabaseKey ? `${supabaseKey.substring(0, 20)}...` : 'NOT SET');

    if (supabaseUrl && supabaseKey) {
      try {
        supabase = createClient(supabaseUrl, supabaseKey);
        console.log('[Supabase Client] Client created successfully');
        supabaseInitialized = true;
        return supabase;
      } catch (error) {
        console.error('[Supabase Client] Failed to create client:', error);
        supabase = null;
        supabaseInitialized = true;
        return null;
      }
    } else {
      console.error('[Supabase Client] Credentials not found!');
      console.error('[Supabase Client] VITE_SUPABASE_URL:', supabaseUrl ? 'SET' : 'NOT SET');
      console.error('[Supabase Client] VITE_SUPABASE_ANON_KEY:', supabaseKey ? 'SET' : 'NOT SET');
      console.error('[Supabase Client] Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env file');
      supabase = null;
      supabaseInitialized = true;
      return null;
    }
  } catch (error) {
    console.error('[Supabase Client] Initialization error:', error);
    supabase = null;
    supabaseInitialized = true;
    return null;
  }
}

export { getSupabaseClient };

