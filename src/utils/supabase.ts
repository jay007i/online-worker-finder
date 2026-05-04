import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ozwkknkshmwfvpoyfovr.supabase.co';
const supabaseKey = 'sb_publishable_DkB-TJCGdbPVc6yah1xvoQ_oEJXO85V';

export const supabase = createClient(supabaseUrl, supabaseKey);
