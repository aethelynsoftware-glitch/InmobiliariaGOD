import { brandConfig } from '@inmobiliaria/config';
import { PageShell } from '@inmobiliaria/ui';

export default function Home() {
  return <PageShell><div className="content"><p className="eyebrow">Plataforma inmobiliaria</p><h1>{brandConfig.name}</h1><p>Un espacio para encontrar tu próximo lugar.</p><p>Estamos preparando nuestra oferta de propiedades.</p></div></PageShell>;
}
