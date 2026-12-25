// crm-prototip: local server, no packages needed.
// Run: node server.js        Other port: node server.js 4000
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const port = Number(process.argv[2]) || 3000;
const page = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url !== '/' && url !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  fs.readFile(page, (err, html) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('index.html must be in the same folder as server.js');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
  });
});

let current = port;
server.on('error', (err) => {
  // Port busy: try the next one, up to 20 times.
  if (err.code === 'EADDRINUSE' && current < port + 20) return listen(++current);
  console.error(err.message);
  process.exit(1);
});

function openBrowser(url) {
  const [cmd, args] = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]]
    : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
  spawn(cmd, args, { stdio: 'ignore' }).on('error', () => {});
}

// 127.0.0.1 keeps it reachable from this computer only.
function listen(p) { server.listen(p, '127.0.0.1'); }
server.on('listening', () => {
  const url = `http://127.0.0.1:${current}`;
  console.log(`\ncrm-prototip is running: ${url}\nKeep this window open. Press Ctrl+C to stop.\n`);
  openBrowser(url);
});
listen(current);
