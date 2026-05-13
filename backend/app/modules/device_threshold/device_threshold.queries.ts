const SELECT_FIELDS = `
  dt.id,
  dt.device_id,
  dt.parameter_id,
  dt.warning_min,
  dt.warning_max,
  dt.critical_min,
  dt.critical_max,
  dt.created_at,
  dt.updated_at,
  p.code AS parameter_code,
  p.name AS parameter_name,
  p.unit AS parameter_unit,
  d.name AS device_name,
  d.device_id AS device_code
`;

export const deviceThresholdQueries = {
  getAll: `
    SELECT ${SELECT_FIELDS}
    FROM device_thresholds dt
    INNER JOIN parameters p ON p.id = dt.parameter_id
    INNER JOIN devices d ON d.id = dt.device_id
    ORDER BY dt.created_at DESC, dt.id DESC
  `,

  getById: `
    SELECT ${SELECT_FIELDS}
    FROM device_thresholds dt
    INNER JOIN parameters p ON p.id = dt.parameter_id
    INNER JOIN devices d ON d.id = dt.device_id
    WHERE dt.id = $1
    LIMIT 1
  `,

  getByDeviceId: `
    SELECT ${SELECT_FIELDS}
    FROM device_thresholds dt
    INNER JOIN parameters p ON p.id = dt.parameter_id
    INNER JOIN devices d ON d.id = dt.device_id
    WHERE dt.device_id = $1
    ORDER BY p.name ASC
  `,

  getByDeviceAndParameter: `
    SELECT ${SELECT_FIELDS}
    FROM device_thresholds dt
    INNER JOIN parameters p ON p.id = dt.parameter_id
    INNER JOIN devices d ON d.id = dt.device_id
    WHERE dt.device_id = $1 AND dt.parameter_id = $2
    LIMIT 1
  `,

  create: `
    INSERT INTO device_thresholds (
      device_id,
      parameter_id,
      warning_min,
      warning_max,
      critical_min,
      critical_max,
      created_at,
      updated_at
    )
    VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
    RETURNING id
  `,

  update: `
    UPDATE device_thresholds
    SET
      device_id = COALESCE($2, device_id),
      parameter_id = COALESCE($3, parameter_id),
      warning_min = COALESCE($4, warning_min),
      warning_max = COALESCE($5, warning_max),
      critical_min = COALESCE($6, critical_min),
      critical_max = COALESCE($7, critical_max),
      updated_at = NOW()
    WHERE id = $1
    RETURNING id
  `,

  delete: `
    DELETE FROM device_thresholds
    WHERE id = $1
    RETURNING id
  `,
};
