import React from 'react';
import { PackageCards, ServiceSection } from '../../../components/ProductComponents.jsx';
import { FaqSection } from '../../../components/FaqComponents.jsx';

export default function G6({ icons, faqs, packages }) {
  return (
    <>
      <div className="full-banner"><img src="https://admin.gsafe.com.vn/storage/01KV7MJ6HBG8KR1JWGW5NAGEHD.jpg" alt="" /></div>
      <section className="sp">
        <div className="container">
          <h2 className="sec-title ">Thông tin <span>thiết bị</span></h2>
          <p className="lead">GSafe là giải pháp thu thập tín hiệu cảnh báo cháy từ tủ trung tâm báo cháy tại các điểm (cây xăng, chung cư, chợ, tòa nhà, trung tâm thương mại, văn phòng làm việc...). Từ đó báo động tại chỗ, gửi cảnh báo đến trung tâm quản lý thông qua đường truyền GPRS/SMS.</p>
          <div className="info-card">
            <div>
              <h3>Thiết bị truyền tin báo cháy Gsafe G6</h3><div className="model">Model: G6</div>
              <div className="body">
                <h5>Chức năng chính</h5>
                <ul><li>Truyền tin khi có sự cố cháy, trạng thái lỗi tủ trung tâm, tín hiệu từ nút nhấn khẩn cấp và sự cố từ thiết bị.</li><li>Gửi thông tin sự cố về hệ thống giám sát, ứng dụng người dùng và gọi điện tới các số đã đăng ký.</li><li>Tương thích với hầu hết các loại tủ báo cháy trung tâm trên thị trường.</li></ul>
                <h5>Tính năng nổi bật</h5>
                <ul><li>Giám sát 05 tín hiệu đầu vào (nguồn, báo cháy, báo lỗi, tín hiệu nút nhấn khẩn cấp, đầu vào giám sát tín hiệu khác)</li><li>2 module truyền tin độc lập: 4G và Ethernet.</li><li>Giám sát trạng thái thiết bị: nhiệt độ, nguồn, pin.</li></ul>
                <h5>Thông số kỹ thuật chính</h5>
                <ul><li>Nguồn dự phòng: pin 3.7V – 5000mAh</li><li>Kích thước: 100 × 105 × 30 mm.</li><li>Trọng lượng: 300g.</li></ul>
              </div>
              <div className="pr">5,000,000 VND<small>Giá chưa bao gồm VAT</small></div>
            </div><img src="https://admin.gsafe.com.vn/storage/products/01KX7X2BXEVEHAS7Y70X76C0J6.jpg" alt="G6" />
          </div>
        </div>
      </section>
      <img src="https://gsafe.com.vn/_next/static/media/system_operations.401qypijadio1.webp" alt="Cách thức hoạt động của hệ thống" style={{ width: '100%', height: 'auto' }} />
      <ServiceSection icons={icons} />
      <FaqSection faqs={faqs} />
      <section className="sp" style={{ paddingTop: 0 }}>
        <div className="container"><h2 className="sec-title ">Các dịch vụ <span>liên quan</span></h2><div className="pk-grid" style={{ marginTop: 30 }}><PackageCards packages={packages} icons={icons} /></div></div>
      </section>
    </>
  );
}
