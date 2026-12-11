const operations = ['sale', 'rent', 'anticretico'] as const;
const currencies = ['BOB', 'USD'] as const;
const statuses = ['available', 'unavailable'] as const;
const sorts = ['id', 'price-asc', 'price-desc'] as const;

export type Operation = typeof operations[number];
export type Currency = typeof currencies[number];
export type ListingStatus = typeof statuses[number];

export interface Money {
  amountMinor: number;
  currency: Currency;
}

/** Unknown price and attributes are null. Images are local catalog asset paths. */
export interface Listing {
  id: string;
  slug: string;
  title: string;
  operation: Operation;
  propertyType: string;
  status: ListingStatus;
  city: string;
  price: Money | null;
  areaM2: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  imageUrls: readonly string[];
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    throw new TypeError('Expected a record');
  }
  return Object.assign(Object.create(null), value);
}

function label(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(field);
  return value.normalize('NFC').trim().replace(/\s+/gu, ' ');
}

function choice<T extends string>(value: unknown, options: readonly T[], field: string): T {
  const normalized = label(value, field).toLowerCase();
  const match = options.find(option => option.toLowerCase() === normalized);
  if (!match) throw new TypeError(field);
  return match;
}

function integer(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new TypeError(field);
  }
  return value;
}

export function parseMoney(value: unknown): Money {
  const data = record(value);
  return {
    amountMinor: integer(data.amountMinor, 'amountMinor'),
    currency: choice(data.currency, currencies, 'currency'),
  };
}

export function parseListing(value: unknown): Listing {
  const data = record(value);
  const slug = label(data.slug, 'slug');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new TypeError('slug');
  const area = data.areaM2;
  if (area != null && (typeof area !== 'number' || !Number.isFinite(area) || area <= 0)) {
    throw new TypeError('areaM2');
  }
  const images = data.imageUrls ?? [];
  if (!Array.isArray(images)) throw new TypeError('imageUrls');
  return {
    id: label(data.id, 'id'),
    slug,
    title: label(data.title, 'title'),
    operation: choice(data.operation, operations, 'operation'),
    propertyType: label(data.propertyType, 'propertyType').toLowerCase(),
    status: choice(data.status, statuses, 'status'),
    city: label(data.city, 'city'),
    price: data.price == null ? null : parseMoney(data.price),
    areaM2: area ?? null,
    bedrooms: data.bedrooms == null ? null : integer(data.bedrooms, 'bedrooms'),
    bathrooms: data.bathrooms == null ? null : integer(data.bathrooms, 'bathrooms'),
    imageUrls: Array.from(images, path => {
      if (typeof path !== 'string' || !/^\/(?:[\w-]+\/)*[\w-]+\.[\w-]+$/.test(path)) {
        throw new TypeError('imageUrls');
      }
      return path;
    }),
  };
}

/** IDs identify search results and slugs identify detail routes. Both must be unique. */
export function parseCatalog(value: unknown): Listing[] {
  if (!Array.isArray(value)) throw new TypeError('catalog');
  const listings = Array.from(value, parseListing);
  for (const field of ['id', 'slug'] as const) {
    if (new Set(listings.map(listing => listing[field])).size !== listings.length) {
      throw new TypeError('Duplicate ' + field);
    }
  }
  return listings;
}

export interface SearchQuery {
  operation?: Operation;
  city?: string;
  propertyType?: string;
  status?: ListingStatus;
  currency?: Currency;
  minPriceMinor?: number;
  maxPriceMinor?: number;
  sort: typeof sorts[number];
  page: number;
  pageSize: number;
}

function queryInteger(value: unknown, field: string) {
  return integer(typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value, field);
}

const searchFields = {
  operation: true, city: true, propertyType: true, status: true, currency: true,
  minPriceMinor: true, maxPriceMinor: true, sort: true, page: true, pageSize: true,
} satisfies Record<keyof SearchQuery, true>;

/** Each SearchQuery field may occur once. Unknown keys throw, even with blank values.
 * Blank values on recognized fields use the same defaults as omitted fields.
 */
export function parseSearchQuery(value: unknown = {}): SearchQuery {
  let data: Record<string, unknown>;
  if (value instanceof URLSearchParams) {
    data = Object.create(null);
    for (const [key, entry] of value) {
      if (Object.hasOwn(data, key)) throw new TypeError('Repeated parameter');
      data[key] = entry;
    }
  } else {
    data = record(value);
  }
  const query: SearchQuery = { sort: 'id', page: 1, pageSize: 20 };
  for (const key of Reflect.ownKeys(data)) {
    if (typeof key !== 'string' || !Object.hasOwn(searchFields, key)) {
      throw new TypeError('Unknown search parameter');
    }
    const raw = data[key];
    const entry = typeof raw === 'string' ? raw.trim() : raw;
    if (entry == null || entry === '') continue;
    switch (key) {
      case 'city':
      case 'propertyType': query[key] = label(entry, key).toLowerCase(); break;
      case 'currency': query.currency = choice(entry, currencies, key); break;
      case 'operation': query.operation = choice(entry, operations, key); break;
      case 'status': query.status = choice(entry, statuses, key); break;
      case 'sort': query.sort = choice(entry, sorts, key); break;
      case 'minPriceMinor':
      case 'maxPriceMinor':
      case 'page':
      case 'pageSize': query[key] = queryInteger(entry, key); break;
    }
  }
  if (!query.page || !query.pageSize || query.pageSize > 100) throw new RangeError('Pagination');
  const { minPriceMinor, maxPriceMinor } = query;
  if ((minPriceMinor !== undefined || maxPriceMinor !== undefined || query.sort !== 'id') &&
      !query.currency) throw new TypeError('Price requires currency');
  if (minPriceMinor !== undefined && maxPriceMinor !== undefined && minPriceMinor > maxPriceMinor) {
    throw new RangeError('Price range');
  }
  return query;
}

/** Search a validated catalog. Pages beyond the last page return an empty list. */
export function searchListings(catalog: readonly Listing[], input: unknown = {}) {
  const q = parseSearchQuery(input);
  const matches = catalog.filter(listing => {
    const price = listing.price;
    return (!q.operation || listing.operation === q.operation) &&
      (!q.city || listing.city.toLowerCase() === q.city) &&
      (!q.propertyType || listing.propertyType === q.propertyType) &&
      (!q.status || listing.status === q.status) &&
      (!q.currency || price?.currency === q.currency) &&
      (q.minPriceMinor === undefined || (price !== null && price.amountMinor >= q.minPriceMinor)) &&
      (q.maxPriceMinor === undefined || (price !== null && price.amountMinor <= q.maxPriceMinor));
  });
  matches.sort((a, b) => {
    if (q.sort !== 'id' && a.price && b.price) {
      const difference = a.price.amountMinor - b.price.amountMinor;
      if (difference) return q.sort === 'price-asc' ? difference : -difference;
    }
    return a.id < b.id ? -1 : Number(a.id > b.id);
  });
  const start = (q.page - 1) * q.pageSize;
  return { items: matches.slice(start, start + q.pageSize), total: matches.length,
    page: q.page, pageSize: q.pageSize };
}
