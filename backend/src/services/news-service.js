const { getPool } = require('../db/pool');

// Chỉ trả bài đã xuất bản và không đặt ngày xuất bản trong tương lai.
const visibleArticle = "a.status = 'published' AND (a.published_at IS NULL OR a.published_at <= CURRENT_TIMESTAMP)";
// Các cột cần thiết cho trang tin; alias category_* để mapper tạo object category.
const articleFields = `
  a.slug,
  a.title,
  a.excerpt,
  a.content_html,
  a.cover_image_url,
  a.source_url,
  a.is_featured,
  a.display_order,
  a.published_at,
  c.slug AS category_slug,
  c.name AS category_name
`;

function toArticle(row) {
  // Chuyển tên cột MySQL sang cấu trúc JSON thống nhất mà API/client sử dụng.
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    contentHtml: row.content_html,
    coverImageUrl: row.cover_image_url,
    sourceUrl: row.source_url,
    featured: Boolean(row.is_featured),
    displayOrder: row.display_order,
    publishedAt: row.published_at,
    category: {
      slug: row.category_slug,
      name: row.category_name,
    },
  };
}

async function getCategories() {
  const [rows] = await getPool().execute(`
    SELECT
      c.slug,
      c.name,
      c.display_order AS displayOrder,
      COUNT(a.id) AS articleCount
    FROM news_categories c
    LEFT JOIN news_articles a
      ON a.category_slug = c.slug
      AND ${visibleArticle}
    GROUP BY c.slug, c.name, c.display_order
    ORDER BY c.display_order, c.name
  `);

  return rows;
}

async function getFeatured(limit) {
  const [rows] = await getPool().execute(`
    SELECT ${articleFields}
    FROM news_articles a
    JOIN news_categories c ON c.slug = a.category_slug
    WHERE ${visibleArticle} AND a.is_featured = TRUE
    ORDER BY a.display_order, a.published_at DESC, a.id DESC
    LIMIT ?
  `, [limit]);

  return rows.map(toArticle);
}

async function getRelated(slug) {
  const pool = getPool();
  const [targetRows] = await pool.execute(`
    SELECT a.category_slug
    FROM news_articles a
    WHERE ${visibleArticle} AND a.slug = ?
    LIMIT 1
  `, [slug]);

  if (targetRows.length === 0) return null;

  const [rows] = await pool.execute(`
    SELECT ${articleFields}
    FROM news_articles a
    JOIN news_categories c ON c.slug = a.category_slug
    WHERE ${visibleArticle}
      AND a.category_slug = ?
      AND a.slug <> ?
    ORDER BY a.display_order, a.published_at DESC, a.id DESC
    LIMIT 4
  `, [targetRows[0].category_slug, slug]);

  return rows.map(toArticle);
}

async function getBySlug(slug) {
  // Dấu ? là placeholder của prepared statement; slug được truyền riêng bên dưới,
  // không ghép trực tiếp vào SQL.
  const [rows] = await getPool().execute(`
    SELECT ${articleFields}
    FROM news_articles a
    JOIN news_categories c ON c.slug = a.category_slug
    WHERE ${visibleArticle} AND a.slug = ?
    LIMIT 1
  `, [slug]);

  // null giúp controller phân biệt bài không tồn tại để trả HTTP 404.
  return rows.length === 0 ? null : toArticle(rows[0]);
}

async function list({ page, limit, search, category }) {
  const conditions = [visibleArticle];
  const values = [];
  if (search) {
    conditions.push('(a.title LIKE ? OR a.excerpt LIKE ?)');
    values.push(`%${search}%`, `%${search}%`);
  }
  if (category) {
    conditions.push('c.slug = ?');
    values.push(category);
  }

  const where = conditions.join(' AND ');
  const pool = getPool();
  const [[countRows], [rows]] = await Promise.all([
    pool.execute(`
      SELECT COUNT(*) AS total
      FROM news_articles a
      JOIN news_categories c ON c.slug = a.category_slug
      WHERE ${where}
    `, values),
    pool.execute(`
      SELECT ${articleFields}
      FROM news_articles a
      JOIN news_categories c ON c.slug = a.category_slug
      WHERE ${where}
      ORDER BY a.display_order, a.published_at DESC, a.id DESC
      LIMIT ? OFFSET ?
    `, [...values, limit, (page - 1) * limit]),
  ]);
  const total = Number(countRows[0].total);

  return {
    data: rows.map(toArticle),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

module.exports = {
  getCategories,
  getFeatured,
  getRelated,
  getBySlug,
  list,
};
