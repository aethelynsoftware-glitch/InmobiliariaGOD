import { fork } from 'node:child_process';

export async function startServer(script, { port = 0, timeoutMs = 20000 } = {}) {
  const child = fork(script, [String(port)], { stdio: ['ignore', 'ignore', 'ignore', 'ipc'] });
  let exited = false;
  const exit = new Promise(resolve => child.once('exit', (code, signal) => { exited = true; resolve({ code, signal }); }));
  const stop = async () => {
    if (exited) return;
    child.kill('SIGTERM');
    const timer = setTimeout(() => child.kill('SIGKILL'), 2000);
    timer.unref();
    await exit;
    clearTimeout(timer);
  };
  try {
    const info = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Tiempo de arranque agotado')), timeoutMs);
      const finish = fn => value => { clearTimeout(timer); fn(value); };
      child.once('error', finish(reject));
      child.once('exit', (code, signal) => finish(reject)(new Error(`Servidor terminó antes de arrancar: ${code ?? signal}`)));
      child.on('message', message => {
        if (message?.type === 'ready' && Number.isInteger(message.port) && typeof message.token === 'string') finish(resolve)(message);
        if (message?.type === 'error') finish(reject)(new Error(`Servidor no pudo arrancar: ${message.code}`));
      });
    });
    if (exited || child.exitCode !== null || child.signalCode !== null) throw new Error('Servidor terminó durante el arranque');
    return { child, info, exit, stop };
  } catch (error) {
    await stop();
    throw error;
  }
}

export async function requestOwnedServer(server, path = '/') {
  const origin = `http://127.0.0.1:${server.info.port}`;
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error('Destino ajeno al servidor de prueba');
  const response = await Promise.race([
    fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(10000) }),
    server.exit.then(() => { throw new Error('Servidor terminó antes de responder'); })
  ]);
  if (response.headers.get('x-smoke-token') !== server.info.token) throw new Error('Respuesta de servidor ajeno');
  const body = await response.text();
  if (server.child.exitCode !== null || server.child.signalCode !== null) throw new Error('Servidor terminó durante la respuesta');
  return { status: response.status, body };
}
