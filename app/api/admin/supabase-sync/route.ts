import { NextResponse } from 'next/server';
import { syncToSupabaseCloud, readDatabase } from '@/lib/db';
import { supabaseAdmin, SUPABASE_CONFIG } from '@/lib/supabase';

export async function GET() {
  try {
    // Check connection with Supabase
    const { data, error } = await supabaseAdmin.from('site_store').select('updated_at').eq('key', 'deepmind_main_data').single();

    return NextResponse.json({
      connected: !error || error.code === 'PGRST116', // PGRST116 means table exists but row not found
      tableReady: !error || error.code === 'PGRST116',
      error: error ? error.message : null,
      config: {
        url: SUPABASE_CONFIG.url,
        projectRef: SUPABASE_CONFIG.projectRef,
        region: SUPABASE_CONFIG.region,
      },
      lastCloudSync: data?.updated_at || null,
    });
  } catch (err: any) {
    return NextResponse.json({
      connected: false,
      error: err?.message || 'Failed to connect to Supabase',
      config: SUPABASE_CONFIG,
    });
  }
}

export async function POST() {
  try {
    const result = await syncToSupabaseCloud();
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || 'Sync failed' }, { status: 500 });
  }
}
