CREATE TABLE IF NOT EXISTS device_thresholds (
  id BIGSERIAL PRIMARY KEY,
  device_id BIGINT NOT NULL,
  parameter_id BIGINT NOT NULL,
  warning_min DECIMAL(10,2),
  warning_max DECIMAL(10,2),
  critical_min DECIMAL(10,2),
  critical_max DECIMAL(10,2),
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),

  CONSTRAINT fk_device_thresholds_device
    FOREIGN KEY (device_id)
    REFERENCES devices(id)
    ON DELETE CASCADE,

  CONSTRAINT fk_device_thresholds_parameter
    FOREIGN KEY (parameter_id)
    REFERENCES parameters(id)
    ON DELETE CASCADE,

  CONSTRAINT uq_device_thresholds_device_parameter
    UNIQUE (device_id, parameter_id)
);