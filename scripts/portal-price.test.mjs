import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseMoney } from '@inmobiliaria/domain';
import { catalog, listingDetails } from '../apps/web/lib/catalog.ts';

for (const currency of ['BOB', 'USD']) {
  test(`el precio en ${currency} conserva los centavos del catálogo`, () => {
    for (const [amountMinor, expected] of [
      [0, '0,00'],
      [1, '0,01'],
      [123456, '1.234,56'],
      [Number.MAX_SAFE_INTEGER, '90.071.992.547.409,91'],
    ]) {
      const price = parseMoney({ amountMinor, currency });
      const details = listingDetails({ ...catalog[0], price });
      assert.equal(details.find(field => field.label === 'Precio')?.value, currency + '\u00a0' + expected);
    }
  });
}
