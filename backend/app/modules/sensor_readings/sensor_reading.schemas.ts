import { z } from "zod";

const nullableDecimalField = (fieldName: string) =>
  z.union([z.number(), z.null()]).refine((value) => value === null || Number.isFinite(value), {
    message: `${fieldName} must be a valid number`,
  });

const isoDateTimeLocalOrUtc = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z)?$/, "Recorded at must be a valid ISO datetime");

export const sensorReadingBodySchema = z.object({
  deviceId: z.coerce.number().int().positive("Device id must be a positive integer"),
  temperature: nullableDecimalField("Temperature"),
  humidity: nullableDecimalField("Humidity"),
  carbondioxide: nullableDecimalField("Carbon dioxide"),
  recordedAt: isoDateTimeLocalOrUtc.optional(),
});

export const sensorReadingParamsSchema = z.object({
  id: z.coerce.number().int().positive("Invalid sensor reading id"),
});

export const sensorReadingDeviceParamsSchema = z.object({
  deviceId: z.coerce.number().int().positive("Invalid device id"),
});

export type SensorReadingBodyInput = z.infer<typeof sensorReadingBodySchema>;
export type SensorReadingParamsInput = z.infer<typeof sensorReadingParamsSchema>;
export type SensorReadingDeviceParamsInput = z.infer<typeof sensorReadingDeviceParamsSchema>;
