import { z } from "zod";

export const deviceBodySchema = z.object({
  deviceId: z.string().trim().min(1, "Device id is required").max(100, "Device id must not exceed 100 characters"),

  name: z.union([z.string().trim().max(150, "Name must not exceed 150 characters"), z.null()]).optional(),

  token: z.string().trim().min(1, "Token must not be empty").max(255, "Token must not exceed 255 characters").optional(),

  isActive: z.boolean().optional(),
});

export const updateDeviceBodySchema = z
  .object({
    deviceId: z.string().trim().min(1, "Device id must not be empty").max(100, "Device id must not exceed 100 characters").optional(),

    name: z.union([z.string().trim().max(150, "Name must not exceed 150 characters"), z.null()]).optional(),

    token: z.string().trim().min(1, "Token must not be empty").max(255, "Token must not exceed 255 characters").optional(),

    isActive: z.boolean().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const deviceParamsSchema = z.object({
  id: z.coerce.number().int().positive("Invalid device id"),
});

export const deviceDeviceIdParamsSchema = z.object({
  deviceId: z.string().trim().min(1, "Device id is required").max(100, "Device id must not exceed 100 characters"),
});

export type DeviceBodyInput = z.infer<typeof deviceBodySchema>;
export type UpdateDeviceBodyInput = z.infer<typeof updateDeviceBodySchema>;
export type DeviceParamsInput = z.infer<typeof deviceParamsSchema>;
export type DeviceDeviceIdParamsInput = z.infer<typeof deviceDeviceIdParamsSchema>;
