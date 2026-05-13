export type SensorReading = {
  id: string;
  deviceId: string;
  temperature: string | null;
  humidity: string | null;
  carbondioxide: string | null;
  recordedAt: string;
  createdAt: string;
};

export type SensorReadingPayload = {
  deviceId: string;
  temperature: number | null;
  humidity: number | null;
  carbondioxide: number | null;
  recordedAt?: string;
};

export type SensorReadingParams = {
  id: string;
};

export type SensorReadingDeviceParams = {
  deviceId: string;
};