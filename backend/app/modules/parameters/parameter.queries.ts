const SELECT_FIELDS = `
  id,
  code,
  name,
  unit
`;

export const parameterQueries = {
  getAll: `
    SELECT ${SELECT_FIELDS}
    FROM parameters
    ORDER BY id DESC
  `,

  getById: `
    SELECT ${SELECT_FIELDS}
    FROM parameters
    WHERE id = $1
    LIMIT 1
  `,

  getByCode: `
    SELECT ${SELECT_FIELDS}
    FROM parameters
    WHERE code = $1
    LIMIT 1
  `,

  create: `
    INSERT INTO parameters (
      code,
      name,
      unit
    )
    VALUES ($1, $2, $3)
    RETURNING ${SELECT_FIELDS}
  `,

  update: `
    UPDATE parameters
    SET
      code = COALESCE($2, code),
      name = COALESCE($3, name),
      unit = COALESCE($4, unit)
    WHERE id = $1
    RETURNING ${SELECT_FIELDS}
  `,

  delete: `
    DELETE FROM parameters
    WHERE id = $1
    RETURNING ${SELECT_FIELDS}
  `,
};
