import { z } from "zod";

export const deviceThresholdBodySchema = z.object({
  deviceId: z.coerce.number().int().positive(),
  parameterId: z.coerce.number().int().positive(),
  warningMin: z.coerce.number().nullable().optional(),
  warningMax: z.coerce.number().nullable().optional(),
  criticalMin: z.coerce.number().nullable().optional(),
  criticalMax: z.coerce.number().nullable().optional(),
});

export const updateDeviceThresholdBodySchema = z
  .object({
    deviceId: z.coerce.number().int().positive().optional(),
    parameterId: z.coerce.number().int().positive().optional(),
    warningMin: z.coerce.number().nullable().optional(),
    warningMax: z.coerce.number().nullable().optional(),
    criticalMin: z.coerce.number().nullable().optional(),
    criticalMax: z.coerce.number().nullable().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const deviceThresholdParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const deviceThresholdDeviceParamsSchema = z.object({
  deviceId: z.coerce.number().int().positive(),
});

export type DeviceThresholdBodyInput = z.infer<typeof deviceThresholdBodySchema>;
export type UpdateDeviceThresholdBodyInput = z.infer<typeof updateDeviceThresholdBodySchema>;
export type DeviceThresholdParamsInput = z.infer<typeof deviceThresholdParamsSchema>;
export type DeviceThresholdDeviceParamsInput = z.infer<typeof deviceThresholdDeviceParamsSchema>;
