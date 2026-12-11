import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
const token = randomBytes(32).toString('hex');
const server = createServer((_req, res) => { res.setHeader('x-smoke-token', token); res.end('propio'); });
server.once('error', error => { process.send?.({ type: 'error', code: error.code }); process.exitCode = 1; });
server.listen(Number(process.argv[2]), '127.0.0.1', () => process.send?.({ type: 'ready', port: server.address().port, token }));
process.on('disconnect', () => server.close());
