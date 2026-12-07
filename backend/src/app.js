const express = require('express');
const config = require('./config');
const icons = require('./helpers/icons');
const data = require('./data');
const pages = require('./routes/pages');
const newsApi = require('./routes/api/news');
const swaggerUi = require('swagger-ui-express');
const newsOpenApi = require('./docs/news-openapi');
const path = require('path');
const cookieParser = require('cookie-parser');
const authApi = require('./routes/api/auth');

const app = express();
const production = process.argv.includes('--production') || process.env.NODE_ENV === 'production';

app.use(express.json());
app.use(cookieParser());
app.use('/api/v1/auth', authApi);
app.get('/api-docs.json', (req, res) => res.json(newsOpenApi));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(newsOpenApi));
// Gắn router tin tức dưới tiền tố chung. Ví dụ /api/v1/news/:slug
// sẽ được chuyển tiếp tới routes/api/news.js.
app.use('/api/v1/news', newsApi);
app.use('/api/v1/news', (req, res) => {
  res.status(404).json({ error: 'News API endpoint not found.' });
});

app.get('/api/client-data', (req, res) => {
  res.json({ pages, icons, ...data });
});

if (production) {
  app.use(express.static(config.paths.frontendDist, { maxAge: config.staticMaxAge }));
  app.get('*', (req, res, next) => {
    if (!req.accepts('html')) return next();
    res.sendFile(path.join(config.paths.frontendDist, 'index.html'), (error) => {
      if (error) next(error);
    });
  });
}

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  // Lỗi từ controller/service (ví dụ 404 hoặc 400) được chuẩn hóa thành JSON ở đây.
  const status = Number.isInteger(error.status) ? error.status : 500;
  if (status >= 500) console.error('Request failed:', error);
  const message = status < 500 ? error.message : 'The service is temporarily unavailable.';
  res.status(status).json({ error: message });
});

module.exports = app;
