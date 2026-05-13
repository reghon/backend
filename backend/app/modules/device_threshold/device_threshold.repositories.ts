import { queryCamel, queryCamelOne } from "../../utils/db.util";
import { deviceThresholdQueries } from "./device_threshold.queries";
import type { DeviceThreshold, DeviceThresholdPayload, UpdateDeviceThresholdPayload } from "./device_threshold.types";

export const deviceThresholdRepository = {
  async getAll(): Promise<DeviceThreshold[]> {
    return queryCamel<DeviceThreshold>(deviceThresholdQueries.getAll);
  },

  async getById(id: number): Promise<DeviceThreshold | null> {
    return queryCamelOne<DeviceThreshold>(deviceThresholdQueries.getById, [id]);
  },

  async getByDeviceId(deviceId: number): Promise<DeviceThreshold[]> {
    return queryCamel<DeviceThreshold>(deviceThresholdQueries.getByDeviceId, [deviceId]);
  },

  async getByDeviceAndParameter(deviceId: number, parameterId: number): Promise<DeviceThreshold | null> {
    return queryCamelOne<DeviceThreshold>(deviceThresholdQueries.getByDeviceAndParameter, [deviceId, parameterId]);
  },

  async create(payload: DeviceThresholdPayload): Promise<{ id: number } | null> {
    return queryCamelOne<{ id: number }>(deviceThresholdQueries.create, [payload.deviceId, payload.parameterId, payload.warningMin ?? null, payload.warningMax ?? null, payload.criticalMin ?? null, payload.criticalMax ?? null]);
  },

  async update(id: number, payload: UpdateDeviceThresholdPayload): Promise<{ id: number } | null> {
    return queryCamelOne<{ id: number }>(deviceThresholdQueries.update, [
      id,
      payload.deviceId ?? null,
      payload.parameterId ?? null,
      payload.warningMin ?? null,
      payload.warningMax ?? null,
      payload.criticalMin ?? null,
      payload.criticalMax ?? null,
    ]);
  },

  async delete(id: number): Promise<{ id: number } | null> {
    return queryCamelOne<{ id: number }>(deviceThresholdQueries.delete, [id]);
  },
};
