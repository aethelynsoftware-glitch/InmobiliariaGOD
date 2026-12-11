import type { BrandConfig } from '@inmobiliaria/config';
import { Navigation, PageShell } from '@inmobiliaria/ui';
import type { CSSProperties, ReactNode } from 'react';

export function BrandFrame({ brand, children }: { brand: BrandConfig; children: ReactNode }) {
  const theme = {
    '--background': brand.colors.background, '--text': brand.colors.text,
    '--accent': brand.colors.accent, '--font': brand.typography,
  } as CSSProperties;
  return <html lang="es" style={theme}><body>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header><strong>{brand.name}</strong>
      <Navigation label="Principal" links={[{ href: '/', label: 'Inicio' }, { href: '/propiedades', label: 'Propiedades' }]} />
    </header>
    <PageShell>{children}</PageShell>
    <footer>
      <p>Catálogo ficticio de demostración.</p>
      {brand.features.directory && <p>Directorio de agentes y oficinas no disponible.</p>}
      <p>{brand.features.leadCapture
        ? 'Canal de contacto no configurado. No se recogen datos y no se envían solicitudes.'
        : 'El contacto está deshabilitado y no se envían solicitudes.'}</p>
    </footer>
  </body></html>;
}
