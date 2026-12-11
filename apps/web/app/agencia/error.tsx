'use client';

import { StatusMessage } from '@inmobiliaria/ui';
import Link from 'next/link';

export default function AgencyError() {
  return <>
    <p className="overline">Demostración pública de solo lectura</p>
    <h1>Vista de agencia</h1>
    <StatusMessage state="error" message="No se pudo mostrar el resumen del catálogo ficticio." />
    <Link href="/propiedades">Consultar el catálogo</Link>
  </>;
}
