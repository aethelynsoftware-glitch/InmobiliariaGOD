import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = { title: 'Tu inmobiliaria', description: 'Base de plataforma inmobiliaria.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body><a className="skip" href="#contenido">Saltar al contenido</a>{children}</body></html>;
}
