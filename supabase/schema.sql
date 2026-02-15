-- DelivApp Supabase Schema
-- Run this in the Supabase SQL Editor to set up your tables

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) <= 200),
  email TEXT NOT NULL CHECK (char_length(email) <= 320),
  phone TEXT CHECK (char_length(phone) <= 30),
  company TEXT CHECK (char_length(company) <= 200),
  business_type TEXT CHECK (business_type IN ('restaurant', 'delivery_company', 'partner', 'driver', 'other')),
  message TEXT CHECK (char_length(message) <= 5000),
  locale TEXT DEFAULT 'en' CHECK (locale IN ('en', 'he', 'ru')),
  source_page TEXT CHECK (char_length(source_page) <= 500),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Lead tracking / analytics events
CREATE TABLE IF NOT EXISTS lead_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (char_length(event_type) <= 100),
  page TEXT CHECK (char_length(page) <= 500),
  locale TEXT DEFAULT 'en' CHECK (locale IN ('en', 'he', 'ru')),
  metadata JSONB DEFAULT '{}' CHECK (pg_column_size(metadata) <= 10240),
  session_id TEXT CHECK (char_length(session_id) <= 100),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_events ENABLE ROW LEVEL SECURITY;

-- Policies: allow inserts from anon (public website), restrict reads to service role
CREATE POLICY "Allow public inserts on contact_submissions"
  ON contact_submissions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role full access on contact_submissions"
  ON contact_submissions FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public inserts on lead_events"
  ON lead_events FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role full access on lead_events"
  ON lead_events FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_business_type ON contact_submissions (business_type);
CREATE INDEX IF NOT EXISTS idx_lead_events_event_type ON lead_events (event_type);
CREATE INDEX IF NOT EXISTS idx_lead_events_created_at ON lead_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lead_events_session_id ON lead_events (session_id);
