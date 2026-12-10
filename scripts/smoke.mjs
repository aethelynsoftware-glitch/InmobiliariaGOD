import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const port = 31987;
const server = spawn(process.execPath, ['../../node_modules/next/dist/bin/next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: 'apps/web', stdio: 'inherit' });
try {
  let response;
  for (let i = 0; i < 50; i++) {
    try { response = await fetch(`http://127.0.0.1:${port}/`); break; }
    catch { await new Promise(resolve => setTimeout(resolve, 200)); }
  }
  assert.ok(response, 'El servidor no arrancó');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html lang="es"/);
  assert.match(html, /Tu inmobiliaria/);
  assert.match(html, /id="contenido"/);
  console.log('HTTP smoke test: OK');
} finally { server.kill('SIGTERM'); }
