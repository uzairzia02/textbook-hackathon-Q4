-- Create the UserProfile table
CREATE TABLE UserProfile (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  python_proficiency VARCHAR(50),
  ros_proficiency VARCHAR(50),
  linux_proficiency VARCHAR(50),
  gpu_type VARCHAR(255),
  ram_gb VARCHAR(50),
  os VARCHAR(255),
  edge_device BOOLEAN,
  last_active TIMESTAMPTZ,
  progress JSONB,
  bookmarks JSONB,
  notes JSONB
);
