import type { Option, EPCode } from '../types';

export const OPTIONS: Record<'CIS'|'PRP'|'CCT'|'SF'|'SP', Option[]> = {
  CIS: [
    { code: 'BAJ', label: 'Baja' },
    { code: 'MED', label: 'Media' },
    { code: 'ALT', label: 'Alta' }
  ],
  PRP: [
    { code: 'COS', label: 'Costoso' },
    { code: 'COM', label: 'Competitivo' },
    { code: 'ECO', label: 'Económico' }
  ],
  CCT: [
    { code: 'DEF', label: 'Deficiente' },
    { code: 'BUE', label: 'Bueno' },
    { code: 'EXC', label: 'Excelente' }
  ],
  SF: [
    { code: 'INE', label: 'Inestable' },
    { code: 'EST', label: 'Estable' },
    { code: 'SOL', label: 'Sólido' }
  ],
  SP: [
    { code: 'DEF', label: 'Deficiente' },
    { code: 'BUE', label: 'Bueno' },
    { code: 'EXC', label: 'Excelente' }
  ]
};

export const DEFAULTS = {
  CIS: 'MED',
  PRP: 'COM',
  CCT: 'BUE',
  SF: 'EST',
  SP: 'BUE'
} as const;

export const EP_LABEL_TO_CODE = (label?: string): EPCode | undefined => {
  if (!label) return undefined;
  const normalized = label.trim().toLowerCase();
  if (normalized.includes('no com')) return 'NOC';
  if (normalized.includes('poco')) return 'POC';
  if (normalized.includes('muy')) return 'MUY';
  if (normalized.includes('com')) return 'COM';
  return undefined;
};

export const EP_CODE_TO_FULL: Record<EPCode, string> = {
  NOC: 'NO COMPETITIVO',
  POC: 'POCO COMPETITIVO',
  COM: 'COMPETITIVO',
  MUY: 'MUY COMPETITIVO'
};

export const EP_CODE_TO_DESCRIPTION: Record<EPCode, string> = {
  NOC: 'El proveedor no alcanza los umbrales mínimos en uno o varios criterios clave (calidad, cumplimiento, finanzas o servicio). Implica alto riesgo operativo y de costo. Se recomienda descartar o solicitar un plan de mejora antes de reconsiderar.',
  POC: 'El proveedor cumple parcialmente los requisitos. Puede considerarse como opción alternativa bajo seguimiento, con acciones de mejora específicas (precios, cumplimiento o servicio) y un periodo de prueba limitado.',
  COM: 'El proveedor cumple los requisitos establecidos y es apto para contratación. Presenta equilibrio entre calidad, costo y cumplimiento, con riesgo controlado. Recomendación favorable para adjudicación.',
  MUY: 'El proveedor sobresale en la mayoría de los criterios y aporta mayor confiabilidad y valor. Candidato prioritario para contratación y/o acuerdos de largo plazo (p. ej., contratos marco).'
};

export const EP_CODE_TO_ACTION: Record<EPCode, string> = {
  NOC: 'Descartar en su estado actual. Solicitar un plan correctivo documentado y reevaluar cuando se evidencien mejoras medibles.',
  POC: 'Considerar como alternativa sujeta a plan de mejora y seguimiento con KPIs (cumplimiento y calidad). Evaluar en periodo de prueba.',
  COM: 'Apto para adjudicación. Monitorear con KPIs acordados y revisar condiciones comerciales periódicamente.',
  MUY: 'Priorizar para contratación y explorar acuerdos de largo plazo (contrato marco), manteniendo revisión de desempeño continua.'
};
