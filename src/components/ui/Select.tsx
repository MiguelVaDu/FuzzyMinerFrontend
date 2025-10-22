import React from 'react';

type Props = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select: React.FC<Props> = ({ className = '', children, value, ...props }) => {
  const isPlaceholder = value === '' || value === undefined || (Array.isArray(value) && value.length === 0);
  return (
    <select
      value={value as any}
      className={`mt-2 w-full rounded-md border-gray-300 shadow-sm cursor-pointer transition hover:border-cyan-500 focus:border-cyan-500 focus:ring-cyan-500 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 ${className} ${isPlaceholder ? 'text-slate-500 dark:text-slate-400' : ''}`}
      {...props}
    >
      {children}
    </select>
  );
};
