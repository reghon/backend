export type Parameter = {
  id: number;
  code: string;
  name: string;
  unit: string | null;
};

export type ParameterPayload = {
  code: string;
  name: string;
  unit?: string | null;
};

export type UpdateParameterPayload = {
  code?: string;
  name?: string;
  unit?: string | null;
};
