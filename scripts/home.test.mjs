import { test } from 'node:test';
import assert from 'node:assert/strict';
import deployment from '../packages/config/brand.json' with { type: 'json' };
import { brandConfig, parseBrandConfig } from '../packages/config/src/index.ts';

test('la aplicación carga la identidad del despliegue y conserva un nombre visible', () => {
  assert.deepEqual(brandConfig, parseBrandConfig(deployment));
  assert.ok(brandConfig.name.trim().length > 0);
});
