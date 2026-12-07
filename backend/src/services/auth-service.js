const { getPool } = require('../db/pool');
const bcrypt = require('bcryptjs');

async function authenticate(identifier, password) {
  const [rows] = await getPool().execute(
    `SELECT id, login_identifier, password_hash, full_name, is_active
     FROM users
     WHERE login_identifier = ?
     LIMIT 1`,
    [identifier.trim()]
  );

  const account = rows[0];
  if (!account || !account.is_active) return null;

  const passwordMatches = await bcrypt.compare(password, account.password_hash);
  if (!passwordMatches) return null;

  return {
    id: account.id,
    identifier: account.login_identifier,
    fullName: account.full_name,
  };
}

async function register({ email, phone, identifier, password, customerType }) {
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const [result] = await getPool().execute(
      `INSERT INTO users
         (login_identifier, password_hash, email, phone, customer_type)
       VALUES (?, ?, ?, ?, ?)`,
      [identifier, passwordHash, email, phone, customerType]
    );

    return {
      id: result.insertId,
      identifier,
      fullName: null,
    };
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      const duplicateError = new Error('Email hoặc mã định danh đã được đăng ký.');
      duplicateError.status = 409;
      duplicateError.field = String(error.message).includes('uq_users_email')
        ? 'email'
        : 'identifier';
      throw duplicateError;
    }

    throw error;
  }
}

async function findActiveUserById(id) {
  const [rows] = await getPool().execute(
    `SELECT id, login_identifier, full_name
     FROM users
     WHERE id = ? AND is_active = TRUE
     LIMIT 1`,
    [id]
  );

  const account = rows[0];
  if (!account) return null;

  return {
    id: account.id,
    identifier: account.login_identifier,
    fullName: account.full_name,
  };
}

module.exports = { authenticate, register, findActiveUserById };

