const express = require('express');
const newsController = require('../../controllers/news-controller');

const router = express.Router();

// Chuyển lỗi từ handler async sang middleware lỗi chung của app.js.
function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve()
    .then(() => handler(req, res))
    .catch(next);
}

router.get('/categories', asyncRoute(newsController.getCategories));
router.get('/featured', asyncRoute(newsController.getFeatured));
router.get('/:slug/related', asyncRoute(newsController.getRelated));
// Vì router đã gắn dưới /api/v1/news, route này tạo endpoint GET /api/v1/news/:slug.
router.get('/:slug', asyncRoute(newsController.getBySlug));
router.get('/', asyncRoute(newsController.list));

module.exports = router;
