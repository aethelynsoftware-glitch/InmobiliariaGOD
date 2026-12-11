'use client';

import { StatusMessage } from '@inmobiliaria/ui';
import Link from 'next/link';

export default function ErrorPage() {
  return <><h1>No se pudo cargar la página</h1><StatusMessage state="error" message="Intenta consultar el catálogo de nuevo." />
    <Link href="/propiedades">Volver al catálogo</Link></>;
}
