-- Create the email_logs table to track outgoing emails
CREATE TABLE email_logs (
  id SERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  order_id INTEGER REFERENCES orders(id),
  status TEXT, -- 'success', 'failed'
  error_message TEXT,
  recipient TEXT
);

-- Enable RLS (optional, but consistent)
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;

-- Allow anon to insert (since the edge function might potentially use service role, 
-- but if we use anon key for some reason, this helps. 
-- Ideally Edge Functions use SERVICE_ROLE_KEY which bypasses RLS)
-- We will stick to SERVICE_ROLE for the function, so RLS doesn't block it.
-- But for debugging via dashboard:
CREATE POLICY "Enable read for everyone" ON email_logs FOR SELECT TO anon USING (true);
