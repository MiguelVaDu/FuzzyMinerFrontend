import React, { useId, useState } from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import type { EvaluateResult, EPCode } from '../types';
import { EP_CODE_TO_FULL, EP_CODE_TO_DESCRIPTION, EP_CODE_TO_ACTION } from '../constants/Values';

function epBadgeColor(code?: EPCode) {
  switch (code) {
    case 'MUY':
      return 'green' as const;
    case 'COM':
      return 'cyan' as const;
    case 'POC':
      return 'amber' as const;
    case 'NOC':
      return 'red' as const;
    default:
      return 'gray' as const;
  }
}

export const SupplierCard: React.FC<{
  label?: string;
  epCode?: EPCode;
  result?: EvaluateResult | null;
}> = ({ label, epCode, result }) => {
  const extraKeys = Object.keys(result || {}).filter((k) => k !== 'label' && k !== 'crisp');
  const fmt = (v: unknown) => {
    if (v == null) return String(v);
    if (typeof v === 'object') {
      try { return JSON.stringify(v); } catch { return '[obj]'; }
    }
    return String(v);
  };
  return (
    <Card>
      <div className="flex items-baseline gap-3 flex-wrap">
        <div className="text-sm text-gray-500 flex items-center gap-2">
          Elegibilidad del proveedor (EP)
          <span className="group/ep relative inline-flex items-center align-middle">
            <button
              type="button"
              aria-label="Información"
              className="h-4 w-4 flex items-center justify-center rounded-full bg-slate-700 text-[10px] text-slate-100"
            >i</button>
            <span
              role="tooltip"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-6 z-10 hidden w-64 rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-[11px] leading-relaxed text-slate-100 shadow-lg group-hover/ep:block group-focus-within/ep:block"
            >
              Indica cuán competitivo es un proveedor a partir de cinco criterios (CIS, PRP, CCT, SF, SP).
              La etiqueta refleja el nivel (NOC/POC/COM/MUY) y el valor crisp ayuda a priorizar y comparar.
            </span>
          </span>
        </div>
        {label && <div className="text-xl font-semibold text-gray-900">{label}</div>}
        {epCode && <Badge color={epBadgeColor(epCode)}>{epCode}</Badge>}
      </div>
      {typeof result?.crisp === 'number' && (
        <div className="mt-2 text-sm text-gray-600">crisp: {result.crisp.toFixed(4)}</div>
      )}

      {epCode && (
        <div className="mt-3 text-sm">
          <div className="text-slate-400">Nivel</div>
          <div className="font-medium text-slate-200">{EP_CODE_TO_FULL[epCode]}</div>
        </div>
      )}

      {epCode && (
        <div className="mt-2 text-sm text-slate-300 break-words">
          {EP_CODE_TO_DESCRIPTION[epCode]}
        </div>
      )}

      {epCode && (
        <CollapsibleSuggestion epCode={epCode} />
      )}

      {/* Texto general removido por solicitud del usuario */}

      {extraKeys.length > 0 && (
        <div className="mt-4">
          <div className="text-xs uppercase tracking-wide text-slate-400">Detalles adicionales</div>
          <ul className="mt-2 text-xs text-slate-300 space-y-1 break-words">
            {extraKeys.slice(0, 6).map((k) => (
              <li key={k}>
                <span className="text-slate-400">{k}:</span> {fmt((result as any)[k])}
              </li>
            ))}
          </ul>
          <div className="mt-1 text-[11px] text-slate-500">Los campos pueden variar según lo que devuelva el backend.</div>
        </div>
      )}
    </Card>
  );
};

const CollapsibleSuggestion: React.FC<{ epCode: EPCode }> = ({ epCode }) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const full = EP_CODE_TO_FULL[epCode];
  const labelBtn = open ? `Ocultar sugerencia` : `Ver sugerencia`;

  return (
    <div className="mt-3 text-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="text-slate-400">Sugerencia</div>
        <button
          type="button"
          className="text-xs inline-flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-slate-200 hover:bg-slate-800"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {labelBtn}
          <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
        </button>
      </div>
      <div id={panelId} className={`${open ? 'mt-2' : 'mt-0 hidden'} text-slate-200`}>
        <div className="text-xs text-slate-400 mb-1">para {full}</div>
        {EP_CODE_TO_ACTION[epCode]}
      </div>
    </div>
  );
};
