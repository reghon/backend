const SELECT_FIELDS = `
  id,
  device_id,
  temperature,
  humidity,
  carbondioxide,
  recorded_at,
  created_at
`;

export const sensorReadingQueries = {
  getAll: `
    SELECT ${SELECT_FIELDS}
    FROM sensor_readings
    ORDER BY recorded_at DESC, id DESC
  `,

  getById: `
    SELECT ${SELECT_FIELDS}
    FROM sensor_readings
    WHERE id = $1
    LIMIT 1
  `,

  getByDeviceId: `
    SELECT ${SELECT_FIELDS}
    FROM sensor_readings
    WHERE device_id = $1
    ORDER BY recorded_at DESC, id DESC
  `,

  create: `
    INSERT INTO sensor_readings (
      device_id,
      temperature,
      humidity,
      carbondioxide,
      recorded_at,
      created_at
    )
    VALUES (
      $1,
      $2,
      $3,
      $4,
      COALESCE($5, NOW()),
      NOW()
    )
    RETURNING ${SELECT_FIELDS}
  `,
};
