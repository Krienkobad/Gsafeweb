import React from 'react';

const products = [
  ['01K7P32YW7TA5R9MET1VXMSMAX.png', 'G-BU2191DP (B5)', '/products/camera/19'],
  ['01K7P25TBDK2BNYTTFKTVFY23V.png', 'G-BU1191DP (B6)', '#'],
  ['01K7P1WWMJ7K9V5Z6GE5SCQ3RW.png', 'G-BUR2191DP (B1)', '#'],
  ['01K8QC75GY9TJH97D4HEK84NAT.png', 'G-PTZ1141A (B4)', '#'],
  ['01K7P10SDDRJJ4XJDX06FHJF03.png', 'G-BU1141D (B7)', '#'],
];

export default function CameraTraffic() {
  return (
    <>
      <div className="full-banner fit"><img src="/images/img-13-f52ddaebcb.jpg" alt="" /></div>
      <section className="sp-sm"><div className="container"><div className="cam-tabs">
        <a href="/products/camera/traffic" className="on"><span>Camera<br />giao thông</span><img src="https://gsafe.com.vn/svg/traffic.svg" alt="" /></a>
        <a href="/products/camera/body" className=""><span>Camera<br />Body</span><img src="https://gsafe.com.vn/svg/body.svg" alt="" /></a>
        <a href="/products/camera/security" className=""><span>Camera<br />An ninh</span><img src="https://gsafe.com.vn/svg/traffic.svg" alt="" /></a>
      </div></div></section>
      <section className="sp" style={{ paddingTop: 20 }}>
        <div className="container">
          <h2 className="sec-title ">Camera <span>giao thông</span></h2>
          <p className="lead">Camera giao thông là thiết bị được lắp đặt tại các tuyến đường, ngã tư, cao tốc nhằm giám sát tình hình phương tiện lưu thông và hỗ trợ lực lượng chức năng trong việc quản lý trật tự an toàn giao thông. Hệ thống này giúp phát hiện, ghi lại các hành vi vi phạm như vượt đèn đỏ, đi sai làn, hoặc gây tai nạn. Ngoài ra, camera giao thông còn góp phần quan trọng trong việc phân tích dữ liệu, điều tiết giao thông và nâng cao ý thức chấp hành luật của người tham gia đường bộ.</p>
          <div className="pgrid">{products.map(([image, name, href]) => (
            <div className="pcard" key={name}><a href={href}><img src={`https://admin.gsafe.com.vn/storage/products/${image}`} alt="" /></a><div className="bd"><small>Camera Gsafe</small><b>{name}</b></div></div>
          ))}</div>
          <div className="pager"><span>‹</span><span>›</span></div>
        </div>
      </section>
    </>
  );
}
