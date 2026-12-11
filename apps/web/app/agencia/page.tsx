import type { Metadata } from 'next';
import { catalog } from '../../lib/catalog';
import { CatalogSummary } from './CatalogSummary';

export const metadata: Metadata = {
  title: 'Agencia de demostración',
  description: 'Resumen público de solo lectura del catálogo ficticio de propiedades.',
  robots: { index: false, follow: false },
};

export default function AgencyPage() {
  return <>
    <p className="overline">Demostración pública de solo lectura</p>
    <h1>Vista de agencia</h1>
    <CatalogSummary listings={catalog} />
  </>;
}
