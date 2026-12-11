import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import next from 'next';

const port = Number(process.argv[2]);
const token = randomBytes(32).toString('hex');
const app = next({ dev: false, dir: fileURLToPath(new URL('../apps/web/', import.meta.url)), hostname: '127.0.0.1', port });
try {
  await app.prepare();
  const handle = app.getRequestHandler();
  const server = createServer((req, res) => { res.setHeader('x-smoke-token', token); void handle(req, res); });
  server.once('error', error => { process.send?.({ type: 'error', code: error.code }); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => process.send?.({ type: 'ready', port: server.address().port, token }));
  process.on('disconnect', () => server.close());
} catch {
  process.send?.({ type: 'error', code: 'PREPARE_FAILED' });
  process.exitCode = 1;
}
