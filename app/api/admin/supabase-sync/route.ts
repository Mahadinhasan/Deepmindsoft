import { NextResponse } from 'next/server';
import { syncToSupabaseCloud } from '@/lib/db';
import { supabaseAdmin, SUPABASE_CONFIG } from '@/lib/supabase';
import { isAuthorizedAdmin } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [storeRes, inqRes, subRes] = await Promise.allSettled([
      supabaseAdmin.from('site_store').select('updated_at').eq('key', 'deepmind_main_data').single(),
      supabaseAdmin.from('inquiries').select('id', { count: 'exact', head: true }),
      supabaseAdmin.from('subscribers').select('id', { count: 'exact', head: true }),
    ]);

    const storeData = storeRes.status === 'fulfilled' ? storeRes.value : null;
    const isStoreReady = storeData?.error ? storeData.error.code === 'PGRST116' || !storeData.error : !!storeData?.data;
    const isStoreMissing = storeData?.error?.code === 'PGRST205';

    return NextResponse.json({
      connected: true,
      tables: {
        site_store: isStoreReady,
        inquiries: inqRes.status === 'fulfilled' && !inqRes.value.error,
        subscribers: subRes.status === 'fulfilled' && !subRes.value.error,
      },
      tableReady: isStoreReady && !isStoreMissing,
      error: isStoreMissing ? "Table 'site_store' not found. Run SQL schema in Supabase." : (storeData?.error?.message || null),
      config: {
        url: SUPABASE_CONFIG.url,
        projectRef: SUPABASE_CONFIG.projectRef,
        region: SUPABASE_CONFIG.region,
        sqlEditorUrl: `https://supabase.com/dashboard/project/${SUPABASE_CONFIG.projectRef}/sql/new`,
      },
      lastCloudSync: storeData?.data?.updated_at || null,
    });
  } catch (err: any) {
    return NextResponse.json({
      connected: false,
      error: err?.message || 'Failed to connect to Supabase',
      config: SUPABASE_CONFIG,
    });
  }
}

export async function POST(request: Request) {
  try {
    if (!isAuthorizedAdmin(request)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const result = await syncToSupabaseCloud();
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err?.message || 'Sync failed' }, { status: 500 });
  }
}
