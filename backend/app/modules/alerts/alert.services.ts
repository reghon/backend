import { AppError } from "../../errors/app-error";
import { deviceThresholdRepository } from "../device_threshold/device_threshold.repositories";
import { alertRepository } from "./alert.repositories";
import type { AlertLevel, AlertPayload } from "./alert.types";
import type { SensorReading } from "../sensor_readings/sensor_reading.types";
import type { DeviceThreshold } from "../device_threshold/device_threshold.types";

type SupportedReadingParameter = "temperature" | "humidity" | "carbondioxide";

type DbAlertPayload = {
  sensor_reading_id: string;
  device_id: string;
  parameter_id: number;
  level: AlertLevel;
  parameter_code: string;
  value: number;
  threshold_min: number | null;
  threshold_max: number | null;
  message: string;
};

const normalizeParameterCode = (code?: string | null): SupportedReadingParameter | null => {
  if (!code) return null;

  const normalized = code.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (["temperature", "temp", "suhu"].includes(normalized)) return "temperature";
  if (["humidity", "hum", "kelembaban"].includes(normalized)) return "humidity";
  if (["carbondioxide", "carbon dioxide", "co2", "co"].includes(normalized)) return "carbondioxide";

  return null;
};

const toNumberOrNull = (value: string | number | null | undefined): number | null => {
  if (value === null || value === undefined) return null;

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : null;
};

const evaluateAlertLevel = (value: number, threshold: DeviceThreshold): { level: AlertLevel; thresholdMin: number | null; thresholdMax: number | null } | null => {
  const criticalMin = toNumberOrNull(threshold.criticalMin);
  const criticalMax = toNumberOrNull(threshold.criticalMax);
  const warningMin = toNumberOrNull(threshold.warningMin);
  const warningMax = toNumberOrNull(threshold.warningMax);

  if (criticalMin !== null && value < criticalMin) {
    return { level: "critical", thresholdMin: criticalMin, thresholdMax: null };
  }

  if (criticalMax !== null && value > criticalMax) {
    return { level: "critical", thresholdMin: null, thresholdMax: criticalMax };
  }

  if (warningMin !== null && value < warningMin) {
    return { level: "warning", thresholdMin: warningMin, thresholdMax: null };
  }

  if (warningMax !== null && value > warningMax) {
    return { level: "warning", thresholdMin: null, thresholdMax: warningMax };
  }

  return null;
};

const buildAlertMessage = (params: { level: AlertLevel; parameterName?: string; parameterCode: string; value: number; thresholdMin: number | null; thresholdMax: number | null; unit?: string | null }) => {
  const parameterLabel = params.parameterName || params.parameterCode;
  const unit = params.unit ? ` ${params.unit}` : "";

  if (params.thresholdMin !== null) {
    return `${parameterLabel} ${params.level}: value ${params.value}${unit} is below minimum threshold ${params.thresholdMin}${unit}`;
  }

  return `${parameterLabel} ${params.level}: value ${params.value}${unit} is above maximum threshold ${params.thresholdMax}${unit}`;
};

export const alertService = {
  async getAll() {
    return alertRepository.getAll();
  },

  async getById(id: string) {
    const alert = await alertRepository.getById(id);

    if (!alert) {
      throw new AppError(404, "Alert not found");
    }

    return alert;
  },

  async getByDeviceId(deviceId: string) {
    return alertRepository.getByDeviceId(deviceId);
  },

  async getBySensorReadingId(sensorReadingId: string) {
    return alertRepository.getBySensorReadingId(sensorReadingId);
  },

  async createFromSensorReading(sensorReading: SensorReading) {
    const deviceId = Number(sensorReading.deviceId);

    if (!Number.isFinite(deviceId)) {
      throw new AppError(400, "Invalid sensor reading device id");
    }

    const thresholds = await deviceThresholdRepository.getByDeviceId(deviceId);

    const alertPayloads = thresholds.reduce<DbAlertPayload[]>((payloads, threshold) => {
      const readingKey = normalizeParameterCode(threshold.parameterCode) || normalizeParameterCode(threshold.parameterName);

      if (!readingKey) return payloads;

      const readingValue = toNumberOrNull(sensorReading[readingKey]);
      if (readingValue === null) return payloads;

      const evaluation = evaluateAlertLevel(readingValue, threshold);
      if (!evaluation) return payloads;

      const parameterCode = threshold.parameterCode || readingKey;

      payloads.push({
        sensor_reading_id: sensorReading.id,
        device_id: sensorReading.deviceId,
        parameter_id: threshold.parameterId,
        level: evaluation.level,
        parameter_code: parameterCode,
        value: readingValue,
        threshold_min: evaluation.thresholdMin,
        threshold_max: evaluation.thresholdMax,
        message: buildAlertMessage({
          level: evaluation.level,
          parameterName: threshold.parameterName,
          parameterCode,
          value: readingValue,
          thresholdMin: evaluation.thresholdMin,
          thresholdMax: evaluation.thresholdMax,
          unit: threshold.parameterUnit,
        }),
      });

      return payloads;
    }, []);

    if (alertPayloads.length === 0) {
      return [];
    }

    const created = await alertRepository.createMany(alertPayloads as unknown as AlertPayload[]);

    if (created.length !== alertPayloads.length) {
      throw new AppError(500, "Failed to create sensor reading alerts");
    }

    return alertRepository.getBySensorReadingId(sensorReading.id);
  },
};
