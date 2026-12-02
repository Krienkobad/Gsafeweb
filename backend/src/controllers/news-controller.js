const newsService = require('../services/news-service');

// Tạo lỗi có HTTP status 400 để middleware lỗi trả về khi request có tham số không hợp lệ.
function invalidParameter(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

// Tạo lỗi HTTP 404 khi bài viết hoặc tài nguyên được yêu cầu không tồn tại.
function notFound(message) {
  const error = new Error(message);
  error.status = 404;
  return error;
}

// Đọc tham số số nguyên dạng chuỗi từ query, áp dụng giá trị mặc định nếu bị bỏ qua,
// và từ chối giá trị không phải số nguyên dương hoặc vượt giới hạn cho phép.
function positiveInteger(value, name, defaultValue, maximum) {
  if (value === undefined) return defaultValue;

  if (typeof value !== 'string' || !/^\d+$/.test(value)) {
    throw invalidParameter(`${name} must be a positive integer.`);
  }

  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1 || number > maximum) {
    throw invalidParameter(`${name} must be between 1 and ${maximum}.`);
  }

  return number;
}

// GET /categories: yêu cầu service lấy danh mục và số bài đã xuất bản,
// sau đó trả về theo cấu trúc { data: [...] }.
async function getCategories(req, res) {
  const categories = await newsService.getCategories();
  res.json({ data: categories });
}

// GET /featured: kiểm tra giới hạn số lượng (mặc định 3, tối đa 6),
// lấy các bài nổi bật qua service và trả chúng trong thuộc tính data.
async function getFeatured(req, res) {
  const limit = positiveInteger(req.query.limit, 'limit', 3, 6);
  const articles = await newsService.getFeatured(limit);
  res.json({ data: articles });
}

// GET /:slug/related: lấy các bài cùng danh mục với bài có slug được yêu cầu.
// Service trả null nếu bài gốc không tồn tại; trường hợp đó được chuyển thành HTTP 404.
async function getRelated(req, res) {
  const articles = await newsService.getRelated(req.params.slug);
  if (articles === null) throw notFound('News article not found.');
  res.json({ data: articles });
}

// GET /:slug: đọc slug từ URL, gọi service tìm bài đã xuất bản và trả HTTP 404
// nếu không tồn tại; nếu có thì trả dữ liệu bài trong thuộc tính data.
async function getBySlug(req, res) {
  // req.params.slug được Express lấy từ phần :slug của URL.
  const article = await newsService.getBySlug(req.params.slug);
  if (article === null) throw notFound('News article not found.');
  res.json({ data: article });
}

// GET /: lọc danh sách theo từ khóa và danh mục, đồng thời xử lý phân trang.
// Hàm xác thực query trước khi gọi service; lỗi 400 được chuyển tới middleware lỗi chung.
async function list(req, res) {
  const page = positiveInteger(req.query.page, 'page', 1, 100000);
  const limit = positiveInteger(req.query.limit, 'limit', 9, 50);
  if (req.query.q !== undefined && typeof req.query.q !== 'string') {
    throw invalidParameter('q must be a single string.');
  }
  if (req.query.category !== undefined && typeof req.query.category !== 'string') {
    throw invalidParameter('category must be a single string.');
  }

  const search = (req.query.q || '').trim();
  const category = (req.query.category || '').trim();
  if (search.length > 120) throw invalidParameter('q must be 120 characters or fewer.');
  if (category.length > 80) throw invalidParameter('category must be 80 characters or fewer.');

  const result = await newsService.list({ page, limit, search, category });
  res.json(result);
}

module.exports = {
  getCategories,
  getFeatured,
  getRelated,
  getBySlug,
  list,
};
