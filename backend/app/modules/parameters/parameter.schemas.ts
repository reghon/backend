import { z } from "zod";

export const parameterBodySchema = z.object({
  code: z.string().trim().min(1).max(50),
  name: z.string().trim().min(1).max(100),
  unit: z.string().trim().max(20).nullable().optional(),
});

export const updateParameterBodySchema = z
  .object({
    code: z.string().trim().min(1).max(50).optional(),
    name: z.string().trim().min(1).max(100).optional(),
    unit: z.string().trim().max(20).nullable().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const parameterParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type ParameterBodyInput = z.infer<typeof parameterBodySchema>;
export type UpdateParameterBodyInput = z.infer<typeof updateParameterBodySchema>;
export type ParameterParamsInput = z.infer<typeof parameterParamsSchema>;
