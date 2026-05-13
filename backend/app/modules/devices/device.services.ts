import { AppError } from "../../errors/app-error";
import { deviceRepository } from "./device.repositories";
import { DevicePayload, UpdateDevicePayload } from "./device.types";

export const deviceService = {
  async getAll() {
    return deviceRepository.getAll();
  },

  async getById(id: number) {
    const device = await deviceRepository.getById(id);

    if (!device) {
      throw new AppError(404, "Device not found");
    }

    return device;
  },

  async getByDeviceId(deviceId: string) {
    const device = await deviceRepository.getByDeviceId(deviceId);

    if (!device) {
      throw new AppError(404, "Device not found");
    }

    return device;
  },

  async create(data: DevicePayload) {
    const existingDevice = await deviceRepository.getByDeviceId(data.deviceId);

    if (existingDevice) {
      throw new AppError(409, "Device id already exists");
    }

    const createdDevice = await deviceRepository.create(data);

    if (!createdDevice) {
      throw new AppError(500, "Failed to create device");
    }

    return createdDevice;
  },

  async update(id: number, data: UpdateDevicePayload) {
    const existingDevice = await deviceRepository.getById(id);

    if (!existingDevice) {
      throw new AppError(404, "Device not found");
    }

    if (data.deviceId && data.deviceId !== existingDevice.deviceId) {
      const duplicateDevice = await deviceRepository.getByDeviceId(data.deviceId);

      if (duplicateDevice) {
        throw new AppError(409, "Device id already exists");
      }
    }

    const updatedDevice = await deviceRepository.update(id, data);

    if (!updatedDevice) {
      throw new AppError(500, "Failed to update device");
    }

    return updatedDevice;
  },

};
