import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

// Node reads TypeScript natively but needs JSX compiled for this package entry.
const entry = import.meta.resolve('@inmobiliaria/ui');
const hooks = registerHooks({
  load(url, context, nextLoad) {
    if (url !== entry) return nextLoad(url, context);
    const source = readFileSync(new URL(url), 'utf8');
    const { outputText } = ts.transpileModule(source, {
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext },
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  },
});
const { Navigation, PageShell, PropertyCard, SearchForm, StatusMessage } = await import('@inmobiliaria/ui');
hooks.deregister();

function render(component, props) {
  return renderToStaticMarkup(createElement(component, props));
}

test('PageShell conserva el destino del enlace de salto', () => {
  assert.equal(render(PageShell, { children: 'Contenido' }), '<main id="contenido" tabindex="-1">Contenido</main>');
});

test('la navegación identifica el destino actual', () => {
  const html = render(Navigation, {
    label: 'Principal',
    links: [{ href: '/', label: 'Inicio' }, { href: '/lista', label: 'Lista' }],
    currentHref: '/lista',
  });
  assert.match(html, /<nav aria-label="Principal"><ul>/);
  assert.match(html, /<a href="\/">Inicio<\/a>/);
  assert.match(html, /<a href="\/lista" aria-current="page">Lista<\/a>/);
});

test('la búsqueda envía el campo etiquetado con el nombre y destino indicados', () => {
  const html = render(SearchForm, {
    action: '/lista', name: 'zona', label: 'Zona', submitLabel: 'Buscar', defaultQuery: 'Centro',
  });
  assert.match(html, /<form [^>]*role="search"[^>]*>/);
  assert.match(html, /method="get"/);
  assert.match(html, /action="\/lista"/);
  assert.match(html, /<label>Zona<input [^>]*type="search"[^>]*name="zona"[^>]*value="Centro"[^>]*><\/label>/);
  assert.match(html, /<button type="submit">Buscar<\/button>/);
});

test('la tarjeta solo muestra el enlace y los detalles si fueron facilitados', () => {
  assert.equal(render(PropertyCard, { title: 'Casa', details: [] }), '<article><h2>Casa</h2></article>');
  const html = render(PropertyCard, {
    title: 'Casa', heading: 'h3', href: '/casa', details: [{ label: 'Zona', value: 'Centro' }],
  });
  assert.match(html, /<h3><a href="\/casa">Casa<\/a><\/h3>/);
  assert.match(html, /<dl><div><dt>Zona<\/dt><dd>Centro<\/dd><\/div><\/dl>/);
});

test('los mensajes de carga y vacío usan status y los errores usan alert', () => {
  for (const [state, role] of [['loading', 'status'], ['empty', 'status'], ['error', 'alert']]) {
    assert.equal(render(StatusMessage, { state, message: 'Mensaje' }), `<p role="${role}">Mensaje</p>`);
  }
});

function renderDestinations(destination) {
  return {
    nav: render(Navigation, { label: 'Principal', links: [{ href: destination, label: 'Lista' }] }),
    card: render(PropertyCard, { title: 'Casa', href: destination }),
    form: render(SearchForm, { action: destination, name: 'q', label: 'Zona', submitLabel: 'Buscar' }),
  };
}

test('acepta rutas locales, consultas y fragmentos', () => {
  for (const path of ['/', '/lista/zona?orden=precio#ficha', './lista', '../lista', 'lista', '?q=La%20Paz', '#contenido']) {
    const { nav, card, form } = renderDestinations(path);
    assert.ok(nav.includes('href="' + path + '"'), path);
    assert.ok(card.includes('href="' + path + '"'), path);
    assert.ok(form.includes('action="' + path + '"'), path);
  }
});

test('los destinos inválidos dejan texto sin enlaces ni controles de envío', () => {
  for (const path of [
    undefined, null, 42, '', ' ', ' //example.invalid', '//example.invalid/x', '///example.invalid',
    'https://example.invalid', 'HTTP:example.invalid', 'data:text/plain,prueba', 'JaVaScRiPt:prueba',
    'mailto:destino', '\\\\example.invalid', '/\\example.invalid', '/\t/example.invalid', '\0//example.invalid',
  ]) {
    const { nav, card, form } = renderDestinations(path);
    assert.match(nav, /<li>Lista<\/li>/);
    assert.match(card, /<h2>Casa<\/h2>/);
    assert.equal(form, '<p>Zona</p>');
  }
});

test('escapa texto y atributos antes de incluirlos en el marcado', () => {
  const text = '<b>"Casa" & zona</b>';
  const escaped = '&lt;b&gt;&quot;Casa&quot; &amp; zona&lt;/b&gt;';
  const path = '/lista?q="&orden=1';
  const html = [
    render(Navigation, { label: text, links: [{ href: path, label: text }] }),
    render(PropertyCard, { title: text, description: text, details: [{ label: text, value: text }] }),
    render(SearchForm, { action: path, name: 'q', label: text, defaultQuery: text, submitLabel: text }),
    render(StatusMessage, { state: 'error', message: text }),
  ];
  for (const markup of html) {
    assert.ok(markup.includes(escaped));
    assert.ok(!markup.includes('<b>'));
  }
  assert.ok(html[0].includes('href="/lista?q=&quot;&amp;orden=1"'));
  assert.ok(html[2].includes('action="/lista?q=&quot;&amp;orden=1"'));
});
