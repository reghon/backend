import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../utils/async-handler";
import { parameterController } from "./parameter.controllers";
import { parameterBodySchema, parameterParamsSchema, updateParameterBodySchema } from "./parameter.schemas";

const router: Router = Router();

router.get("/", asyncHandler(parameterController.getAll));

router.get("/:id", validate({ params: parameterParamsSchema }), asyncHandler(parameterController.getById));

router.post("/", validate({ body: parameterBodySchema }), asyncHandler(parameterController.create));

router.put("/:id", validate({ params: parameterParamsSchema, body: updateParameterBodySchema }), asyncHandler(parameterController.update));

router.delete("/:id", validate({ params: parameterParamsSchema }), asyncHandler(parameterController.delete));

export default router;
