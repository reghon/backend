import { AppError } from "../../errors/app-error";
import { alertService } from "../alerts/alert.services";
import { sensorReadingRepository } from "./sensor_reading.repositories";
import { SensorReadingPayload } from "./sensor_reading.types";

export const sensorReadingService = {
  async getAll() {
    return sensorReadingRepository.getAll();
  },

  async getById(id: string) {
    const sensorReading = await sensorReadingRepository.getById(id);

    if (!sensorReading) {
      throw new AppError(404, "Sensor reading not found");
    }

    return sensorReading;
  },

  async getByDeviceId(deviceId: string) {
    return sensorReadingRepository.getByDeviceId(deviceId);
  },

  async create(data: SensorReadingPayload) {
    const createdSensorReading = await sensorReadingRepository.create(data);

    if (!createdSensorReading) {
      throw new AppError(500, "Failed to create sensor reading");
    }

    const alerts = await alertService.createFromSensorReading(createdSensorReading);

    return {
      ...createdSensorReading,
      alerts,
    };
  },
};