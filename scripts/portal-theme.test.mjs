import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';
import { brandConfig, parseBrandConfig } from '@inmobiliaria/config';

const frame = new URL('../apps/web/components/BrandFrame.tsx', import.meta.url).href;
const loading = new URL('../apps/web/app/propiedades/(listado)/loading.tsx', import.meta.url).href;
const summary = new URL('../apps/web/app/agencia/CatalogSummary.tsx', import.meta.url).href;
const agencyError = new URL('../apps/web/app/agencia/error.tsx', import.meta.url).href;
const entries = new Set([frame, loading, summary, agencyError, import.meta.resolve('@inmobiliaria/ui')]);
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(specifier === 'next/link' ? 'next/link.js' : specifier, context);
  },
  load(url, context, nextLoad) {
    if (!entries.has(url)) return nextLoad(url, context);
    const source = readFileSync(new URL(url), 'utf8');
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext },
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});
const { BrandFrame } = await import(frame);
const { default: Loading } = await import(loading);
const { CatalogSummary } = await import(summary);
const { default: AgencyError } = await import(agencyError);
hooks.deregister();

test('la agencia comunica un catálogo vacío sin ofrecer acciones', () => {
  const html = renderToStaticMarkup(createElement(CatalogSummary, { listings: [] }));
  assert.match(html, /<p role="status">El catálogo ficticio está vacío\.<\/p>/);
  assert.doesNotMatch(html, /<(?:dl|form|button|a)\b/);
});

test('el error de agencia conserva el contexto y permite volver al catálogo', () => {
  const html = renderToStaticMarkup(createElement(AgencyError));
  assert.match(html, /Demostración pública de solo lectura/);
  assert.match(html, /role="alert">No se pudo mostrar el resumen del catálogo ficticio\./);
  assert.match(html, /href="\/propiedades">Consultar el catálogo/);
});

test('el marco refleja dos configuraciones sin habilitar servicios inexistentes', () => {
  const alternate = parseBrandConfig({ name: 'Umbral de Papel', colors: {
    background: '#fffaf2', text: '#201a13', accent: '#713b18',
  }, typography: 'serif', features: { directory: true, leadCapture: true } });
  for (const brand of [brandConfig, alternate]) {
    const html = renderToStaticMarkup(createElement(BrandFrame, { brand }, 'Contenido'));
    assert.ok(html.includes(renderToStaticMarkup(createElement('strong', null, brand.name))));
    for (const [name, value] of Object.entries({ ...brand.colors, font: brand.typography })) {
      assert.ok(html.includes('--' + name + ':' + value));
    }
    assert.doesNotMatch(html, /<form|href="[^"]*(?:contacto|directorio)/);
  }
});

test('la carga tiene un mensaje de estado accesible en SSR', () => {
  assert.match(renderToStaticMarkup(createElement(Loading)), /<p role="status">Cargando propiedades…<\/p>/);
});

test('las cuatro combinaciones comunican solo los módulos solicitados sin destinos ni envíos', () => {
  for (const directory of [false, true]) {
    for (const leadCapture of [false, true]) {
      const brand = parseBrandConfig({ ...brandConfig, features: { directory, leadCapture } });
      const html = renderToStaticMarkup(createElement(BrandFrame, { brand }, 'Contenido'));
      assert.equal(html.includes('Directorio de agentes y oficinas no disponible.'), directory);
      assert.equal(html.includes('Canal de contacto no configurado.'), leadCapture);
      assert.equal(html.includes('El contacto está deshabilitado'), !leadCapture);
      assert.deepEqual([...html.matchAll(/ href="([^"]+)"/g)].map(match => match[1]),
        ['#contenido', '/', '/propiedades']);
      assert.doesNotMatch(html, /<(?:form|input|textarea|select|button)\b|mailto:|tel:/i);
    }
  }
});
