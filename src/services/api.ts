import type { EvaluateRequest, EvaluateResponse } from '../types';

const getEvaluateEndpoint = (): string => {
  // Preferida
  const primary = import.meta.env.PUBLIC_BACKEND_EVALUATE_URL as string | undefined;
  // Compatibilidad temporal (deprecado)
  const legacy = import.meta.env.PUBLIC_API_BASE_URL as string | undefined;
  const url = primary ?? legacy;
  if (!url) {
    throw new Error(
      'Falta configuración: define PUBLIC_BACKEND_EVALUATE_URL en tu entorno (.env).'
    );
  }
  return url;
};

export async function postEvaluate(payload: EvaluateRequest): Promise<EvaluateResponse> {
  const endpoint = getEvaluateEndpoint();
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = (await res.json()) as EvaluateResponse;
  if (!res.ok || data.success === false) {
    throw new Error(data?.error || `Error ${res.status}`);
  }
  return data;
}
