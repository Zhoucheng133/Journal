import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { z } from 'astro/zod';
import { ConflictError, databasePath, readCatalog, saveCatalog } from './database.mjs';

const moduleId = 'virtual:journal';
const files = new Map([
  ['/admin/', ['index.html', 'text/html']],
  ['/admin/admin.css', ['admin.css', 'text/css']],
  ['/admin/admin.js', ['admin.js', 'text/javascript']],
]);

function listImages(folder) {
  return readdirSync(resolve('public', folder), { recursive: true })
    .filter(name => /\.(svg|png|webp|jpe?g|avif)$/i.test(name))
    .map(name => '/' + folder + '/' + name.replaceAll('\\', '/')).sort();
}

export async function adminMiddleware(req, res, next) {
  const path = req.url.split('?')[0];
  if (path !== '/admin' && !path.startsWith('/admin/')) return next();

  const { host, origin } = req.headers;
  const local = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
  const expected = (req.socket.encrypted ? 'https://' : 'http://') + host;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Frame-Options', 'DENY');
  if (!local || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host) ||
      ((origin || req.method !== 'GET') && origin !== expected)) {
    return res.writeHead(403).end();
  }

  if (path === '/admin') return res.writeHead(302, { Location: '/admin/' }).end();
  if (files.has(path) && req.method === 'GET') {
    const [file, type] = files.get(path);
    res.setHeader('Content-Type', type + '; charset=utf-8');
    return res.end(readFileSync(resolve('scripts/admin', file)));
  }
  if (path !== '/admin/api') return res.writeHead(404).end();
  const send = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
  };
  try {
    if (req.method === 'GET') {
      return send(200, { ...readCatalog(), icons: listImages('apps'), photos: listImages('content/travel') });
    }
    if (req.method !== 'PUT') return send(405, { error: '不支持该请求' });
    if (req.headers['content-type'] !== 'application/json') return send(415, { error: '需要 JSON 数据' });
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 1024 * 1024) return send(413, { error: '数据超过 1 MB' });
      chunks.push(chunk);
    }
    const { catalog, version } = z.object({ catalog: z.unknown(), version: z.string() })
      .parse(JSON.parse(Buffer.concat(chunks).toString()));
    return send(200, saveCatalog(catalog, version));
  } catch (error) {
    if (error instanceof ConflictError) return send(409, { error: error.message });
    if (error instanceof z.ZodError) {
      const issue = error.issues[0];
      return send(400, { error: issue.path.join('.') + ' · ' + issue.message });
    }
    if (error instanceof SyntaxError) return send(400, { error: 'JSON 格式错误' });
    console.error(error);
    return send(500, { error: '数据库读写失败，请查看开发服务日志' });
  }
}

export function journal() {
  return {
    name: 'journal-catalog',
    resolveId(id) {
      if (id === moduleId) return '\0' + moduleId;
    },
    load(id) {
      if (id !== '\0' + moduleId) return;
      this.addWatchFile(databasePath);
      return 'export default ' + JSON.stringify(readCatalog().catalog);
    },
    configureServer(server) {
      server.middlewares.use(adminMiddleware);
    },
  };
}
