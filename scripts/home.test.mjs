import { test } from 'node:test';
import assert from 'node:assert/strict';
import { brandConfig } from '../packages/config/src/index.ts';

test('la marca inicial es neutra y tiene un nombre visible', () => {
  assert.equal(brandConfig.name, 'Tu inmobiliaria');
  assert.ok(brandConfig.name.trim().length > 0);
});
