import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ggseqprfqimdavijwyxy.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdnc2VxcHJmcWltZGF2aWp3eXh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc4MTgwNzksImV4cCI6MjEwMzM5NDA3OX0.dKuAaSNhk3ax6D3WrAQFa4lvVj0iBDpLpq0Kx4l8mH4';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdnc2VxcHJmcWltZGF2aWp3eXh5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NzgxODA3OSwiZXhwIjoyMTAzMzk0MDc5fQ.EZj4MqpBDsz4HksIDG332X-mw9WRX5uMb14QmX8qUiE';

// Public browser client (Anon)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side admin client (Service Role with elevated privileges)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export const SUPABASE_CONFIG = {
  url: supabaseUrl,
  projectRef: process.env.SUPABASE_PROJECT_REF || 'ggseqprfqimdavijwyxy',
  region: 'ap-northeast-2',
};
