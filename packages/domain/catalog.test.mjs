import assert from 'node:assert/strict';
import test from 'node:test';
import { parseCatalog, parseListing, parseMoney, parseSearchQuery, searchListings } from './src/index.ts';

function apartment(id, overrides = {}) {
  return { id, slug: id, title: 'Departamento de muestra', operation: 'sale',
    city: 'La Paz', propertyType: 'departamento', status: 'available',
    price: { amountMinor: 150, currency: 'BOB' }, ...overrides };
}

test('normalizes public fields, represents missing data and rejects ambiguous routes', () => {
  const data = apartment('uno', { city: ' La   Paz ', operation: ' ANTICRETICO ', price: null, contact: 'omit' });
  const listing = parseListing(data);
  assert.equal(listing.city, 'La Paz');
  assert.equal(listing.operation, 'anticretico');
  assert.equal(listing.price, null);
  assert.equal(listing.bedrooms, null);
  assert.deepEqual(listing.imageUrls, []);
  assert.ok(!Object.hasOwn(listing, 'contact'));
  for (const invalid of [{ status: 'typo' }, { slug: '../' }, { bathrooms: -1 },
    { areaM2: Infinity }, { imageUrls: ['//external.invalid/x.png'] }]) {
    assert.throws(() => parseListing({ ...data, ...invalid }), TypeError);
  }
  for (const changed of [{ slug: 'dos' }, { id: 'dos' }]) {
    assert.throws(() => parseCatalog([data, { ...data, ...changed }]), /Duplicate/);
  }
});

test('money requires safe nonnegative integer minor units in a supported currency', () => {
  for (const amountMinor of [NaN, Infinity, '12', -1, 1.2, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => parseMoney({ amountMinor, currency: 'USD' }), TypeError);
  }
  assert.deepEqual(parseMoney({ amountMinor: 0, currency: ' usd ' }), { amountMinor: 0, currency: 'USD' });
  assert.throws(() => parseMoney({ amountMinor: 10, currency: 'EUR' }), TypeError);
});

test('query rejects invalid bounds, ambiguous prices and repeated parameters', () => {
  for (const query of ['currency=USD&minPriceMinor=5&maxPriceMinor=4', 'page=1.5',
    'page=0', 'pageSize=101', 'page=1&page=2', 'maxPriceMinor=0', 'sort=price-asc',
    'page=9007199254740992', 'city=x&operation=typo']) {
    assert.throws(() => parseSearchQuery(new URLSearchParams(query)));
  }
  assert.deepEqual(parseSearchQuery(new URLSearchParams('city=+&page=01')), parseSearchQuery());
});

test('rejects unknown keys before an invalid filter can broaden a search', () => {
  const catalog = parseCatalog([apartment('uno')]);
  for (const input of [
    new URLSearchParams('city=La+Paz&operaton=rent'),
    new URLSearchParams('maxPriceminor='),
    new URLSearchParams('constructor=x'),
    { city: 'La Paz', operaton: null },
    { city: 'La Paz', [Symbol('filter')]: true },
  ]) {
    assert.throws(() => searchListings(catalog, input), /Unknown search parameter/);
  }
});

test('rejects repeated filters even with identical or blank values', () => {
  for (const query of ['city=Sucre&city=La+Paz', 'city=Sucre&city=Sucre', 'city=&city=Sucre']) {
    assert.throws(() => parseSearchQuery(new URLSearchParams(query)), /Repeated parameter/);
  }
  assert.throws(() => parseSearchQuery({ city: ['Sucre', 'La Paz'] }), TypeError);
});

test('combines all filters with inclusive currency-specific price bounds', () => {
  const excluded = [{ operation: 'rent' }, { city: 'Sucre' }, { propertyType: 'casa' },
    { status: 'unavailable' }, { price: { amountMinor: 150, currency: 'USD' } },
    { price: null }, { price: { amountMinor: 149, currency: 'BOB' } },
    { price: { amountMinor: 151, currency: 'BOB' } }];
  const catalog = parseCatalog([apartment('ok'), ...excluded.map((other, i) => apartment('x' + i, other))]);
  const filters = new URLSearchParams('operation=SALE&city=la+paz&propertyType=departamento&status=available&currency=bob&minPriceMinor=150&maxPriceMinor=150');
  assert.deepEqual(searchListings(catalog, filters).items.map(item => item.id), ['ok']);
  assert.equal(searchListings(catalog, { operation: 'anticretico' }).total, 0);
});

test('price order and tied pages are stable across permutations without mutating the catalog', () => {
  const catalog = Object.freeze(parseCatalog([apartment('b'), apartment('c', {
    price: { amountMinor: 0, currency: 'BOB' },
  }), apartment('a')]));
  for (const input of [catalog, catalog.toReversed()]) {
    for (const [sort, expected] of [['price-asc', ['c', 'a', 'b']], ['price-desc', ['a', 'b', 'c']]]) {
      const query = { currency: 'BOB', sort, pageSize: 1 };
      for (const [index, id] of expected.entries()) {
        const page = searchListings(input, { ...query, page: index + 1 });
        assert.equal(page.total, 3);
        assert.deepEqual(page.items.map(item => item.id), [id]);
      }
      assert.deepEqual(searchListings(input, { ...query, page: 4 }).items, []);
    }
  }
  assert.deepEqual(catalog.map(item => item.id), ['b', 'c', 'a']);
});
