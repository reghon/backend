import { z } from "zod";

export const alertParamsSchema = z.object({
  id: z.coerce.number().int().positive("Invalid alert id"),
});

export const alertDeviceParamsSchema = z.object({
  deviceId: z.coerce.number().int().positive("Invalid device id"),
});

export const alertSensorReadingParamsSchema = z.object({
  sensorReadingId: z.coerce.number().int().positive("Invalid sensor reading id"),
});

export type AlertParamsInput = z.infer<typeof alertParamsSchema>;
export type AlertDeviceParamsInput = z.infer<typeof alertDeviceParamsSchema>;
export type AlertSensorReadingParamsInput = z.infer<typeof alertSensorReadingParamsSchema>;
