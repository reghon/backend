import express, { Application } from "express";
import cors from "cors";
import pool from "./configurations/database";
import { config } from "./configurations/env";

import sensorReadingRoutes from "./modules/sensor_readings/sensor_reading.routes";
import deviceRoutes from "./modules/devices/device.routes";
import parameterRoutes from "./modules/parameters/parameter.routes";
import deviceThresholdRoutes from "./modules/device_threshold/device_threshold.routes";
import authRoutes from "./modules/auth/auth.routes";
import alertRoutes from "./modules/alerts/alert.routes";


const app: Application = express();
const PORT = Number(process.env.PORT) || config.app.port;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).send("Backend is running");
});

app.use("/api/sensor-readings", sensorReadingRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/parameters", parameterRoutes);
app.use("/api/device-thresholds", deviceThresholdRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/alerts", alertRoutes);

async function bootstrap() {
  try {
    const client = await pool.connect();
    console.log("✅ Database connected");
    client.release();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
}

bootstrap();

export default app;
