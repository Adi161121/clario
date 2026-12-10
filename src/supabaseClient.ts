import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseAnonKey) {
  const missingVariables = [
    !supabaseUrl && 'VITE_SUPABASE_URL',
    !supabaseAnonKey && 'VITE_SUPABASE_ANON_KEY',
  ].filter(Boolean);

  throw new Error(
    `Missing required environment variable(s): ${missingVariables.join(', ')}. ` +
      'Vite embeds VITE_* variables at build time. Check the Vercel environment scope and redeploy.',
  );
}

let parsedSupabaseUrl: URL;
try {
  parsedSupabaseUrl = new URL(supabaseUrl);
} catch {
  throw new Error('VITE_SUPABASE_URL must be a valid absolute URL.');
}

if (parsedSupabaseUrl.protocol !== 'https:' && parsedSupabaseUrl.protocol !== 'http:') {
  throw new Error('VITE_SUPABASE_URL must use HTTP or HTTPS.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
