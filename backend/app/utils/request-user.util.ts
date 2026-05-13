import { Request } from "express";
import { AppError } from "../errors/app-error";
import { AccessTokenPayload } from "./jwt.util";

export const requireAuthUser = (req: Request): AccessTokenPayload => {
  if (!req.user?.userId) {
    throw new AppError(401, "Unauthorized");
  }

  return req.user;
};

export const requireUserId = (req: Request): string => {
  return requireAuthUser(req).userId;
};
