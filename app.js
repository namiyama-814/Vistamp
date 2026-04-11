'use strict'
const { Hono } = require('hono');
const { serve } = require('@hono/node-server');
const { logger } = require('hono/logger');
const { HTTPException } = require('hono/http-exception');
const { secureHeaders } = require('hono/secure-headers');
const { env } = require('hono/adapter');
const { serveStatic } = require('@hono/node-server/serve-static');
const { trimTrailingSlash } = require('hono/trailing-slash');
const pug = require('pug');
const { fetchSite } = require('./shot');

const app = new Hono();

app.use(logger());
app.use(serveStatic({ root: './public' }));
app.use(serveStatic({ root: './public' }));
app.use(secureHeaders());
app.use(trimTrailingSlash());

// ルーティング
app.get('/', (c) => {
  const html = pug.renderFile('./views/index.pug');
  return c.html(html);
});
app.post('/submit', async (c) => {
  const body = await c.req.parseBody();
  const siteUrl = body.name;
  const image = await fetchSite(siteUrl);

  if (!image) { return c.text('エラーが発生しました', 500); };

  return c.body(image, 200, {
    'Content-Type': 'image/png',
  });
});
app.notFound((c) => { 
  const html = pug.renderFile('./views/404.pug');
  return c.html(html)
 });

const port = 8000 || process.env.PORT
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});