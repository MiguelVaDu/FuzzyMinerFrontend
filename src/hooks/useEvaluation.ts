import { useCallback, useMemo, useState } from 'react';
import type { EvaluateRequest, EvaluateResponse } from '../types';
import { postEvaluate } from '../services/api';

export function useEvaluation(initial?: Partial<EvaluateRequest>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<EvaluateResponse | null>(null);

  const submit = useCallback(async (payload: EvaluateRequest) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await postEvaluate(payload);
      setData(res);
    } catch (e: any) {
      setError(e?.message ?? 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  return useMemo(
    () => ({ loading, error, data, submit }),
    [loading, error, data, submit]
  );
}
