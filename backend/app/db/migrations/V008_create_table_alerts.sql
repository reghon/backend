DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'alert_level') THEN
    CREATE TYPE alert_level AS ENUM ('warning', 'critical');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS alerts (
  id BIGSERIAL PRIMARY KEY,
  sensor_reading_id BIGINT NOT NULL,
  device_id BIGINT NOT NULL,
  parameter_id BIGINT NOT NULL,
  level alert_level NOT NULL,
  parameter_code VARCHAR(100) NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  threshold_min DECIMAL(10,2),
  threshold_max DECIMAL(10,2),
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT fk_alerts_sensor_reading
    FOREIGN KEY (sensor_reading_id)
    REFERENCES sensor_readings(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_alerts_device
    FOREIGN KEY (device_id)
    REFERENCES devices(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_alerts_parameter
    FOREIGN KEY (parameter_id)
    REFERENCES parameters(id)
    ON DELETE CASCADE,
  CONSTRAINT chk_alerts_threshold_direction
    CHECK (threshold_min IS NOT NULL OR threshold_max IS NOT NULL)
);

CREATE INDEX IF NOT EXISTS idx_alerts_sensor_reading_id
  ON alerts (sensor_reading_id);

CREATE INDEX IF NOT EXISTS idx_alerts_device_id
  ON alerts (device_id);

CREATE INDEX IF NOT EXISTS idx_alerts_level
  ON alerts (level);

CREATE INDEX IF NOT EXISTS idx_alerts_created_at
  ON alerts (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_alerts_device_id_created_at
  ON alerts (device_id, created_at DESC);
