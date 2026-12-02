import React, { useState } from 'react';

function PasswordInput({ placeholder }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="in">
      <input type={visible ? 'text' : 'password'} placeholder={placeholder} />
      <button type="button" aria-label="Hiện mật khẩu" onClick={() => setVisible((value) => !value)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
      </button>
    </div>
  );
}

export default function Register() {
  function submit(event) {
    event.preventDefault();
    window.__note();
  }

  return (
    <div className="auth white">
      <form className="fm" onSubmit={submit}>
        <a className="lg" href="/"><img src="https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp" alt="GTINX GEIC" /></a>
        <h1>Đăng ký tài khoản</h1>
        <label>Email <i>*</i></label><div className="in"><input type="text" placeholder="Nhập Email" /></div>
        <label>Số điện thoại</label><div className="in"><input type="text" placeholder="Nhập số diện thoại" /></div>
        <label>CCCD <i>*</i></label><div className="in"><input type="text" placeholder="Nhập CCCD" /></div>
        <label>Mật khẩu <i>*</i></label><PasswordInput placeholder="Nhập mật khẩu" />
        <label>Xác nhận mật khẩu <i>*</i></label><PasswordInput placeholder="Nhập lại mật khẩu" />
        <div className="types"><label><input type="radio" name="customer_type" defaultChecked /> Cá nhân</label><label><input type="radio" name="customer_type" /> Doanh nghiệp</label></div>
        <button className="submit">Đăng ký</button>
        <p className="alt">Bạn đã có tài khoản? <a href="/login">Đăng nhập ngay</a></p>
      </form>
      <div className="pic"><img src="https://gsafe.com.vn/_next/static/media/auth.18h4x2-v9ox55.png" alt="" /></div>
    </div>
  );
}
