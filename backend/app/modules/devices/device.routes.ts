import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../utils/async-handler";
import { deviceController } from "./device.controller";
import { deviceBodySchema, deviceDeviceIdParamsSchema, deviceParamsSchema, updateDeviceBodySchema } from "./device.schemas";

const router: Router = Router();

router.get("/", asyncHandler(deviceController.getAll));
router.get("/device-id/:deviceId", validate({ params: deviceDeviceIdParamsSchema }), asyncHandler(deviceController.getByDeviceId));
router.get("/:id", validate({ params: deviceParamsSchema }), asyncHandler(deviceController.getById));

router.post("/", validate({ body: deviceBodySchema }), asyncHandler(deviceController.create));

router.put("/:id", validate({ params: deviceParamsSchema, body: updateDeviceBodySchema }), asyncHandler(deviceController.update));

export default router;
