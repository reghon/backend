import { AppError } from "../../errors/app-error";
import { parameterRepository } from "./parameter.repositories";
import type { ParameterPayload, UpdateParameterPayload } from "./parameter.types";

export const parameterService = {
  async getAll() {
    return parameterRepository.getAll();
  },

  async getById(id: number) {
    const parameter = await parameterRepository.getById(id);

    if (!parameter) {
      throw new AppError(404, "Parameter not found");
    }

    return parameter;
  },

  async create(payload: ParameterPayload) {
    const existing = await parameterRepository.getByCode(payload.code);

    if (existing) {
      throw new AppError(409, "Parameter code already exists");
    }

    const created = await parameterRepository.create(payload);

    if (!created) {
      throw new AppError(500, "Failed to create parameter");
    }

    return created;
  },

  async update(id: number, payload: UpdateParameterPayload) {
    const existing = await parameterRepository.getById(id);

    if (!existing) {
      throw new AppError(404, "Parameter not found");
    }

    if (payload.code && payload.code !== existing.code) {
      const duplicate = await parameterRepository.getByCode(payload.code);

      if (duplicate) {
        throw new AppError(409, "Parameter code already exists");
      }
    }

    const updated = await parameterRepository.update(id, payload);

    if (!updated) {
      throw new AppError(500, "Failed to update parameter");
    }

    return updated;
  },

  async delete(id: number) {
    const existing = await parameterRepository.getById(id);

    if (!existing) {
      throw new AppError(404, "Parameter not found");
    }

    const deleted = await parameterRepository.delete(id);

    if (!deleted) {
      throw new AppError(500, "Failed to delete parameter");
    }

    return deleted;
  },
};
