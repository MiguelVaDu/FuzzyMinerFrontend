export type Code = string;

export type Option = {
  code: Code;
  label: string;
};

export type EPCode = 'NOC' | 'POC' | 'COM' | 'MUY';

export type EvaluateRequest = {
  CIS: string | number;
  PRP: string | number;
  CCT: string | number;
  SF: string | number;
  SP: string | number;
  includeDetails?: boolean;
};

export type EvaluateResult = {
  label?: string;
  crisp?: number;
  // Passthrough de detalles opcionales del backend
  [key: string]: unknown;
};

export type EvaluateResponse = {
  success: boolean;
  result?: EvaluateResult;
  error?: string;
};
