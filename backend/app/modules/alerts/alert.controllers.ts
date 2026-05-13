import { Request, Response } from "express";
import { getValidatedParams } from "../../utils/validated-request.util";
import { alertService } from "./alert.services";
import type { AlertDeviceParamsInput, AlertParamsInput, AlertSensorReadingParamsInput } from "./alert.schemas";

export const alertController = {
  async getAll(_req: Request, res: Response) {
    const data = await alertService.getAll();

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getById(req: Request, res: Response) {
    const params = getValidatedParams<AlertParamsInput>(req);
    const data = await alertService.getById(String(params.id));

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getByDeviceId(req: Request, res: Response) {
    const params = getValidatedParams<AlertDeviceParamsInput>(req);
    const data = await alertService.getByDeviceId(String(params.deviceId));

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getBySensorReadingId(req: Request, res: Response) {
    const params = getValidatedParams<AlertSensorReadingParamsInput>(req);
    const data = await alertService.getBySensorReadingId(String(params.sensorReadingId));

    res.status(200).json({
      message: "Success",
      data,
    });
  },
};
