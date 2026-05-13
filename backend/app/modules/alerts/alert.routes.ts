import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../utils/async-handler";
import { alertController } from "./alert.controllers";
import { alertDeviceParamsSchema, alertParamsSchema, alertSensorReadingParamsSchema } from "./alert.schemas";

const router: Router = Router();

router.get("/", asyncHandler(alertController.getAll));
router.get("/device/:deviceId", validate({ params: alertDeviceParamsSchema }), asyncHandler(alertController.getByDeviceId));
router.get("/sensor-reading/:sensorReadingId", validate({ params: alertSensorReadingParamsSchema }), asyncHandler(alertController.getBySensorReadingId));
router.get("/:id", validate({ params: alertParamsSchema }), asyncHandler(alertController.getById));

export default router;
