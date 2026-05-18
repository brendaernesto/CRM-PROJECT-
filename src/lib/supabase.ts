import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const isValidUrl = (url: string | undefined): url is string => {
  if (!url || url === 'MY_SUPABASE_URL') return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const effectiveUrl = isValidUrl(supabaseUrl) ? supabaseUrl : 'https://placeholder.supabase.co';
const effectiveKey = supabaseAnonKey && supabaseAnonKey !== 'MY_SUPABASE_ANON_KEY' ? supabaseAnonKey : 'placeholder';

export const supabase = createClient(effectiveUrl, effectiveKey);
