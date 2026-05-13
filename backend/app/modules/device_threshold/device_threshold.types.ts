export type DeviceThreshold = {
  id: number;
  deviceId: number;
  parameterId: number;
  warningMin: string | null;
  warningMax: string | null;
  criticalMin: string | null;
  criticalMax: string | null;
  createdAt: string;
  updatedAt: string;

  parameterCode?: string;
  parameterName?: string;
  parameterUnit?: string | null;
  deviceName?: string | null;
  deviceCode?: string;
};

export type DeviceThresholdPayload = {
  deviceId: number;
  parameterId: number;
  warningMin?: number | null;
  warningMax?: number | null;
  criticalMin?: number | null;
  criticalMax?: number | null;
};

export type UpdateDeviceThresholdPayload = {
  deviceId?: number;
  parameterId?: number;
  warningMin?: number | null;
  warningMax?: number | null;
  criticalMin?: number | null;
  criticalMax?: number | null;
};