import React, { useState } from 'react';

function PasswordInput() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="in">
      <input type={visible ? 'text' : 'password'} placeholder="Nhập mật khẩu" />
      <button type="button" aria-label="Hiện mật khẩu" onClick={() => setVisible((value) => !value)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
      </button>
    </div>
  );
}

export default function Login() {
  function submit(event) {
    event.preventDefault();
    window.__note();
  }

  return (
    <div className="auth white">
      <form className="fm" onSubmit={submit}>
        <a className="lg" href="/"><img src="https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp" alt="GTINX GEIC" /></a>
        <h1>Đăng nhập tài khoản</h1><label>Mã số thuế/CCCD <i>*</i></label>
        <div className="in"><input type="text" placeholder="Nhập mã số thuế/CCCD" /></div>
        <label>Mật khẩu <i>*</i></label><PasswordInput />
        <div className="forgot"><a href="/forgot-password">Quên mật khẩu?</a></div>
        <button className="submit">Đăng nhập</button>
        <p className="alt">Bạn chưa có tài khoản? <a href="/register">Đăng ký ngay</a></p>
      </form>
      <div className="pic"><img src="https://gsafe.com.vn/_next/static/media/auth.18h4x2-v9ox55.png" alt="" /></div>
    </div>
  );
}
