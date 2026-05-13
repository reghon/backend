import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "../configurations/database";

const DEVICE_SEED = [
  {
    deviceId: "esp32-01",
    name: "ESP32 Gudang Belakang",
    token: "token-random-938472",
    isActive: true,
  },
  {
    deviceId: "esp32-02",
    name: "ESP32 Ruang Server",
    token: "server-token-128371",
    isActive: true,
  },
  {
    deviceId: "esp32-03",
    name: "ESP32 Toilet Karyawan",
    token: "toilet-device-773819",
    isActive: false,
  },
  {
    deviceId: "esp32-04",
    name: "ESP32 Parkiran Motor",
    token: "motor-parking-663812",
    isActive: true,
  },
];

const SENSOR_READING_SEED = [
  {
    temperature: 22.3,
    humidity: 45,
    carbondioxide: 390,
  },
  {
    temperature: 31.8,
    humidity: 82,
    carbondioxide: 620,
  },
  {
    temperature: 28.1,
    humidity: 63,
    carbondioxide: 510,
  },
  {
    temperature: 19.7,
    humidity: 40,
    carbondioxide: 350,
  },
  {
    temperature: 35.2,
    humidity: 91,
    carbondioxide: 740,
  },
  {
    temperature: 24.6,
    humidity: 58,
    carbondioxide: 470,
  },
  {
    temperature: 29.9,
    humidity: 77,
    carbondioxide: 690,
  },
];

const ROLE_SEED = [
  {
    code: "SUPERADMIN",
    name: "superadmin",
    description: "Super Administrator",
    is_superadmin: true,
    is_active: true,
  },
  {
    code: "ADMIN",
    name: "admin",
    description: "Administrator Biasa",
    is_superadmin: false,
    is_active: true,
  },
  {
    code: "OPERATOR",
    name: "operator",
    description: "Operator Monitoring",
    is_superadmin: false,
    is_active: true,
  },
];

const USER_SEED = [
  {
    id: "dbc29aef-a117-4a26-950b-79d0c2c3999c",
    role_name: "superadmin",
    email: "superadmin@aigra.local",
    raw_password: "super123",
    is_active: true,
  },
  {
    id: "d1f77cb8-5f2e-44f2-b11d-c2cbb7f11111",
    role_name: "admin",
    email: "admin.monitoring@aigra.local",
    raw_password: "admin123",
    is_active: true,
  },
  {
    id: "e2f77cb8-5f2e-44f2-b11d-c2cbb7f22222",
    role_name: "operator",
    email: "operator.gudang@aigra.local",
    raw_password: "operator123",
    is_active: true,
  },
  {
    id: "f3f77cb8-5f2e-44f2-b11d-c2cbb7f33333",
    role_name: "operator",
    email: "operator.lapangan@aigra.local",
    raw_password: "lapangan123",
    is_active: false,
  },
];

async function seedDevicesAndReadings() {
  try {
    console.log("🌱 Seeding devices...");

    for (const device of DEVICE_SEED) {
      await pool.query(
        `
        INSERT INTO devices 
        (device_id, name, token, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, NOW(), NOW())
        ON CONFLICT (device_id) DO NOTHING
        `,
        [device.deviceId, device.name, device.token, device.isActive],
      );
    }

    console.log("✅ Devices seeded");

    console.log("🌱 Seeding sensor readings...");

    for (const device of DEVICE_SEED) {
      const deviceResult = await pool.query(`SELECT id FROM devices WHERE device_id = $1 LIMIT 1`, [device.deviceId]);

      if (deviceResult.rowCount === 0) continue;

      const deviceId = deviceResult.rows[0].id;

      for (const reading of SENSOR_READING_SEED) {
        await pool.query(
          `
          INSERT INTO sensor_readings
          (device_id, temperature, humidity, carbondioxide, recorded_at, created_at)
          VALUES ($1, $2, $3, $4, NOW(), NOW())
          `,
          [deviceId, reading.temperature + Math.random() * 5, reading.humidity + Math.floor(Math.random() * 10), reading.carbondioxide + Math.floor(Math.random() * 100)],
        );
      }
    }

    console.log("✅ Sensor readings seeded");

    console.log("🌱 Seeding roles...");

    for (const role of ROLE_SEED) {
      await pool.query(
        `
        INSERT INTO roles
        (code, name, description, is_superadmin, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
        ON CONFLICT (code) DO NOTHING
        `,
        [role.code, role.name, role.description, role.is_superadmin, role.is_active],
      );
    }

    console.log("✅ Roles seeded");

    console.log("🌱 Seeding users...");

    for (const user of USER_SEED) {
      const password = await bcrypt.hash(user.raw_password, 10);

      const roleResult = await pool.query(`SELECT id FROM roles WHERE name = $1 LIMIT 1`, [user.role_name]);

      if (roleResult.rowCount === 0) continue;

      const roleId = roleResult.rows[0].id;

      await pool.query(
        `
        INSERT INTO users
        (id, role_id, email, password, is_active, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
        ON CONFLICT (email) DO NOTHING
        `,
        [user.id, roleId, user.email, password, user.is_active],
      );
    }

    console.log("✅ Users seeded");
  } catch (error) {
    console.error("❌ Failed to seed:", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedDevicesAndReadings();
