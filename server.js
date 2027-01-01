const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const ROOT = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const ALLOWED_EXTENSIONS = new Set(Object.keys(MIME_TYPES));

function setSecurityHeaders(res, ext, baseName = '') {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self'; connect-src 'self'; worker-src 'self'; manifest-src 'self'; base-uri 'self'; form-action 'none';"
  );

  if (baseName === 'sw.js') {
    res.setHeader('Service-Worker-Allowed', '/');
    res.setHeader('Cache-Control', 'no-cache');
  } else if (['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg', '.woff2'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (['.xml', '.txt'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=3600');
  } else {
    res.setHeader('Cache-Control', 'no-cache');
  }
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    const reqUrl = new URL(req.url || '/', 'http://localhost');
    pathname = decodeURIComponent(reqUrl.pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  if (pathname === '/') {
    pathname = '/index.html';
  }

  // Block hidden files and server internals
  const normalized = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
  const baseName = path.basename(normalized);
  if (
    baseName.startsWith('.') ||
    normalized.includes('server.js') ||
    normalized.includes('package.json') ||
    normalized.includes('scripts' + path.sep) ||
    normalized.includes('node_modules')
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let filePath = path.join(ROOT, normalized);
  if (!filePath.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  // Support clean URLs like /projects/firebase-chat-application -> .html
  let ext = path.extname(filePath).toLowerCase();
  if (!ext && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`;
    ext = '.html';
  }

  const targetPath = ALLOWED_EXTENSIONS.has(ext) ? filePath : path.join(ROOT, '404.html');
  const targetExt = path.extname(targetPath).toLowerCase();

  fs.stat(targetPath, (err, stats) => {
    if (err || !stats.isFile()) {
      const notFound = path.join(ROOT, '404.html');
      fs.readFile(notFound, (fbErr, data) => {
        if (fbErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
          return;
        }
        setSecurityHeaders(res, '.html', '404.html');
        res.writeHead(404, { 'Content-Type': MIME_TYPES['.html'] });
        res.end(method === 'HEAD' ? undefined : data);
      });
      return;
    }

    setSecurityHeaders(res, targetExt, path.basename(targetPath));
    const statusCode = path.basename(targetPath) === '404.html' ? 404 : 200;
    res.writeHead(statusCode, {
      'Content-Type': MIME_TYPES[targetExt] || 'application/octet-stream',
      'Content-Length': stats.size,
    });

    if (method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(targetPath);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      res.end('Internal Server Error');
    });
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Dossier listening at http://localhost:${PORT}`);
});
