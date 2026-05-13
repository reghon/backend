export type AlertLevel = "warning" | "critical";

export type Alert = {
  id: string;
  sensorReadingId: string;
  deviceId: string;
  parameterId: number;
  level: AlertLevel;
  parameterCode: string;
  value: string;
  thresholdMin: string | null;
  thresholdMax: string | null;
  message: string;
  createdAt: string;

  parameterName?: string;
  parameterUnit?: string | null;
  deviceName?: string | null;
  deviceCode?: string;
  recordedAt?: string;
};

export type AlertPayload = {
  sensorReadingId: string;
  deviceId: string;
  parameterId: number;
  level: AlertLevel;
  parameterCode: string;
  value: number;
  thresholdMin?: number | null;
  thresholdMax?: number | null;
  message: string;
};

export type AlertParams = {
  id: string;
};

export type AlertDeviceParams = {
  deviceId: string;
};
