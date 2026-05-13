import { Router } from "express";
import { validate } from "../../middlewares/validate.middleware";
import { asyncHandler } from "../../utils/async-handler";
import { authenticateDevice } from "../../middlewares/authenticate-device.middlleware";
import { sensorReadingController } from "./sensor_reading.controllers";
import { sensorReadingBodySchema, sensorReadingDeviceParamsSchema, sensorReadingParamsSchema } from "./sensor_reading.schemas";

const router: Router = Router();

router.get("/", asyncHandler(sensorReadingController.getAll));
router.get("/device/:deviceId", validate({ params: sensorReadingDeviceParamsSchema }), asyncHandler(sensorReadingController.getByDeviceId));
router.get("/:id", validate({ params: sensorReadingParamsSchema }), asyncHandler(sensorReadingController.getById));

router.use(authenticateDevice);
router.post("/", validate({ body: sensorReadingBodySchema }), asyncHandler(sensorReadingController.create));

export default router;
