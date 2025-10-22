import React, { useState } from 'react';
import { Select } from './ui/Select';
import { Button } from './ui/Button';
import { Spinner } from './ui/Spinner';
import { OPTIONS } from '../constants/Values';
import type { EvaluateRequest } from '../types';

type Props = {
  onSubmit: (payload: EvaluateRequest) => void;
  loading?: boolean;
};

type FieldKey = 'CIS' | 'PRP' | 'CCT' | 'SF' | 'SP';

export const FiltersForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [values, setValues] = useState<{ CIS: string; PRP: string; CCT: string; SF: string; SP: string }>(
    { CIS: '', PRP: '', CCT: '', SF: '', SP: '' }
  );
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<{ CIS: boolean; PRP: boolean; CCT: boolean; SF: boolean; SP: boolean }>(
    { CIS: false, PRP: false, CCT: false, SF: false, SP: false }
  );

  const handleChange = (key: FieldKey, code: string) => {
    setValues((v) => ({ ...v, [key]: code }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const isValid = values.CIS && values.PRP && values.CCT && values.SF && values.SP;
    if (!isValid) return; // No enviar si falta algún campo requerido
    const payload: EvaluateRequest = {
      CIS: values.CIS,
      PRP: values.PRP,
      CCT: values.CCT,
      SF: values.SF,
      SP: values.SP
    };
    onSubmit(payload);
  };

  const reset = () => {
    setValues({ CIS: '', PRP: '', CCT: '', SF: '', SP: '' });
    setSubmitted(false);
    setTouched({ CIS: false, PRP: false, CCT: false, SF: false, SP: false });
  };

  const isValid = values.CIS && values.PRP && values.CCT && values.SF && values.SP;

  return (
    <form onSubmit={submit} className="grid gap-6">
      <div className="group">
        <label className="block text-sm font-medium text-gray-300 transition-colors group-hover:text-white">Calidad de los insumos y suministros (CIS) <span className="text-red-400">*</span></label>
        <Select
          value={values.CIS}
          onChange={(e) => handleChange('CIS', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, CIS: true }))}
          aria-invalid={submitted && !values.CIS}
          className={`${submitted && !values.CIS ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="" disabled>Selecciona una opción</option>
          {OPTIONS.CIS.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label} ({o.code})
            </option>
          ))}
        </Select>
        {(submitted || touched.CIS) && !values.CIS && (
          <p className="mt-1 text-xs text-red-400">Este campo es obligatorio.</p>
        )}
      </div>

      <div className="group">
        <label className="block text-sm font-medium text-gray-300 transition-colors group-hover:text-white">Precios de los proveedores (PRP) <span className="text-red-400">*</span></label>
        <Select
          value={values.PRP}
          onChange={(e) => handleChange('PRP', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, PRP: true }))}
          aria-invalid={submitted && !values.PRP}
          className={`${submitted && !values.PRP ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="" disabled>Selecciona una opción</option>
          {OPTIONS.PRP.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label} ({o.code})
            </option>
          ))}
        </Select>
        {(submitted || touched.PRP) && !values.PRP && (
          <p className="mt-1 text-xs text-red-400">Este campo es obligatorio.</p>
        )}
      </div>

      <div className="group">
        <label className="block text-sm font-medium text-gray-300 transition-colors group-hover:text-white">Cumplimiento en cantidad y tiempos (CCT) <span className="text-red-400">*</span></label>
        <Select
          value={values.CCT}
          onChange={(e) => handleChange('CCT', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, CCT: true }))}
          aria-invalid={submitted && !values.CCT}
          className={`${submitted && !values.CCT ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="" disabled>Selecciona una opción</option>
          {OPTIONS.CCT.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label} ({o.code})
            </option>
          ))}
        </Select>
        {(submitted || touched.CCT) && !values.CCT && (
          <p className="mt-1 text-xs text-red-400">Este campo es obligatorio.</p>
        )}
      </div>

      <div className="group">
        <label className="block text-sm font-medium text-gray-300 transition-colors group-hover:text-white">Solidez financiera (SF) <span className="text-red-400">*</span></label>
        <Select
          value={values.SF}
          onChange={(e) => handleChange('SF', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, SF: true }))}
          aria-invalid={submitted && !values.SF}
          className={`${submitted && !values.SF ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="" disabled>Selecciona una opción</option>
          {OPTIONS.SF.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label} ({o.code})
            </option>
          ))}
        </Select>
        {(submitted || touched.SF) && !values.SF && (
          <p className="mt-1 text-xs text-red-400">Este campo es obligatorio.</p>
        )}
      </div>

      <div className="group">
        <label className="block text-sm font-medium text-gray-300 transition-colors group-hover:text-white">Servicio posventa (SP) <span className="text-red-400">*</span></label>
        <Select
          value={values.SP}
          onChange={(e) => handleChange('SP', e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, SP: true }))}
          aria-invalid={submitted && !values.SP}
          className={`${submitted && !values.SP ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="" disabled>Selecciona una opción</option>
          {OPTIONS.SP.map((o) => (
            <option key={o.code} value={o.code}>
              {o.label} ({o.code})
            </option>
          ))}
        </Select>
        {(submitted || touched.SP) && !values.SP && (
          <p className="mt-1 text-xs text-red-400">Este campo es obligatorio.</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={!!loading}>
          {loading ? (
            <span className="inline-flex items-center gap-2"><Spinner /> Evaluando…</span>
          ) : (
            'Evaluar proveedor'
          )}
        </Button>
        <button type="button" className="text-sm text-slate-400 hover:text-white" onClick={reset}>Limpiar</button>
      </div>
    </form>
  );
};

export default FiltersForm;
