import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zfjszbryimogryrizbny.supabase.co';
const supabaseAnonKey = 'sb_publishable_fo__r0L6U43YO5Pu6iRZ6w_WKrXhO3U';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
