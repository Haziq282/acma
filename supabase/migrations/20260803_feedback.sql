-- Feedback table
CREATE TABLE IF NOT EXISTS feedback (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  message     TEXT NOT NULL,
  rating      INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  is_visible  BOOLEAN DEFAULT true NOT NULL,
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Anyone can insert feedback (public submissions)
CREATE POLICY "Anyone can submit feedback"
  ON feedback FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Anyone can read visible feedback
CREATE POLICY "Anyone can read visible feedback"
  ON feedback FOR SELECT
  TO anon, authenticated
  USING (is_visible = true);

-- Only authenticated users (admin) can read all feedback including hidden
CREATE POLICY "Admin can read all feedback"
  ON feedback FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated users (admin) can update (hide/restore)
CREATE POLICY "Admin can update feedback"
  ON feedback FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
