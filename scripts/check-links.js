const fs = require('fs');
const path = require('path');
const express = require('express');
const config = require('../backend/src/config');
const pages = require('../backend/src/routes/pages');
const EXTERNAL = !process.argv.includes('--internal-only');
const clientRoot = path.resolve(__dirname, '..', 'frontend', 'client');

function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(file) : [file];
  });
}

function addUrl(url, assets, external, special) {
  if (!url || url === '#' || url.startsWith('#')) return;
  if (/^(tel|mailto):/i.test(url)) {
    special.add(url);
    return;
  }
  if (/^https?:/i.test(url)) {
    external.add(url);
    return;
  }
  if (url.startsWith('/')) {
    const cleanUrl = url.split(/[?#]/)[0];
    if (/\.(css|js|png|jpe?g|webp|svg|ico|woff2?|pdf)$/i.test(cleanUrl)) assets.add(cleanUrl);
    else assets.add(`route:${cleanUrl}`);
  }
}

const app = express();
app.use(express.static(config.paths.public));
app.get('/api/client-data', (req, res) => res.json({ pages }));
app.get('*', (req, res, next) => {
  if (!req.accepts('html')) return next();
  res.sendFile(config.paths.index, (error) => {
    if (error) next(error);
  });
});

const server = app.listen(0, async () => {
  const base = `http://localhost:${server.address().port}`;
  const routes = new Set(pages.flatMap((page) => Array.isArray(page.path) ? page.path : [page.path]));
  const assets = new Set(['/css/style.css', '/css/app.css', '/js/app.js']);
  const external = new Set();
  const special = new Set();
  const failures = [];

  for (const file of listFiles(clientRoot).filter((entry) => entry.endsWith('.jsx'))) {
    const source = fs.readFileSync(file, 'utf8');
    for (const match of source.matchAll(/\b(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)')/g)) {
      addUrl(match[1] || match[2], assets, external, special);
    }
  }

  for (const file of ['/css/style.css', '/css/app.css']) {
    const source = fs.readFileSync(path.join(config.paths.public, file.slice(1)), 'utf8');
    for (const [, url] of source.matchAll(/url\((?:'|")?([^)'"]+)(?:'|")?\)/g)) {
      addUrl(url, assets, external, special);
    }
  }

  const apiResponse = await fetch(`${base}/api/client-data`);
  const apiData = await apiResponse.json();
  if (!apiResponse.ok || apiData.pages.length !== pages.length) {
    failures.push('[API] Không tải được danh sách route React');
  }

  for (const route of routes) {
    const response = await fetch(`${base}${route}`);
    const html = await response.text();
    if (response.status !== 200 || !html.includes('<div id="root"></div>')) {
      failures.push(`[SPA ${response.status}] ${route}`);
    }
  }

  for (const item of assets) {
    if (item.startsWith('route:')) {
      const route = item.slice('route:'.length);
      if (!routes.has(route) && !/^\/news\/[^/]+$/.test(route)) {
        failures.push(`[route không tồn tại] ${route}`);
      }
      continue;
    }
    const response = await fetch(`${base}${item}`);
    if (response.status !== 200) failures.push(`[tài nguyên ${response.status}] ${item}`);
  }

  let externalFailures = [];
  if (EXTERNAL) {
    await Promise.all([...external].map(async (url) => {
      try {
        let response = await fetch(url, {
          method: 'HEAD',
          redirect: 'follow',
          signal: AbortSignal.timeout(15000),
        });
        if (response.status >= 400) {
          response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
        }
        if (response.status >= 400) externalFailures.push(`[ngoài ${response.status}] ${url}`);
      } catch (error) {
        externalFailures.push(`[ngoài lỗi: ${error.cause?.code || error.name}] ${url}`);
      }
    }));
  }

  console.log(`Trang React: ${routes.size}`);
  console.log(`Tài nguyên nội bộ: ${assets.size} | Liên kết ngoài: ${external.size} | tel/mailto: ${special.size}`);
  [...failures, ...externalFailures].forEach((failure) => console.log(`LỖI ${failure}`));
  console.log(failures.length + externalFailures.length ? `\n${failures.length + externalFailures.length} lỗi` : '\nTất cả liên kết OK');
  server.close();
  process.exitCode = failures.length ? 1 : 0;
});
