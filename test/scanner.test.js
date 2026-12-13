import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

process.env.SCAN_ALLOW_PRIVATE = '1';
const { scan } = await import('../src/scanner/index.js');
const { parseRobots, robotsAllows } = await import('../src/scanner/robots.js');

const GOOD_PRODUCT = `<html lang="en"><head><title>Steak</title><meta name="description" content="x"><link rel="canonical" href="/p/steak">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Ribeye","offers":{"@type":"Offer","price":"29.90","priceCurrency":"USD","availability":"https://schema.org/InStock"}}</script></head>
<body><h1>Ribeye steak</h1><p>${'Dry-aged beef. '.repeat(40)}</p><form action="/cart/add"><button>Add to cart</button></form></body></html>`;
const GOOD_HOME = `<html lang="en"><head><title>Butcher</title><meta name="description" content="x"><link rel="canonical" href="/"></head><body><h1>Butcher</h1><p>${'Fresh meat delivered. '.repeat(40)}</p><a href="/products/ribeye">Ribeye</a></body></html>`;

let good, bad;
before(async () => {
  good = http.createServer((req, res) => {
    const send = (c, t, b) => { res.writeHead(c, { 'content-type': t }); res.end(b); };
    if (req.url === '/robots.txt') return send(200, 'text/plain', 'User-agent: *\nAllow: /\nSitemap: http://' + req.headers.host + '/sitemap.xml');
    if (req.url === '/sitemap.xml') return send(200, 'application/xml', `<urlset><url><loc>http://${req.headers.host}/products/ribeye</loc></url></urlset>`);
    if (req.url.startsWith('/products/ribeye')) return send(200, 'text/html', GOOD_PRODUCT);
    if (req.url === '/llms.txt') return send(200, 'text/plain', '# Butcher\nOrder via /cart. Catalog in /sitemap.xml');
    if (req.url === '/') return send(200, 'text/html', GOOD_HOME);
    send(404, 'text/html', '<html>nope</html>');
  });
  bad = http.createServer((req, res) => {
    if (req.url === '/robots.txt') { res.writeHead(200); return res.end('User-agent: GPTBot\nDisallow: /\nUser-agent: ClaudeBot\nDisallow: /\nUser-agent: *\nAllow: /'); }
    if (/GPTBot|ClaudeBot|Claude-User|ChatGPT|OAI|Perplexity/.test(req.headers['user-agent'] || '')) {
      res.writeHead(403, { 'content-type': 'text/html' }); return res.end('<html><title>Just a moment...</title><div id="cf-chl-widget"></div></html>');
    }
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<html><body><div id="root"></div><script src="/app.js"></script></body></html>');
  });
  await Promise.all([good, bad].map(s => new Promise(r => s.listen(0, '127.0.0.1', r))));
});
after(() => { good.close(); bad.close(); });

test('robots parser applies the most specific group', () => {
  const p = parseRobots('User-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nDisallow: /admin');
  assert.equal(robotsAllows(p, 'GPTBot', '/').allowed, false);
  assert.equal(robotsAllows(p, 'ClaudeBot', '/shop').allowed, true);
  assert.equal(robotsAllows(p, 'ClaudeBot', '/admin/x').allowed, false);
});

test('friendly ecommerce site scores high', async () => {
  const r = await scan(`http://127.0.0.1:${good.address().port}/`, { browser: false });
  assert.equal(r.siteType, 'ecommerce');
  assert.ok(r.score.total >= 80, `total ${r.score.total}`);
  assert.equal(r.checks.find(c => c.id === 'agent-parity').status, 'pass');
  assert.equal(r.checks.find(c => c.id === 'price-availability').status, 'pass');
});

test('agent-hostile SPA site is capped and flagged', async () => {
  const r = await scan(`http://127.0.0.1:${bad.address().port}/`, { browser: false });
  assert.equal(r.checks.find(c => c.id === 'agent-parity').status, 'fail');
  assert.equal(r.checks.find(c => c.id === 'robots').status, 'warn');
  assert.equal(r.checks.find(c => c.id === 'server-rendered').status, 'fail');
  assert.ok(r.score.total < 55, `total ${r.score.total}`);
});

test('private addresses are refused without the test override', async () => {
  delete process.env.SCAN_ALLOW_PRIVATE;
  await assert.rejects(scan('http://127.0.0.1/'), /Internal/);
  process.env.SCAN_ALLOW_PRIVATE = '1';
});
