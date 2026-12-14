import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { mkdirSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';

const port = Number(process.env.PORT ?? 8080);
const appName: string = process.env.APP_NAME || 'container-demo';
const logDir: string = process.env.LOG_DIR || 'logs';
mkdirSync(logDir, { recursive: true });
const logFile = join(logDir, 'requests.log');

function respond(req: IncomingMessage, res: ServerResponse): void {
  const status = req.method !== 'GET' ? 405 : req.url === '/' ? 200 : 404;
  const message = status === 200 ? 'Hello from container!'
    : status === 404 ? 'Not found' : 'Method not allowed';
  appendFileSync(logFile, JSON.stringify({
    time: new Date().toISOString(),
    method: req.method,
    path: req.url,
    status,
    appName,
  }) + '\n');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (status === 405) res.setHeader('Allow', 'GET');
  res.writeHead(status);
  res.end(status === 200 ? `${message}\nAPP_NAME=${appName}\n` : `${message}\n`);
}

createServer(respond).listen(port, '0.0.0.0', () => {
  console.log(`${appName} is listening on port ${port}`);
});
