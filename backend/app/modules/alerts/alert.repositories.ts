import { queryCamel, queryCamelOne } from "../../utils/db.util";
import { alertQueries } from "./alert.queries";
import type { Alert, AlertPayload } from "./alert.types";

export const alertRepository = {
  async getAll(): Promise<Alert[]> {
    return queryCamel<Alert>(alertQueries.getAll);
  },

  async getById(id: string): Promise<Alert | null> {
    return queryCamelOne<Alert>(alertQueries.getById, [id]);
  },

  async getByDeviceId(deviceId: string): Promise<Alert[]> {
    return queryCamel<Alert>(alertQueries.getByDeviceId, [deviceId]);
  },

  async getBySensorReadingId(sensorReadingId: string): Promise<Alert[]> {
    return queryCamel<Alert>(alertQueries.getBySensorReadingId, [sensorReadingId]);
  },

  async createMany(payloads: AlertPayload[]): Promise<{ id: string }[]> {
    if (payloads.length === 0) return [];

    return queryCamel<{ id: string }>(alertQueries.createMany, [JSON.stringify(payloads)]);
  },
};
