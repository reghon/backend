import { queryCamel, queryCamelOne } from "../../utils/db.util";
import { parameterQueries } from "./parameter.queries";
import type { Parameter, ParameterPayload, UpdateParameterPayload } from "./parameter.types";

export const parameterRepository = {
  async getAll(): Promise<Parameter[]> {
    return queryCamel<Parameter>(parameterQueries.getAll);
  },

  async getById(id: number): Promise<Parameter | null> {
    return queryCamelOne<Parameter>(parameterQueries.getById, [id]);
  },

  async getByCode(code: string): Promise<Parameter | null> {
    return queryCamelOne<Parameter>(parameterQueries.getByCode, [code]);
  },

  async create(payload: ParameterPayload): Promise<Parameter | null> {
    return queryCamelOne<Parameter>(parameterQueries.create, [payload.code, payload.name, payload.unit ?? null]);
  },

  async update(id: number, payload: UpdateParameterPayload): Promise<Parameter | null> {
    return queryCamelOne<Parameter>(parameterQueries.update, [id, payload.code ?? null, payload.name ?? null, payload.unit ?? null]);
  },

  async delete(id: number): Promise<Parameter | null> {
    return queryCamelOne<Parameter>(parameterQueries.delete, [id]);
  },
};
