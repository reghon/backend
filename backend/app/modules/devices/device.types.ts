export type Device = {
  id: number;
  deviceId: string;
  name: string | null;
  token: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastConnection: string | null;
};

export type DevicePayload = {
  deviceId: string;
  name?: string | null;
  token?: string;
  isActive?: boolean;
};

export type UpdateDevicePayload = {
  deviceId?: string;
  name?: string | null;
  token?: string;
  isActive?: boolean;
};
