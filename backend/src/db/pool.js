require('dotenv').config({ quiet: true });

const mysql = require('mysql2/promise');

let pool;

function getPool() {
  const { DB_USER, DB_NAME } = process.env;

  if (!DB_USER || !DB_NAME) {
    const error = new Error('Database is not configured. Set DB_USER and DB_NAME in the environment.');
    error.status = 503;
    throw error;
  }

  // Tạo pool lười một lần rồi dùng lại cho các request thay vì mở kết nối mới mỗi lần.
  if (!pool) {
    const port = Number(process.env.DB_PORT || 3306);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      const error = new Error('DB_PORT must be a valid TCP port.');
      error.status = 503;
      throw error;
    }

    pool = mysql.createPool({
      host: process.env.DB_HOST || '127.0.0.1',
      port,
      user: DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: 'utf8mb4',
    });
  }

  return pool;
}

module.exports = { getPool };
