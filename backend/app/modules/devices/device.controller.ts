import { Request, Response } from "express";
import { getValidatedBody, getValidatedParams } from "../../utils/validated-request.util";
import { deviceService } from "./device.services";
import { DeviceBodyInput, DeviceDeviceIdParamsInput, DeviceParamsInput, UpdateDeviceBodyInput } from "./device.schemas";

export const deviceController = {
  async getAll(_req: Request, res: Response) {
    const data = await deviceService.getAll();

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getById(req: Request, res: Response) {
    const params = getValidatedParams<DeviceParamsInput>(req);

    const data = await deviceService.getById(params.id);
    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getByDeviceId(req: Request, res: Response) {
    const params = getValidatedParams<DeviceDeviceIdParamsInput>(req);

    const data = await deviceService.getByDeviceId(params.deviceId);

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async create(req: Request, res: Response) {
    const body = getValidatedBody<DeviceBodyInput>(req);

    const data = await deviceService.create({
      deviceId: body.deviceId,
      name: body.name,
      token: body.token,
      isActive: body.isActive,
    });

    res.status(201).json({
      message: "Device created successfully",
      data,
    });
  },

  async update(req: Request, res: Response) {
    const params = getValidatedParams<DeviceParamsInput>(req);
    const body = getValidatedBody<UpdateDeviceBodyInput>(req);

    const data = await deviceService.update(params.id, {
      deviceId: body.deviceId,
      name: body.name,
      token: body.token,
      isActive: body.isActive,
    });

    res.status(200).json({
      message: "Device updated successfully",
      data,
    });
  },

};
