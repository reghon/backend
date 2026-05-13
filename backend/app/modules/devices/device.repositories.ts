import { queryCamel, queryCamelOne } from "../../utils/db.util";
import { deviceQueries } from "./device.queries";
import { Device, DevicePayload, UpdateDevicePayload } from "./device.types";

export const deviceRepository = {
  async getAll(): Promise<Device[]> {
    return queryCamel<Device>(deviceQueries.getAll);
  },

  async getByDeviceId(deviceId: string): Promise<Device | null> {
    return queryCamelOne<Device>(deviceQueries.getByDeviceId, [deviceId]);
  },

  async create(data: DevicePayload): Promise<Device | null> {
    return queryCamelOne<Device>(deviceQueries.create, [data.deviceId, data.name ?? null, data.token ?? null, data.isActive ?? true]);
  },
  
  async getById(id: number): Promise<Device | null> {
    return queryCamelOne<Device>(deviceQueries.getById, [id]);
  },

  async update(id: number, data: UpdateDevicePayload): Promise<Device | null> {
    return queryCamelOne<Device>(deviceQueries.update, [id, data.deviceId ?? null, data.name ?? null, data.token ?? null, data.isActive ?? null]);
  },
};
