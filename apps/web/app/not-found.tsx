import Link from 'next/link';

export const metadata = { title: 'Página no encontrada' };

export default function NotFound() {
  return <><h1>Página no encontrada</h1><p>La dirección solicitada no corresponde a una página del catálogo.</p>
    <Link href="/propiedades">Volver al catálogo</Link></>;
}
