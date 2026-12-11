import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalog, listingDetails } from '../../../lib/catalog';

export const dynamicParams = false;
export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
async function getListing({ params }: Props) {
  const { slug } = await params;
  return catalog.find(listing => listing.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const listing = await getListing(props);
  return { title: listing.title, description: 'Ficha ficticia de ' + listing.title + ' en ' + listing.city + '.' };
}

export default async function Property(props: Props) {
  const listing = await getListing(props);
  return <><Link href="/propiedades">← Volver al catálogo</Link><p className="overline">Ficha de propiedad</p>
    <h1>{listing.title}</h1>
    <section className="panel"><h2>Características</h2>
      <dl>{listingDetails(listing).map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <p>Sin fotografías disponibles.</p>
    </section></>;
}
