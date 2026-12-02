import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function DieuKhoanChamDutHopDong({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>Điều khoản chấm dứt hợp đồng</h1>
  </div>
</div>
<div className="container doc">
  <h3>1. Các trường hợp chấm dứt hợp đồng:</h3>
  <p>- GEIC và khách hàng thỏa thuận chấm dứt hợp đồng.</p>
  <p>- Khách hàng không thanh toán cho GEIC theo quy định.</p>
  <p>- Một trong các bên phá sản hoặc giải thể. Trong trường hợp này, việc chấm dứt hiệu lực của hợp đồng theo thoả thuận của hai bên và/hoặc sẽ tuân theo các quy định pháp luật khác có liên quan.</p>
  <p>- Một trong các bên nhận được yêu cầu dừng hoạt động từ cơ quan nhà nước có thẩm quyền hoặc xảy ra trường hợp bất khả kháng không thể tiếp tục thực hiện hợp đồng.</p>
  <h3>2. Trường hợp GEIC chấm dứt hợp đồng:</h3>
  <p>- Bước 1: GEIC gửi thông báo chấm dứt hợp đồng qua email cho khách hàng.</p>
  <p>- Bước 2: Khách hàng phản hồi xác nhận chấm dứt hợp đồng cho GEIC.</p>
  <p>- Bước 3: Hai bên ký biên bản thanh lý hợp đồng.</p>
  <h3>3. Trường hợp khách hàng chấm dứt hợp đồng:</h3>
  <p>- Bước 1: Khách hàng gửi yêu cầu chấm dứt hợp đồng qua email hoặc hotline của GEIC.</p>
  <p>- Bước 2: GEIC sẽ tiến hành kiểm tra và xác minh yêu cầu của khách hàng.</p>
  <p>- Bước 3: GEIC gửi thông báo xác nhận yêu cầu chấm dứt hợp đồng của khách hàng.</p>
  <p>- Bước 4: Hai bên ký biên bản thanh lý hợp đồng.</p>
  <h3>4. Trong mọi trường hợp chấm dứt hợp đồng trước thời hạn GEIC sẽ không hoàn trả phí dịch vụ mà khách hàng đã thanh toán.</h3>
  <h3>5. Thời điểm hợp đồng chấm dứt hiệu lực:</h3>
  <p>Kể từ ngày GEIC và khách hàng ký biên bản thanh lý hợp đồng.</p>
  <h3>6. Kênh thông tin gửi thông báo chấm dứt hợp đồng:</h3>
  <ul>
    <li>Email: kinhdoanh@gsafe.com.vn</li>
    <li>Hotline: 19002114</li>
  </ul>
</div>
    </>
  );
}
