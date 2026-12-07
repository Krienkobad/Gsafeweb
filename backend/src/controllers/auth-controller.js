const jwt = require('jsonwebtoken');
const authService = require('../services/auth-service');

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured.');
    error.status = 503;
    throw error;
  }

  return process.env.JWT_SECRET;
}

function clearSessionCookie(res) {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  };
  res.clearCookie('gsafe_session', cookieOptions);
  res.clearCookie('gsafe_session_hint', { ...cookieOptions, httpOnly: false });
}

function setSessionHintCookie(res) {
  res.cookie('gsafe_session_hint', '1', {
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 1000,
  });
}

async function login(req, res) {
  const { identifier, password } = req.body || {};

  if (
    typeof identifier !== 'string' || !identifier.trim() ||
    typeof password !== 'string' || !password
  ) {
    return res.status(400).json({ error: 'Vui lòng nhập mã số và mật khẩu.' });
  }

  const user = await authService.authenticate(identifier, password);
  if (!user) {
    return res.status(401).json({ error: 'Thông tin đăng nhập không hợp lệ.' });
  }

  const token = jwt.sign(
    { sub: String(user.id) },
    getJwtSecret(),
    { expiresIn: '1h' }
  );

  res.cookie('gsafe_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 1000,
  });
  setSessionHintCookie(res);

  return res.json({ user });
}

async function register(req, res) {
  const body = req.body || {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const identifier = typeof body.identifier === 'string' ? body.identifier.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const passwordConfirmation = typeof body.passwordConfirmation === 'string'
    ? body.passwordConfirmation
    : '';
  const customerType = body.customerType;

  if (!email) {
    return res.status(400).json({ error: 'Vui lòng nhập email.', field: 'email' });
  }

  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Email không hợp lệ.', field: 'email' });
  }

  if (!phone) {
    return res.status(400).json({ error: 'Vui lòng nhập số điện thoại.', field: 'phone' });
  }

  if (!/^\d+$/.test(phone)) {
    return res.status(400).json({
      error: 'Số điện thoại chỉ được chứa chữ số.',
      field: 'phone',
    });
  }

  if (!['individual', 'business'].includes(customerType)) {
    return res.status(400).json({
      error: 'Vui lòng chọn loại khách hàng.',
      field: 'customerType',
    });
  }

  if (!identifier) {
    return res.status(400).json({
      error: customerType === 'business' ? 'Vui lòng nhập mã số thuế.' : 'Vui lòng nhập CCCD.',
      field: 'identifier',
    });
  }

  if (customerType === 'business' && !/^\d+$/.test(identifier)) {
    return res.status(400).json({
      error: 'Mã số thuế chỉ được chứa chữ số.',
      field: 'identifier',
    });
  }

  if (customerType === 'individual' && !/^\d{12}$/.test(identifier)) {
    return res.status(400).json({
      error: 'CCCD phải gồm 12 chữ số.',
      field: 'identifier',
    });
  }

  if (!password.trim()) {
    return res.status(400).json({ error: 'Vui lòng nhập mật khẩu.', field: 'password' });
  }

  if (password.length < 8) {
    return res.status(400).json({
      error: 'Mật khẩu phải có ít nhất 8 ký tự.',
      field: 'password',
    });
  }

  if (!passwordConfirmation.trim()) {
    return res.status(400).json({
      error: 'Vui lòng xác nhận mật khẩu.',
      field: 'passwordConfirmation',
    });
  }

  if (password !== passwordConfirmation) {
    return res.status(400).json({
      error: 'Mật khẩu xác nhận không khớp.',
      field: 'passwordConfirmation',
    });
  }

  let user;
  try {
    user = await authService.register({
      email,
      phone,
      identifier,
      password,
      customerType,
    });
  } catch (error) {
    if (error.status === 409 && error.field) {
      return res.status(409).json({ error: error.message, field: error.field });
    }

    throw error;
  }

  return res.status(201).json({
    message: 'Đăng ký thành công. Vui lòng đăng nhập.',
    user,
  });
}

async function currentUser(req, res) {
  const token = req.cookies && req.cookies.gsafe_session;
  if (!token) {
    return res.status(401).json({ error: 'Bạn chưa đăng nhập.' });
  }

  let payload;
  try {
    payload = jwt.verify(token, getJwtSecret());
  } catch (error) {
    if (error.status === 503) throw error;
    clearSessionCookie(res);
    return res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
  }

  if (!payload || typeof payload === 'string' || !payload.sub) {
    clearSessionCookie(res);
    return res.status(401).json({ error: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
  }

  const user = await authService.findActiveUserById(payload.sub);
  if (!user) {
    clearSessionCookie(res);
    return res.status(401).json({ error: 'Tài khoản không còn hoạt động.' });
  }

  setSessionHintCookie(res);
  return res.json({ user });
}

function logout(req, res) {
  clearSessionCookie(res);
  return res.json({ ok: true });
}

module.exports = { login, register, currentUser, logout };
