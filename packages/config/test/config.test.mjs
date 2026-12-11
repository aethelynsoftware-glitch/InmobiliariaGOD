import assert from 'node:assert/strict';
import test from 'node:test';
import { parseBrandConfig } from '../src/index.ts';

const neutral = {
  name: 'Tu inmobiliaria',
  colors: { background: '#f5f7fa', text: '#172338', accent: '#31577a' },
  typography: 'system-ui',
};

test('mantiene la identidad neutra y desactiva los módulos omitidos', () => {
  assert.deepEqual(parseBrandConfig(neutral), {
    ...neutral, features: { directory: false, leadCapture: false },
  });
});

test('aplica opciones locales a una segunda marca', () => {
  const config = parseBrandConfig({
    ...neutral, name: '  Agencia de ejemplo  ', typography: 'serif',
    colors: { background: '#ffffff', text: '#111111', accent: '#003355' },
    features: { directory: true },
  });
  assert.equal(config.name, 'Agencia de ejemplo');
  assert.equal(config.typography, 'serif');
  assert.equal(config.colors.accent, '#003355');
  assert.deepEqual(config.features, { directory: true, leadCapture: false });
});

test('rechaza tipos, campos y tokens ajenos al contrato público', () => {
  for (const input of [
    null, [], { ...neutral, name: '  ' }, { ...neutral, typography: 'url(...)' },
    { ...neutral, colors: { ...neutral.colors, text: '#123' } },
    { ...neutral, features: null }, { ...neutral, features: { directory: 'true' } },
    { ...neutral, features: { leadCapture: 1 } },
    { ...neutral, colors: { ...neutral.colors, link: '#111111' } },
    { ...neutral, features: { payments: true } }, { ...neutral, contact: {} },
  ]) {
    assert.throws(() => parseBrandConfig(input), TypeError);
  }
});

test('rechaza los campos de logotipo y contacto pendientes de diseño', () => {
  for (const field of ['logoUrl', 'contact']) {
    assert.throws(() => parseBrandConfig({ ...neutral, [field]: '/ejemplo' }), TypeError);
  }
});

test('valida la longitud después de recortar y rechaza controles internos', () => {
  const longestName = 'A'.repeat(100);
  assert.equal(parseBrandConfig({ ...neutral, name: ` ${longestName} ` }).name, longestName);
  for (const name of [longestName + 'A', 'Agencia\nEjemplo']) {
    assert.throws(() => parseBrandConfig({ ...neutral, name }), TypeError);
  }
});

test('comprueba texto y acento contra el fondo en ambos sentidos y sin redondear', () => {
  for (const field of ['text', 'accent']) {
    const colors = { background: '#ffffff', text: '#000000', accent: '#000000' };
    // Contra blanco, #767676 alcanza 4.54 y #777777 solo 4.48.
    assert.doesNotThrow(() => parseBrandConfig({ ...neutral, colors: { ...colors, [field]: '#767676' } }));
    assert.throws(() => parseBrandConfig({ ...neutral, colors: { ...colors, [field]: '#777777' } }), TypeError);
  }
  assert.throws(() => parseBrandConfig({ ...neutral,
    colors: { background: '#ffffff', text: '#ffffff', accent: '#ffffff' } }), TypeError);
  assert.doesNotThrow(() => parseBrandConfig({ ...neutral,
    colors: { background: '#000000', text: '#ffffff', accent: '#ffffff' } }));
});
