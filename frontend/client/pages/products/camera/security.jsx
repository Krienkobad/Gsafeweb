import React from 'react';

const products = [
  ['01M4ABGXVGAZPS85NFHWQWT4AG.png', 'A-BU1901S8'],
  ['01M4ABE5JHR8H3RR9WV94NMYJM.png', 'A-BU0709N8'],
  ['01M3P7AQ23T06WXCYC122810A1.jpg', 'A-PTZ1901S8'],
];

export default function CameraSecurity() {
  return (
    <>
      <div className="full-banner fit"><img src="/images/img-13-f52ddaebcb.jpg" alt="" /></div>
      <section className="sp-sm"><div className="container"><div className="cam-tabs">
        <a href="/products/camera/traffic" className=""><span>Camera<br />giao thông</span><img src="https://gsafe.com.vn/svg/traffic.svg" alt="" /></a>
        <a href="/products/camera/body" className=""><span>Camera<br />Body</span><img src="https://gsafe.com.vn/svg/body.svg" alt="" /></a>
        <a href="/products/camera/security" className="on"><span>Camera<br />An ninh</span><img src="https://gsafe.com.vn/svg/traffic.svg" alt="" /></a>
      </div></div></section>
      <section className="sp" style={{ paddingTop: 20 }}>
        <div className="container">
          <h2 className="sec-title ">Camera <span>An ninh</span></h2>
          <p className="lead">Dòng Camera AI An ninh GSafe là sản phẩm do GEIC (Công ty Cổ phần Thiết bị Công nghiệp GEIC) nghiên cứu và phát triển, hướng tới việc làm chủ hoàn toàn thiết kế từ kiểu dáng công nghiệp, cơ khí, phần cứng đến phần mềm nhúng tích hợp AI. Sản phẩm được thiết kế đáp ứng nhu cầu giám sát an ninh công cộng, tòa nhà, trụ sở trong và ngoài ngành Công an, đồng thời tuân thủ đầy đủ các yêu cầu pháp lý hiện hành của Việt Nam.</p>
          <div className="pgrid">{products.map(([image, name]) => (
            <div className="pcard" key={name}><a href="#"><img src={`https://admin.gsafe.com.vn/storage/products/${image}`} alt="" /></a><div className="bd"><small>Camera Gsafe</small><b>{name}</b></div></div>
          ))}</div>
          <div className="pager"><span>‹</span><span>›</span></div>
        </div>
      </section>
    </>
  );
}
