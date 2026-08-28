import { NextResponse } from 'next/server';
import { readDatabase, writeDatabase, Subscriber } from '@/lib/db';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email address required' }, { status: 400 });
    }

    const db = readDatabase();
    if (!Array.isArray(db.subscribers)) {
      db.subscribers = [];
    }

    // Check if already subscribed
    const exists = db.subscribers.some((s) => s.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({
        success: true,
        message: 'You are already subscribed to our newsletter updates!',
      });
    }

    const newSub: Subscriber = {
      id: `sub-${Date.now()}`,
      email: email.trim().toLowerCase(),
      subscribedAt: new Date().toISOString(),
    };

    db.subscribers.unshift(newSub);
    writeDatabase(db);

    // Also replicate directly to Supabase cloud subscribers table
    (async () => {
      try {
        await supabaseAdmin.from('subscribers').insert({
          id: newSub.id,
          email: newSub.email,
          subscribed_at: newSub.subscribedAt,
        });
      } catch {
        // Silently continue if table not yet created
      }
    })();

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing to Deepmind Soft updates!',
      subscriber: newSub,
    });
  } catch (error) {
    console.error('Newsletter submission error:', error);
    return NextResponse.json({ error: 'Server error processing subscription' }, { status: 500 });
  }
}
