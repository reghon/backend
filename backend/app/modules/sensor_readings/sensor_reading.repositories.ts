import { queryCamel, queryCamelOne } from "../../utils/db.util";
import { sensorReadingQueries } from "./sensor_reading.queries";
import { SensorReading, SensorReadingPayload } from "./sensor_reading.types";

export const sensorReadingRepository = {
  async getAll(): Promise<SensorReading[]> {
    return queryCamel<SensorReading>(sensorReadingQueries.getAll);
  },

  async getById(id: string): Promise<SensorReading | null> {
    return queryCamelOne<SensorReading>(sensorReadingQueries.getById, [id]);
  },

  async getByDeviceId(deviceId: string): Promise<SensorReading[]> {
    return queryCamel<SensorReading>(sensorReadingQueries.getByDeviceId, [deviceId]);
  },

  async create(data: SensorReadingPayload): Promise<SensorReading | null> {
    return queryCamelOne<SensorReading>(sensorReadingQueries.create, [data.deviceId, data.temperature, data.humidity, data.carbondioxide, data.recordedAt ?? null]);
  },
};
