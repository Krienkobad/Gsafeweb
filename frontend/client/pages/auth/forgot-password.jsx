import React from 'react';

export default function ForgotPassword() {
  function submit(event) {
    event.preventDefault();
    window.__note();
  }

  return (
    <div className="auth ">
      <form className="fm" onSubmit={submit}>
        <a className="lg" href="/"><img src="https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp" alt="GTINX GEIC" /></a>
        <h1>Quên mật khẩu</h1>
        <label>Email <i>*</i></label><div className="in"><input type="text" placeholder="Nhập Email" /></div>
        <label>Mã số thuế/CCCD <i>*</i></label><div className="in"><input type="text" placeholder="Nhập mã số thuế/CCCD" /></div>
        <button className="submit" style={{ marginTop: 12 }}>Xác nhận</button>
      </form>
      <div className="pic"><img src="https://gsafe.com.vn/_next/static/media/auth.18h4x2-v9ox55.png" alt="" /></div>
    </div>
  );
}
