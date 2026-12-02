import React from 'react';
import Icon from '../../../components/Icon.jsx';
import { FaqSection } from '../../../components/FaqComponents.jsx';

const applications = [
  {
    icon: 'clock',
    title: 'Trong thời gian thực',
    items: [
      'Cảnh báo tức thì khi có phương tiện vượt vạch đường, đi sai làn đường',
      'Theo dõi hành vi người đi bộ tại khu vực nguy hiểm',
      'Hiển thị ngay tại trung tâm điều khiển để điều phối kịp thời',
      'Gửi dữ liệu trực tiếp về trung tâm để xử lý tức thì',
    ],
  },
  {
    icon: 'alert',
    title: 'Sau sự cố',
    items: [
      'Truy vết lại phương tiện vi phạm dựa vào đặc điểm hình ảnh: loại xe, màu sơn, hướng di chuyển',
      'Lọc dữ liệu thông minh theo thời gian, loại xe hoặc hành vi cụ thể',
      'Hỗ trợ xác minh, lập hồ sơ xử lý hoặc phục vụ điều tra',
    ],
  },
  {
    icon: 'box',
    title: 'Dữ liệu cho hoạch định',
    items: [
      'Phân tích lưu lượng xe theo khung giờ/ngày/tháng',
      'Đánh giá mức độ ùn tắc tại từng khung thời gian',
      'Hỗ trợ cơ quan chức năng điều chỉnh đèn tin hiệu, tổ chức lại giao thông',
      'Hỗ trợ để xuất điều chỉnh biển báo, đèn tin hiệu hoặc phương án tổ chức giao thông',
    ],
  },
];

const relatedProducts = [
  ['01K7P25TBDK2BNYTTFKTVFY23V.png', 'G-BU1191DP (B6)'],
  ['01K7P1WWMJ7K9V5Z6GE5SCQ3RW.png', 'G-BUR2191DP (B1)'],
  ['01K8QC75GY9TJH97D4HEK84NAT.png', 'G-PTZ1141A (B4)'],
  ['01K7P10SDDRJJ4XJDX06FHJF03.png', 'G-BU1141D (B7)'],
];

export default function CameraDetail({ icons, faqs }) {
  return (
    <>
      <div className="full-banner"><img src="https://admin.gsafe.com.vn/storage/01KBKJDM9V27N0ASW02Y0GXS5S.jpg" alt="" /></div>
      <section className="sp">
        <div className="container">
          <h2 className="sec-title ">Thông tin <span>thiết bị</span></h2>
          <p className="lead">Camera Gsafe là dòng camera cố định tích hợp công nghệ xử lý ảnh thông minh, được thiết kế chuyên biệt để giám sát và phân tích giao thông tại các nút giao, khu vực trọng điểm hoặc khu vực cấm. Thiết bị không chỉ ghi hình, mà còn phân loại, đo đếm và đánh giá lưu lượng phương tiện theo thời gian thực</p>
          <div className="info-card"><div><h3>G-BU2191DP (B5)</h3><div className="model">Model: Camera Gsafe</div><div className="body"><ul>
            <li>G-BU2191DP là camera cố định đa năng, được tối ưu để vận hành 24/7 tại các điểm giao thông trọng yếu.</li>
            <li>Thiết bị tích hợp khả năng ghi hình sắc nét và nhận diện biển số liên tục trong điều kiện thực tế. Bên cạnh đó, camera hỗ trợ phân tích hành vi, phân loại phương tiện và trích xuất dữ liệu giao thông theo thời gian thực, phục vụ công tác điều phối và lập kế hoạch hạ tầng.</li>
            <li>Độ phân giải: 9MP CMOS Zoom quang học: 3X</li><li>Tầm hồng ngoại: 50m</li><li>Nhận diện biển số: ≥95% (ban ngày), ≥80% (ban đêm)</li><li>Phân tích nâng cao: Phân loại xe, màu xe, hành vi di chuyển</li><li>Bộ nhớ: Thẻ nhớ 1TB, FTP/NAS/VMS</li><li>Chuẩn bảo vệ: IP66, IK08</li><li>Kết nối: RJ45 / TCP-IP / ONVIF</li><li>Nguồn cấp: DC24V / PoE</li>
          </ul></div></div><img src="https://admin.gsafe.com.vn/storage/products/01K7P32YW7TA5R9MET1VXMSMAX.png" alt="" /></div>
        </div>
      </section>
      <section className="sp" style={{ paddingTop: 0 }}>
        <div className="container"><h2 className="sec-title ">Ứng dụng <span>thực tiễn</span></h2><div className="apps3">
          {applications.map(({ icon, title, items }) => <div className="a" key={title}><Icon icons={icons} name={icon} /><h4>{title}</h4><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>)}
        </div></div>
      </section>
      <FaqSection faqs={faqs} />
      <section className="sp" style={{ paddingTop: 0 }}>
        <div className="container"><h2 className="sec-title ">Các sản phẩm <span>liên quan</span></h2><p className="sec-sub">Hãy để chúng tôi mang đến và những điều tốt đẹp nhất cho nhân dân bạn.</p><div className="pgrid">
          {relatedProducts.map(([image, name]) => <div className="pcard" key={name}><a href="#"><img src={`https://admin.gsafe.com.vn/storage/products/${image}`} alt="" /></a><div className="bd"><small>Camera Gsafe</small><b>{name}</b><div className="row"><a className="btn-sm wide" href="#">Đăng ký</a></div></div></div>)}
        </div></div>
      </section>
    </>
  );
}
