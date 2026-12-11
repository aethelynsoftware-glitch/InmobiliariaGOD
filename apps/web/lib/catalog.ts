import { parseCatalog, type Listing } from '@inmobiliaria/domain';

export const catalog = parseCatalog([
  { id: '01', slug: 'casa-del-patio', title: 'Casa del Patio', city: 'Loma de Tiza', propertyType: 'casa',
    operation: 'sale', status: 'available', price: { amountMinor: 7500000, currency: 'USD' }, areaM2: 96, bedrooms: 3, bathrooms: 2 },
  { id: '02', slug: 'casa-del-arco', title: 'Casa del Arco', city: 'Loma de Tiza', propertyType: 'casa',
    operation: 'sale', status: 'available', price: { amountMinor: 8400000, currency: 'USD' }, areaM2: 108, bedrooms: 3, bathrooms: 2 },
  { id: '03', slug: 'estudio-lucerna', title: 'Estudio Lucerna', city: 'Valle de Papel', propertyType: 'estudio',
    operation: 'rent', status: 'available', price: { amountMinor: 230000, currency: 'BOB' }, areaM2: 42, bedrooms: 0, bathrooms: 1 },
  { id: '04', slug: 'loft-del-pliegue', title: 'Loft del Pliegue', city: 'Valle de Papel', propertyType: 'loft',
    operation: 'anticretico', status: 'unavailable' },
]);

export const operations = { sale: 'Venta', rent: 'Alquiler', anticretico: 'Anticrético' };
export const statuses = { available: 'Disponible', unavailable: 'No disponible' };

export function listingDetails(listing: Listing) {
  const price = listing.price;
  // Intl accepts exact decimal strings. Both catalog currencies have two minor digits.
  const formatted = price && new Intl.NumberFormat('es-BO', {
    style: 'currency', currency: price.currency, currencyDisplay: 'code',
  }).format(`${price.amountMinor}e-2` as Intl.StringNumericLiteral);
  return [
    { label: 'Ciudad', value: listing.city },
    { label: 'Operación', value: operations[listing.operation] },
    { label: 'Precio', value: formatted ?? 'Sin informar' },
    { label: 'Tipo', value: listing.propertyType },
    { label: 'Estado', value: statuses[listing.status] },
    { label: 'Superficie', value: listing.areaM2 == null ? 'Sin informar' : listing.areaM2 + ' m²' },
    { label: 'Dormitorios', value: listing.bedrooms?.toString() ?? 'Sin informar' },
    { label: 'Baños', value: listing.bathrooms?.toString() ?? 'Sin informar' },
  ];
}
