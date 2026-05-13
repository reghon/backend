import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../utils/async-handler";
import { deviceThresholdController } from "./device_threshold.controllers";
import { deviceThresholdBodySchema, deviceThresholdDeviceParamsSchema, deviceThresholdParamsSchema, updateDeviceThresholdBodySchema } from "./device_threshold.schemas";

const router: Router = Router();

router.get("/", asyncHandler(deviceThresholdController.getAll));

router.get("/device/:deviceId", validate({ params: deviceThresholdDeviceParamsSchema }), asyncHandler(deviceThresholdController.getByDeviceId));

router.get("/:id", validate({ params: deviceThresholdParamsSchema }), asyncHandler(deviceThresholdController.getById));

router.post("/", validate({ body: deviceThresholdBodySchema }), asyncHandler(deviceThresholdController.create));

router.put(
  "/:id",
  validate({
    params: deviceThresholdParamsSchema,
    body: updateDeviceThresholdBodySchema,
  }),
  asyncHandler(deviceThresholdController.update),
);

router.delete("/:id", validate({ params: deviceThresholdParamsSchema }), asyncHandler(deviceThresholdController.delete));

export default router;
