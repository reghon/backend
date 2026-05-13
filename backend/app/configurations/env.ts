import "dotenv/config";
export const config = {
  app: {
    port: Number(process.env.PORT) || 3000,
  },
  db: {
    host: process.env.DB_HOST || "",
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || "",
    password: process.env.DB_PASSWORD || "",
    name: process.env.DB_NAME || "",
  },
  deviceAuth: {
    token: process.env.DEVICE_TOKEN || "",
  },
  jwt: {
    secret: process.env.JWT_ACCESS_SECRET || "",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    refreshSecret: process.env.JWT_REFRESH_SECRET || "",
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "30d",
  },
  bcrypt: {
    saltRounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 10,
  },
  email: {
    user: process.env.EMAIL_USER || "",
    pass: process.env.EMAIL_PASS || "",
  },
};
