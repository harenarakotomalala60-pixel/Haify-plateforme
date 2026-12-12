import { createClient } from '@supabase/supabase-js';

// The publishable key is intended for browser use. Protect database access
// with Supabase Row Level Security (RLS) policies.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://epxsluzidikbarkccsop.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_NOjsOS84LfIam-5Y3z4KFw_CvIYyiY7';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
