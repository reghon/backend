const SELECT_FIELDS = `
  a.id,
  a.sensor_reading_id,
  a.device_id,
  a.parameter_id,
  a.level,
  a.parameter_code,
  a.value,
  a.threshold_min,
  a.threshold_max,
  a.message,
  a.created_at,
  p.name AS parameter_name,
  p.unit AS parameter_unit,
  d.name AS device_name,
  d.device_id AS device_code,
  sr.recorded_at
`;

export const alertQueries = {
  getAll: `
    SELECT ${SELECT_FIELDS}
    FROM alerts a
    INNER JOIN sensor_readings sr ON sr.id = a.sensor_reading_id
    INNER JOIN parameters p ON p.id = a.parameter_id
    INNER JOIN devices d ON d.id = a.device_id
    ORDER BY a.created_at DESC, a.id DESC
  `,

  getById: `
    SELECT ${SELECT_FIELDS}
    FROM alerts a
    INNER JOIN sensor_readings sr ON sr.id = a.sensor_reading_id
    INNER JOIN parameters p ON p.id = a.parameter_id
    INNER JOIN devices d ON d.id = a.device_id
    WHERE a.id = $1
    LIMIT 1
  `,

  getByDeviceId: `
    SELECT ${SELECT_FIELDS}
    FROM alerts a
    INNER JOIN sensor_readings sr ON sr.id = a.sensor_reading_id
    INNER JOIN parameters p ON p.id = a.parameter_id
    INNER JOIN devices d ON d.id = a.device_id
    WHERE a.device_id = $1
    ORDER BY a.created_at DESC, a.id DESC
  `,

  getBySensorReadingId: `
    SELECT ${SELECT_FIELDS}
    FROM alerts a
    INNER JOIN sensor_readings sr ON sr.id = a.sensor_reading_id
    INNER JOIN parameters p ON p.id = a.parameter_id
    INNER JOIN devices d ON d.id = a.device_id
    WHERE a.sensor_reading_id = $1
    ORDER BY a.created_at DESC, a.id DESC
  `,

  createMany: `
    INSERT INTO alerts (
      sensor_reading_id,
      device_id,
      parameter_id,
      level,
      parameter_code,
      value,
      threshold_min,
      threshold_max,
      message,
      created_at
    )
    SELECT
      payload.sensor_reading_id,
      payload.device_id,
      payload.parameter_id,
      payload.level::alert_level,
      payload.parameter_code,
      payload.value,
      payload.threshold_min,
      payload.threshold_max,
      payload.message,
      NOW()
    FROM jsonb_to_recordset($1::jsonb) AS payload(
      sensor_reading_id BIGINT,
      device_id BIGINT,
      parameter_id BIGINT,
      level TEXT,
      parameter_code VARCHAR(100),
      value DECIMAL(10,2),
      threshold_min DECIMAL(10,2),
      threshold_max DECIMAL(10,2),
      message TEXT
    )
    RETURNING id
  `,
};
