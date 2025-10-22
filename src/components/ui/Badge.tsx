import React from 'react';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
  color?: 'cyan' | 'gray' | 'green' | 'amber' | 'red';
};

export const Badge: React.FC<Props> = ({ color = 'cyan', className = '', ...props }) => {
  const variants: Record<'cyan' | 'gray' | 'green' | 'amber' | 'red', string> = {
    cyan: 'bg-cyan-100 text-cyan-700',
    gray: 'bg-gray-100 text-gray-700',
    green: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-800',
    red: 'bg-red-100 text-red-700'
  };
  const key = (color ?? 'cyan') as 'cyan' | 'gray' | 'green' | 'amber' | 'red';
  const colorClasses = variants[key];
  return <span className={`text-xs rounded px-2 py-0.5 ${colorClasses} ${className}`} {...props} />;
};
