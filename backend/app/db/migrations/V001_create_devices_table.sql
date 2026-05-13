CREATE TABLE IF NOT EXISTS devices (
  id BIGSERIAL PRIMARY KEY,
  device_id VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(150),
  token VARCHAR(255) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  last_connection TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_devices_is_active
  ON devices (is_active);