import type { Listing } from '@inmobiliaria/domain';
import { StatusMessage } from '@inmobiliaria/ui';
import Link from 'next/link';

export function CatalogSummary({ listings }: { listings: readonly Listing[] }) {
  const available = listings.filter(listing => listing.status === 'available').length;
  return <section className="panel" aria-labelledby="resumen">
    <h2 id="resumen">Estado del catálogo ficticio</h2>
    {listings.length === 0
      ? <StatusMessage state="empty" message="El catálogo ficticio está vacío." />
      : <dl>
          <div><dt><Link href="/propiedades">Total de propiedades</Link></dt><dd>{listings.length}</dd></div>
          <div><dt><Link href="/propiedades?status=available">Disponibles</Link></dt><dd>{available}</dd></div>
          <div><dt><Link href="/propiedades?status=unavailable">No disponibles</Link></dt><dd>{listings.length - available}</dd></div>
        </dl>}
  </section>;
}
