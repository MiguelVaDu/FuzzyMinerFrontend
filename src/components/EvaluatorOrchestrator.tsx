import React from 'react';
import type { EvaluateRequest } from '../types';
import { useEvaluation } from '../hooks/useEvaluation';
import FiltersForm from './FiltersForm';
import { ResultsGrid } from './ResultsGrid';

const EvaluatorOrchestrator: React.FC = () => {
  const { loading, error, data, submit } = useEvaluation();

  const onSubmit = (p: EvaluateRequest) => {
    void submit(p);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start">
      <div>
        <FiltersForm onSubmit={onSubmit} loading={loading} />
      </div>
      <div>
        <ResultsGrid response={data} error={error} />
      </div>
    </div>
  );
};

export default EvaluatorOrchestrator;
