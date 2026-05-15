// lib/supabase.ts
// Supabase client — import this wherever you need DB or Auth access

import { createClient } from '@supabase/supabase-js';

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Singleton client — safe to import anywhere in client components
export const supabase = createClient(supabaseUrl, supabaseAnon);
