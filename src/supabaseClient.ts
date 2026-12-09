import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gdnwrdvwmmghogdycwub.supabase.co';
const supabaseAnonKey = 'sb_publishable_za6zRAwsA1sUeW2cE3hxbQ_rTTSJyRd';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);