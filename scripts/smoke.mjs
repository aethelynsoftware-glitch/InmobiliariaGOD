import { brandConfig } from '@inmobiliaria/config';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { startServer, requestOwnedServer } from './server-control.mjs';

function title(text) {
  return renderToStaticMarkup(createElement('title', null, text));
}

const server = await startServer(fileURLToPath(new URL('./smoke-server.mjs', import.meta.url)));
async function page(path, status = 200) {
  const response = await requestOwnedServer(server, path);
  assert.equal(response.status, status, path);
  for (const [, destination] of response.body.matchAll(/\s(?:href|src|action)="([^"]*)"/g)) {
    assert.match(destination, /^(?:\/(?!\/)|#)/, destination);
  }
  // Inspect rendered elements without matching serialized React payloads.
  const html = response.body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  assert.match(html, /<html lang="es"/);
  assert.match(html, /href="#contenido"/);
  assert.match(html, /<main id="contenido" tabindex="-1">/);
  assert.match(html, /<nav aria-label="Principal">/);
  assert.match(html, /no se envían solicitudes/);
  assert.equal(html.includes('Directorio de agentes y oficinas no disponible.'), brandConfig.features.directory);
  assert.equal(html.includes('Canal de contacto no configurado.'), brandConfig.features.leadCapture);
  assert.doesNotMatch(html, /href="[^"]*(?:contacto|directorio|agentes|oficinas|login|reserva|pago)/i);
  for (const [form] of html.matchAll(/<form\b[^>]*>/g)) {
    assert.match(form, /method="get"/);
    assert.match(form, /action="\/propiedades"/);
    assert.match(form, /role="search"/);
  }
  assert.doesNotMatch(html, /name="(?:q|email|phone|telefono|nombre)"/i);
  return html;
}

try {
  const home = await page('/');
  assert.ok(home.includes(title(brandConfig.name)));
  assert.match(home, /<h1>Encuentra tu próximo lugar\.<\/h1>/);
  assert.match(home, /<label>Operación<select name="operation"/);
  assert.match(home, /<label>Ciudad<input [^>]*name="city"/);
  assert.match(home, /<button type="submit">Buscar propiedades/);
  for (const [key, value] of Object.entries({ ...brandConfig.colors, font: brandConfig.typography })) {
    assert.ok(home.includes('--' + key + ':' + value));
  }
  for (const route of ['/directorio', '/agentes', '/agentes/ejemplo', '/oficinas', '/oficinas/ejemplo', '/contacto']) {
    assert.match(await page(route, 404), /<h1>Página no encontrada<\/h1>/);
  }

  const catalog = await page('/propiedades');
  assert.ok(catalog.includes(title('Propiedades · ' + brandConfig.name)));
  assert.match(catalog, /<h2 id="resultados">Resultados \(4\)/);
  assert.equal((catalog.match(/<article>/g) ?? []).length, 4);

  const agency = await page('/agencia');
  assert.ok(agency.includes(title('Agencia de demostración · ' + brandConfig.name)));
  assert.match(agency, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(agency, /Demostración pública de solo lectura/);
  assert.match(agency, /Estado del catálogo ficticio/);
  assert.doesNotMatch(agency, /<(?:form|button|input|textarea|select)\b|role="button"|mailto:|tel:|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i);
  const counts = [
    ['/propiedades', 'Total de propiedades', 4],
    ['/propiedades?status=available', 'Disponibles', 3],
    ['/propiedades?status=unavailable', 'No disponibles', 1],
  ];
  const agencyLinks = new Set(['#contenido', '/', ...counts.map(([href]) => href)]);
  for (const [, href] of agency.matchAll(/<a\b[^>]* href="([^"]+)"/g)) {
    assert.ok(agencyLinks.has(href), href);
  }
  for (const [href, label, count] of counts) {
    assert.ok(agency.includes(`<dt><a href="${href}">${label}</a></dt><dd>${count}</dd>`), label);
    const listings = href === '/propiedades' ? catalog : await page(href);
    assert.equal((listings.match(/<article>/g) ?? []).length, count, label);
  }

  const filters = new URLSearchParams({
    city: 'loma de tiza', operation: 'sale', propertyType: 'casa', status: 'available', currency: 'USD',
    minPriceMinor: '7500000', maxPriceMinor: '8400000', sort: 'price-desc', pageSize: '1',
  });
  const first = await page('/propiedades?' + filters);
  assert.match(first, /Resultados \(2\)/);
  assert.match(first, /<h3><a href="\/propiedades\/casa-del-arco">/);
  assert.doesNotMatch(first, /href="\/propiedades\/casa-del-patio"/);
  const next = first.match(/<a href="([^"]+)">Siguiente<\/a>/)?.[1]?.replaceAll('&amp;', '&');
  assert.ok(next);
  const expected = new URLSearchParams(filters);
  expected.set('page', '2');
  assert.deepEqual(Object.fromEntries(new URLSearchParams(next.split('?')[1])), Object.fromEntries(expected));
  const second = await page(next);
  assert.match(second, /<h3><a href="\/propiedades\/casa-del-patio">/);
  assert.match(second, />Anterior<\/a>/);
  assert.doesNotMatch(second, />Siguiente<\/a>/);

  // Invalid GETs render an error page with HTTP 200 and zero listing cards.
  for (const query of ['q=abc', 'city=a&city=b', 'page=1&page=1', 'operation=none', 'minPriceMinor=0',
    'sort=price-desc', 'currency=USD&minPriceMinor=2&maxPriceMinor=1', 'pageSize=0']) {
    const invalid = await page('/propiedades?' + query);
    assert.match(invalid, /<p role="alert">La consulta contiene filtros inválidos/, query);
    assert.doesNotMatch(invalid, /<article>|id="resultados"/);
  }
  for (const query of ['city=sin-coincidencias', 'currency=BOB&minPriceMinor=7500000']) {
    assert.match(await page('/propiedades?' + query), /<p role="status">Ninguna propiedad coincide/);
  }
  assert.match(await page('/propiedades?page=999'), /Esta página está fuera del rango/);

  const detail = await page('/propiedades/estudio-lucerna');
  assert.match(detail, /<h1>Estudio Lucerna<\/h1>/);
  assert.ok(detail.includes(title('Estudio Lucerna · ' + brandConfig.name)));
  assert.match(detail, /<meta name="description" content="Ficha ficticia de Estudio Lucerna en Valle de Papel\."/);
  assert.match(detail, /<dt>Dormitorios<\/dt><dd>0<\/dd>/);
  assert.match(detail, /<dt>Precio<\/dt><dd>[^<]*BOB/);
  const missing = await page('/propiedades/loft-del-pliegue');
  for (const field of ['Precio', 'Superficie', 'Dormitorios', 'Baños']) {
    assert.ok(missing.includes('<dt>' + field + '</dt><dd>Sin informar</dd>'), field);
  }
  assert.match(missing, /Sin fotografías disponibles/);
  const unknown = await page('/propiedades/ficha-inexistente', 404);
  assert.match(unknown, /<h1>Página no encontrada<\/h1>/);
  console.log('Portal ficticio verificado por HTTP en loopback.');
} finally {
  await server.stop();
}
