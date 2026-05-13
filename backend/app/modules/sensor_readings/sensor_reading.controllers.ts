import { Request, Response } from "express";
import { getValidatedBody, getValidatedParams } from "../../utils/validated-request.util";
import { sensorReadingService } from "./sensor_reading.services";
import { SensorReadingBodyInput, SensorReadingDeviceParamsInput, SensorReadingParamsInput } from "./sensor_reading.schemas";

export const sensorReadingController = {
  async getAll(_req: Request, res: Response) {
    const data = await sensorReadingService.getAll();

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getById(req: Request, res: Response) {
    const params = getValidatedParams<SensorReadingParamsInput>(req);

    const data = await sensorReadingService.getById(String(params.id));

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getByDeviceId(req: Request, res: Response) {
    const params = getValidatedParams<SensorReadingDeviceParamsInput>(req);

    const data = await sensorReadingService.getByDeviceId(String(params.deviceId));

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async create(req: Request, res: Response) {
    const body = getValidatedBody<SensorReadingBodyInput>(req);

    const data = await sensorReadingService.create({
      deviceId: String(body.deviceId),
      temperature: body.temperature,
      humidity: body.humidity,
      carbondioxide: body.carbondioxide,
      recordedAt: body.recordedAt,
    });

    res.status(201).json({
      message: "Sensor reading created successfully",
      data,
    });
  },
};
