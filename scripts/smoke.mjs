import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { startServer, requestOwnedServer } from './server-control.mjs';

const server = await startServer(fileURLToPath(new URL('./smoke-server.mjs', import.meta.url)));
try {
  const response = await requestOwnedServer(server);
  assert.equal(response.status, 200);
  assert.match(response.body, /<html lang="es"/);
  assert.match(response.body, /Tu inmobiliaria/);
  assert.match(response.body, /id="contenido"/);
  console.log('HTTP smoke test: OK');
} finally { await server.stop(); }
