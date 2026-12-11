import { parseSearchQuery, searchListings, type SearchQuery } from '@inmobiliaria/domain';
import { PropertyCard, StatusMessage } from '@inmobiliaria/ui';
import Link from 'next/link';
import { Filters } from '../../../components/Filters';
import { catalog, listingDetails } from '../../../lib/catalog';

export const metadata = { title: 'Propiedades', description: 'Filtra el catálogo ficticio por ubicación, operación, estado y precio.' };

function pageHref(query: SearchQuery, page: number) {
  const params = new URLSearchParams();
  for (const [field, value] of Object.entries({ ...query, page })) params.set(field, String(value));
  return '/propiedades?' + params;
}

type Params = Record<string, string | string[] | undefined>;

export default async function Properties({ searchParams }: { searchParams: Promise<Params> }) {
  const raw = await searchParams;
  let query: SearchQuery;
  try {
    query = parseSearchQuery(raw);
  } catch (error) {
    if (!(error instanceof TypeError || error instanceof RangeError)) throw error;
    return <><h1>Revisa los filtros</h1>
      <StatusMessage state="error" message="La consulta contiene filtros inválidos. Usa cada filtro una sola vez y selecciona una moneda para el precio." />
      <Link href="/propiedades">Limpiar filtros</Link></>;
  }
  const { total, items, page, pageSize } = searchListings(catalog, query);
  const pages = Math.ceil(total / pageSize);
  return <><h1>Propiedades</h1><section className="panel"><h2>Filtrar catálogo</h2><Filters query={query} full /></section>
    <section aria-labelledby="resultados"><h2 id="resultados">Resultados ({total})</h2>
      {items.length ? <div className="cards">{items.map(listing =>
        <PropertyCard key={listing.id} heading="h3" title={listing.title} href={'/propiedades/' + listing.slug} details={listingDetails(listing).slice(0, 3)} />
      )}</div> : <><StatusMessage state="empty" message={total ? 'Esta página está fuera del rango de resultados.' : 'Ninguna propiedad coincide con los filtros.'} />
        <Link href={total ? pageHref(query, 1) : '/propiedades'}>{total ? 'Volver a la primera página' : 'Limpiar filtros'}</Link></>}
    </section>
    {pages > 1 && page <= pages && <nav className="pagination" aria-label="Páginas de resultados">
      {page > 1 && <Link href={pageHref(query, page - 1)}>Anterior</Link>}
      <span aria-current="page">Página {page} de {pages}</span>
      {page < pages && <Link href={pageHref(query, page + 1)}>Siguiente</Link>}
    </nav>}
  </>;
}
