import { Request, Response } from "express";
import { getValidatedBody, getValidatedParams } from "../../utils/validated-request.util";
import { deviceThresholdService } from "./device_threshold.services";
import type { DeviceThresholdBodyInput, DeviceThresholdDeviceParamsInput, DeviceThresholdParamsInput, UpdateDeviceThresholdBodyInput } from "./device_threshold.schemas";

export const deviceThresholdController = {
  async getAll(_req: Request, res: Response) {
    const data = await deviceThresholdService.getAll();

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getById(req: Request, res: Response) {
    const params = getValidatedParams<DeviceThresholdParamsInput>(req);
    const data = await deviceThresholdService.getById(params.id);

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getByDeviceId(req: Request, res: Response) {
    const params = getValidatedParams<DeviceThresholdDeviceParamsInput>(req);
    const data = await deviceThresholdService.getByDeviceId(params.deviceId);

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async create(req: Request, res: Response) {
    const body = getValidatedBody<DeviceThresholdBodyInput>(req);

    const data = await deviceThresholdService.create({
      deviceId: body.deviceId,
      parameterId: body.parameterId,
      warningMin: body.warningMin,
      warningMax: body.warningMax,
      criticalMin: body.criticalMin,
      criticalMax: body.criticalMax,
    });

    res.status(201).json({
      message: "Device threshold created successfully",
      data,
    });
  },

  async update(req: Request, res: Response) {
    const params = getValidatedParams<DeviceThresholdParamsInput>(req);
    const body = getValidatedBody<UpdateDeviceThresholdBodyInput>(req);

    const data = await deviceThresholdService.update(params.id, {
      deviceId: body.deviceId,
      parameterId: body.parameterId,
      warningMin: body.warningMin,
      warningMax: body.warningMax,
      criticalMin: body.criticalMin,
      criticalMax: body.criticalMax,
    });

    res.status(200).json({
      message: "Device threshold updated successfully",
      data,
    });
  },

  async delete(req: Request, res: Response) {
    const params = getValidatedParams<DeviceThresholdParamsInput>(req);
    const data = await deviceThresholdService.delete(params.id);

    res.status(200).json({
      message: "Device threshold deleted successfully",
      data,
    });
  },
};
