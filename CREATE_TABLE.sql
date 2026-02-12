-- ============================================================
-- Clinical Pathway App - Database Setup
-- ============================================================
-- Project: vpewcjrdiiddawjlmwas
-- Table: kv_store_8abd475b
-- Purpose: Key-Value store for user data, sessions, pathways
-- ============================================================

-- 1. Create KV Store Table
CREATE TABLE IF NOT EXISTS kv_store_8abd475b (
  key TEXT NOT NULL PRIMARY KEY,
  value JSONB NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE kv_store_8abd475b ENABLE ROW LEVEL SECURITY;

-- 3. Create Policy for Service Role (full access)
CREATE POLICY "Service role can do everything" 
ON kv_store_8abd475b 
FOR ALL 
USING (auth.role() = 'service_role');

-- 4. Grant Permissions
GRANT ALL ON kv_store_8abd475b TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON kv_store_8abd475b TO authenticated;

-- 5. Create Index for Prefix Search Optimization
CREATE INDEX IF NOT EXISTS idx_kv_store_key_prefix 
ON kv_store_8abd475b (key text_pattern_ops);

-- ============================================================
-- HOW TO RUN:
-- ============================================================
-- 1. Go to: https://supabase.com/dashboard/project/vpewcjrdiiddawjlmwas/editor
-- 2. Click "SQL Editor" in left sidebar
-- 3. Click "New Query"
-- 4. Copy-paste this entire file
-- 5. Click "Run" button
-- 
-- Expected output: "Success. No rows returned"
-- ============================================================

-- ============================================================
-- VERIFICATION QUERY (Run after creation):
-- ============================================================
-- Check if table exists:
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_name = 'kv_store_8abd475b'
) AS table_exists;

-- Check table structure:
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'kv_store_8abd475b'
ORDER BY ordinal_position;

-- Check RLS policies:
SELECT 
  schemaname, 
  tablename, 
  policyname, 
  permissive, 
  roles, 
  cmd, 
  qual
FROM pg_policies 
WHERE tablename = 'kv_store_8abd475b';

-- Check indexes:
SELECT 
  indexname, 
  indexdef 
FROM pg_indexes 
WHERE tablename = 'kv_store_8abd475b';

-- ============================================================
-- EXPECTED RESULTS:
-- ============================================================
-- table_exists: true
-- Columns: key (text), value (jsonb)
-- Policies: 1 policy for service_role
-- Indexes: 1 primary key + 1 prefix search index
-- ============================================================
