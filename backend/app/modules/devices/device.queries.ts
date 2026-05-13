const SELECT_FIELDS = `
  id,
  device_id,
  name,
  token,
  is_active,
  created_at,
  updated_at,
  last_connection
`;

export const deviceQueries = {
  getAll: `
    SELECT ${SELECT_FIELDS}
    FROM devices
    ORDER BY created_at DESC, id DESC
  `,

  getById: `
    SELECT ${SELECT_FIELDS}
    FROM devices
    WHERE id = $1
    LIMIT 1
  `,

  getByDeviceId: `
    SELECT ${SELECT_FIELDS}
    FROM devices
    WHERE device_id = $1
    LIMIT 1
  `,

  create: `
    INSERT INTO devices (
      device_id,
      name,
      token,
      is_active,
      created_at,
      updated_at
    )
    VALUES (
      $1,
      $2,
      COALESCE($3, md5(random()::text || clock_timestamp()::text)),
      COALESCE($4, TRUE),
      NOW(),
      NOW()
    )
    RETURNING ${SELECT_FIELDS}
  `,

  update: `
    UPDATE devices
    SET
      device_id = COALESCE($2, device_id),
      name = COALESCE($3, name),
      token = COALESCE($4, token),
      is_active = COALESCE($5, is_active),
      updated_at = NOW()
    WHERE id = $1
    RETURNING ${SELECT_FIELDS}
  `,
};
