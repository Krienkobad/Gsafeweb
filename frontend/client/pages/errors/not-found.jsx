import React from 'react';

export default function NotFound() {
  return (
    <section className="sp">
      <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
        <h1 className="sec-title">404 – <span>Không tìm thấy trang</span></h1>
        <p className="sec-sub">Trang bạn yêu cầu không tồn tại hoặc đã được di chuyển.</p>
        <a className="btn-solid" href="/" style={{ display: 'inline-block', marginTop: 24 }}>Về trang chủ</a>
      </div>
    </section>
  );
}
