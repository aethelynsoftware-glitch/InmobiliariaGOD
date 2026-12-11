import { StatusMessage } from '@inmobiliaria/ui';

export default function Loading() {
  return <StatusMessage state="loading" message="Cargando propiedades…" />;
}
