import Link from 'next/link';
import { Filters } from '../components/Filters';

export default function Home() {
  return <>
    <section className="hero"><div>
      <p className="overline">Catálogo inmobiliario</p>
      <h1>Encuentra tu próximo lugar.</h1>
      <p>Explora propiedades ficticias en venta, alquiler y anticrético.</p>
      <Link href="/propiedades">Ver todas las propiedades →</Link>
    </div><div className="architecture" aria-hidden="true"><i /><i /><i /></div></section>
    <section className="panel"><h2>Buscar por operación y ciudad</h2><Filters /></section>
  </>;
}
