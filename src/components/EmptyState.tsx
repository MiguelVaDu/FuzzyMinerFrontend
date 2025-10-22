import React from 'react';
import { Card } from './ui/Card';

export const EmptyState: React.FC<{ title?: string; subtitle?: string }> = ({
  title = 'Sin resultados aún',
  subtitle = 'Completa el formulario y obtén la elegibilidad del proveedor.'
}) => (
  <Card className="text-center">
    <div className="text-gray-900 font-semibold">{title}</div>
    <div className="mt-1 text-sm text-gray-600">{subtitle}</div>
  </Card>
);
