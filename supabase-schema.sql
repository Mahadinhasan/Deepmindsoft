-- =========================================================================
-- DEEPMIND SOFT - SUPABASE DATABASE SCHEMA
-- Execute this script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/ggseqprfqimdavijwyxy/sql/new
-- =========================================================================

-- 1. Main JSON Storage Table for Real-time Document Sync
CREATE TABLE IF NOT EXISTS public.site_store (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.site_store ENABLE ROW LEVEL SECURITY;

-- Allow public read and write access for site store
DROP POLICY IF EXISTS "Public read and write for site_store" ON public.site_store;
CREATE POLICY "Public read and write for site_store" 
ON public.site_store 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- 2. Inquiries Table (for direct SQL logging if needed)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert for public inquiries" ON public.inquiries;
CREATE POLICY "Allow insert for public inquiries" 
ON public.inquiries 
FOR ALL 
USING (true) 
WITH CHECK (true);

-- 3. Newsletter Subscribers Table
CREATE TABLE IF NOT EXISTS public.subscribers (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert for subscribers" ON public.subscribers;
CREATE POLICY "Allow insert for subscribers" 
ON public.subscribers 
FOR ALL 
USING (true) 
WITH CHECK (true);
