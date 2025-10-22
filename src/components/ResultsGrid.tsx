import React from 'react';
import type { EvaluateResponse } from '../types';
import { EP_LABEL_TO_CODE } from '../constants/Values';
import { SupplierCard } from './SupplierCard';
import { EmptyState } from './EmptyState';

export const ResultsGrid: React.FC<{ response: EvaluateResponse | null; error?: string | null }> = ({ response, error }) => {
  if (error) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800">{error}</div>
    );
  }

  if (!response) {
    return <EmptyState />;
  }

  const label = response.result?.label;
  const epCode = EP_LABEL_TO_CODE(label);
  return (
    <div className="grid gap-4 sm:grid-cols-1">
      <SupplierCard label={label} epCode={epCode} result={response.result} />
    </div>
  );
};
