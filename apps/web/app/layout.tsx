import type { Metadata } from 'next';
import { brandConfig } from '@inmobiliaria/config';
import { BrandFrame } from '../components/BrandFrame';
import './styles.css';

export const metadata: Metadata = {
  title: { default: brandConfig.name, template: '%s · ' + brandConfig.name },
  description: 'Explora un catálogo ficticio de propiedades en venta, alquiler y anticrético.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <BrandFrame brand={brandConfig}>{children}</BrandFrame>;
}
