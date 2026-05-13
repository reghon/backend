import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/app-error";
import { config } from "../configurations/env";

export const authenticateDevice = (req: Request, _res: Response, next: NextFunction): void => {
  const deviceToken = req.header("x-device-token");

  if (!deviceToken) {
    return next(new AppError(401, "Device token is required"));
  }

  if (!config.deviceAuth.token) {
    return next(new AppError(500, "Device auth token is not configured"));
  }

  if (deviceToken !== config.deviceAuth.token) {
    return next(new AppError(401, "Invalid device token"));
  }

  next();
};
