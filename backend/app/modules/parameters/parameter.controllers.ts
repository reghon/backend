import { Request, Response } from "express";
import { getValidatedBody, getValidatedParams } from "../../utils/validated-request.util";
import { parameterService } from "./parameter.services";
import type { ParameterBodyInput, ParameterParamsInput, UpdateParameterBodyInput } from "./parameter.schemas";

export const parameterController = {
  async getAll(_req: Request, res: Response) {
    const data = await parameterService.getAll();

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async getById(req: Request, res: Response) {
    const params = getValidatedParams<ParameterParamsInput>(req);
    const data = await parameterService.getById(params.id);

    res.status(200).json({
      message: "Success",
      data,
    });
  },

  async create(req: Request, res: Response) {
    const body = getValidatedBody<ParameterBodyInput>(req);

    const data = await parameterService.create({
      code: body.code,
      name: body.name,
      unit: body.unit,
    });

    res.status(201).json({
      message: "Parameter created successfully",
      data,
    });
  },

  async update(req: Request, res: Response) {
    const params = getValidatedParams<ParameterParamsInput>(req);
    const body = getValidatedBody<UpdateParameterBodyInput>(req);

    const data = await parameterService.update(params.id, {
      code: body.code,
      name: body.name,
      unit: body.unit,
    });

    res.status(200).json({
      message: "Parameter updated successfully",
      data,
    });
  },

  async delete(req: Request, res: Response) {
    const params = getValidatedParams<ParameterParamsInput>(req);

    const data = await parameterService.delete(params.id);

    res.status(200).json({
      message: "Parameter deleted successfully",
      data,
    });
  },
};
