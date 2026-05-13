CREATE TABLE IF NOT EXISTS sensor_readings (
  id BIGSERIAL PRIMARY KEY,
  device_id BIGINT NOT NULL,
  temperature DECIMAL(5,2),
  humidity DECIMAL(5,2),
  carbondioxide DECIMAL(5,2),
  recorded_at TIMESTAMP NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  CONSTRAINT fk_sensor_readings_device
    FOREIGN KEY (device_id)
    REFERENCES devices(id)
    ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_sensor_readings_device_id
  ON sensor_readings (device_id);

CREATE INDEX IF NOT EXISTS idx_sensor_readings_recorded_at
  ON sensor_readings (recorded_at);

CREATE INDEX IF NOT EXISTS idx_sensor_readings_device_id_recorded_at
  ON sensor_readings (device_id, recorded_at DESC);