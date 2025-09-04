import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schemas
export const createTables = async () => {
  // This would typically be done via Supabase dashboard or migrations
  const queries = [
    `
    CREATE TABLE IF NOT EXISTS users (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      subscription_tier TEXT DEFAULT 'free',
      connected_social_accounts JSONB DEFAULT '{}',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
    `,
    `
    CREATE TABLE IF NOT EXISTS campaigns (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      product_name TEXT NOT NULL,
      initial_image_url TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
    `,
    `
    CREATE TABLE IF NOT EXISTS ad_variations (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
      generated_image_url TEXT NOT NULL,
      generated_text_overlay TEXT,
      generated_cta TEXT,
      platform TEXT NOT NULL,
      posted_at TIMESTAMP WITH TIME ZONE,
      performance_metrics JSONB DEFAULT '{}',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
    `
  ];

  for (const query of queries) {
    const { error } = await supabase.rpc('exec_sql', { sql: query });
    if (error) console.error('Error creating table:', error);
  }
};