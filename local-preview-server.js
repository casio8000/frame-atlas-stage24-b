'use strict';

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { execFile } = require('node:child_process');

const HOST = '127.0.0.1';
const ROOT = path.resolve(__dirname);
const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp'
};

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { 'Allow': 'GET, HEAD', 'Cache-Control': 'no-store' });
    response.end('Method not allowed');
    return;
  }

  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, `http://${HOST}`).pathname); }
  catch { response.writeHead(400, { 'Cache-Control': 'no-store' }); response.end('Bad request'); return; }
  if (pathname === '/') pathname = '/index.html';

  const file = path.resolve(ROOT, `.${pathname}`);
  if (!file.startsWith(ROOT + path.sep)) {
    response.writeHead(403, { 'Cache-Control': 'no-store' });
    response.end('Forbidden');
    return;
  }

  fs.stat(file, (statError, stat) => {
    if (statError || !stat.isFile()) {
      response.writeHead(404, { 'Cache-Control': 'no-store' });
      response.end('Not found');
      return;
    }
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Length': stat.size,
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff'
    });
    if (request.method === 'HEAD') { response.end(); return; }
    fs.createReadStream(file).pipe(response);
  });
});

server.on('error', error => {
  console.error('FRAME ATLAS preview could not listen:', error.message);
  process.exitCode = 1;
});

server.listen(0, HOST, () => {
  const url = `http://${HOST}:${server.address().port}/index.html`;
  const probe = http.request(url, { method: 'HEAD', timeout: 5000 }, response => {
    response.resume();
    if (response.statusCode !== 200) {
      console.error(`FRAME ATLAS preview self-check failed: HTTP ${response.statusCode} at ${url}`);
      server.close(() => { process.exitCode = 1; });
      return;
    }
    console.log(`FRAME ATLAS local preview: ${url}`);
    console.log('HTTP self-check passed. Keep this window open while using the preview.');
    if (process.argv.includes('--no-open')) return;
    execFile('cmd.exe', ['/d', '/c', 'start', '', 'msedge', url], {
      windowsHide: true,
      timeout: 5000
    }, error => {
      if (error) console.error(`Edge launch failed. Preview is still listening at ${url}: ${error.message}`);
      else console.log('Edge launch requested.');
    });
  });
  probe.on('timeout', () => probe.destroy(new Error('Loopback HTTP timed out')));
  probe.on('error', error => {
    console.error(`FRAME ATLAS preview self-check failed at ${url}: ${error.message}`);
    server.close(() => { process.exitCode = 1; });
  });
  probe.end();
});

process.on('SIGINT', () => server.close(() => process.exit(0)));
