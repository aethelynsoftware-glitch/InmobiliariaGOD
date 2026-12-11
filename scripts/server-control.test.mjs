import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { startServer, requestOwnedServer } from './server-control.mjs';

const fixture = fileURLToPath(new URL('./fixtures/server.mjs', import.meta.url));

test('usa el puerto asignado al proceso propio y lo libera', async () => {
  const server = await startServer(fixture);
  const { port } = server.info;
  try { assert.deepEqual(await requestOwnedServer(server), { status: 200, body: 'propio' }); }
  finally { await server.stop(); }
  const probe = createServer();
  probe.listen(port, '127.0.0.1');
  await once(probe, 'listening');
  await new Promise(resolve => probe.close(resolve));
});

test('rechaza colisión con servidor impostor aunque responda con contenido esperado', async () => {
  let requests = 0;
  const impostor = createServer((_req, res) => { requests++; res.end('Tu inmobiliaria'); });
  impostor.listen(0, '127.0.0.1');
  await once(impostor, 'listening');
  try {
    await assert.rejects(startServer(fixture, { port: impostor.address().port }), /EADDRINUSE|terminó antes de arrancar/);
    assert.equal(requests, 0);
  } finally { await new Promise(resolve => impostor.close(resolve)); }
});

test('rechaza si el proceso hijo falla antes de arrancar', async () => {
  await assert.rejects(startServer(fileURLToPath(new URL('./fixtures/no-existe.mjs', import.meta.url))), /terminó antes de arrancar/);
});

test('verifica la identidad también al consultar rutas secundarias', async () => {
  const server = await startServer(fixture);
  try {
    const wrongIdentity = { ...server, info: { ...server.info, token: 'otro-proceso' } };
    await assert.rejects(requestOwnedServer(wrongIdentity, '/propiedades'), /servidor ajeno/);
    await assert.rejects(requestOwnedServer(server, '//otro.invalid/'), /Destino ajeno/);
  } finally { await server.stop(); }
});
