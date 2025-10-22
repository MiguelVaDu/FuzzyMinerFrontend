import React from 'react';

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div
    className={
      `group rounded-xl border border-gray-200 bg-white p-5 shadow-sm 
       transition transform hover:shadow-md hover:-translate-y-0.5 
       focus-within:ring-1 focus-within:ring-cyan-500/40 
       hover:border-cyan-200 
       dark:bg-slate-900 dark:border-slate-800 dark:hover:border-cyan-700/40 ${className}`
    }
    {...props}
  />
);
