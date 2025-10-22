import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
};

export const Button: React.FC<Props> = ({ variant = 'primary', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition transform focus:outline-none focus:ring-2 focus:ring-offset-2 hover:shadow-md active:opacity-90';
  const variants = {
    primary: 'bg-cyan-600 text-white hover:bg-cyan-700 focus:ring-cyan-500 hover:-translate-y-0.5',
    ghost: 'text-cyan-700 border border-cyan-200 hover:bg-cyan-50 focus:ring-cyan-500 hover:-translate-y-0.5'
  } as const;
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
};
