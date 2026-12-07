import React, { useState } from 'react';

function PasswordInput() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="in">
      <input id="login-password" name="password" type={visible ? 'text' : 'password'} autoComplete="current-password" placeholder="Nhập mật khẩu" required />
      <button type="button" aria-label="Hiện mật khẩu" onClick={() => setVisible((value) => !value)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
      </button>
    </div>
  );
}

export default function Login() {
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          identifier: formData.get('identifier'),
          password: formData.get('password'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error || 'Không thể đăng nhập. Vui lòng thử lại.');
        return;
      }

      document.dispatchEvent(new CustomEvent('gsafe:authenticated', { detail: result.user }));
    } catch {
      setError('Không thể kết nối máy chủ. Vui lòng thử lại sau.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth white">
      <form className="fm" onSubmit={submit}>
        <a className="lg" href="/"><img src="https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp" alt="GTINX GEIC" /></a>
        <h1>Đăng nhập tài khoản</h1><label htmlFor="login-identifier">Mã số thuế/CCCD <i>*</i></label>
        <div className="in"><input id="login-identifier" name="identifier" type="text" autoComplete="username" placeholder="Nhập mã số thuế/CCCD" required /></div>
        <label htmlFor="login-password">Mật khẩu <i>*</i></label><PasswordInput />
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="forgot"><a href="/forgot-password">Quên mật khẩu?</a></div>
        <button className="submit" type="submit" disabled={submitting}>
          {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
        </button>
        <p className="alt">Bạn chưa có tài khoản? <a href="/register">Đăng ký ngay</a></p>
      </form>
      <div className="pic"><img src="https://gsafe.com.vn/_next/static/media/auth.18h4x2-v9ox55.png" alt="" /></div>
    </div>
  );
}
