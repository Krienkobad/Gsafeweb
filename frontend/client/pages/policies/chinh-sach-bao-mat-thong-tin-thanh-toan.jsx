import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachBaoMatThongTinThanhToan({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>Chính sách bảo mật thông tin thanh toán</h1>
  </div>
</div>
<div className="container doc">
  <p>GEIC cam kết: Hệ thống thanh toán trực tuyến qua website của GEIC được cung cấp bởi các đối tác cung ứng dịch vụ thanh toán hợp pháp, được cấp phép theo quy định của pháp luật (sau đây gọi tắt là “Đối tác”) và đáp ứng những quy định về bảo mật thông tin theo quy định của pháp luật.</p>
  <p>Trường hợp Khách hàng đồng ý sử dụng kênh thanh toán của Đối tác, Khách hàng đồng ý tuân thủ theo các tiêu chuẩn bảo mật của Đối tác. Đồng thời, đồng ý để GEIC cung cấp cho Đối tác các thông tin đã thu thập từ khách hàng phù hợp với yêu cầu thanh toán đơn hàng, bao gồm nhưng không giới hạn: Mã đơn hàng, giá trị đơn hàng, thời gian/thời điểm thực hiện thanh toán, Mã tham chiếu đến giao dịch của Đối tác.</p>
</div>
    </>
  );
}
