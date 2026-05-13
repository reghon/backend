import { AppError } from "../../errors/app-error";
import { deviceRepository } from "../devices/device.repositories";
import { parameterRepository } from "../parameters/parameter.repositories";
import { deviceThresholdRepository } from "./device_threshold.repositories";
import type { DeviceThresholdPayload, UpdateDeviceThresholdPayload } from "./device_threshold.types";

export const deviceThresholdService = {
  async getAll() {
    return deviceThresholdRepository.getAll();
  },

  async getById(id: number) {
    const threshold = await deviceThresholdRepository.getById(id);

    if (!threshold) {
      throw new AppError(404, "Device threshold not found");
    }

    return threshold;
  },

  async getByDeviceId(deviceId: number) {
    return deviceThresholdRepository.getByDeviceId(deviceId);
  },

  async create(payload: DeviceThresholdPayload) {
    const device = await deviceRepository.getById(payload.deviceId);
    if (!device) {
      throw new AppError(404, "Device not found");
    }

    const parameter = await parameterRepository.getById(payload.parameterId);
    if (!parameter) {
      throw new AppError(404, "Parameter not found");
    }

    const duplicate = await deviceThresholdRepository.getByDeviceAndParameter(payload.deviceId, payload.parameterId);

    if (duplicate) {
      throw new AppError(409, "Threshold for this device and parameter already exists");
    }

    const created = await deviceThresholdRepository.create(payload);

    if (!created) {
      throw new AppError(500, "Failed to create device threshold");
    }

    return deviceThresholdRepository.getById(created.id);
  },

  async update(id: number, payload: UpdateDeviceThresholdPayload) {
    const existing = await deviceThresholdRepository.getById(id);

    if (!existing) {
      throw new AppError(404, "Device threshold not found");
    }

    const nextDeviceId = payload.deviceId ?? existing.deviceId;
    const nextParameterId = payload.parameterId ?? existing.parameterId;

    const device = await deviceRepository.getById(nextDeviceId);
    if (!device) {
      throw new AppError(404, "Device not found");
    }

    const parameter = await parameterRepository.getById(nextParameterId);
    if (!parameter) {
      throw new AppError(404, "Parameter not found");
    }

    const updated = await deviceThresholdRepository.update(id, payload);

    if (!updated) {
      throw new AppError(500, "Failed to update device threshold");
    }

    return deviceThresholdRepository.getById(updated.id);
  },

  async delete(id: number) {
    const existing = await deviceThresholdRepository.getById(id);

    if (!existing) {
      throw new AppError(404, "Device threshold not found");
    }

    const deleted = await deviceThresholdRepository.delete(id);

    if (!deleted) {
      throw new AppError(500, "Failed to delete device threshold");
    }

    return existing;
  },
};
