import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachKiemHangVaTraHang({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>Chính sách kiểm hàng và trả hàng</h1>
  </div>
</div>
<div className="container doc">
  <h3>1. Quy định kiểm hàng</h3>
  <p>- Quý khách được quyền mở sản phẩm kiểm tra để đảm bảo đơn hàng được đưa tới đúng chủng loại, số lượng như đã đặt hàng.</p>
  <p>- Sau khi kiểm tra đúng chủng loại, số lượng, Quý khách chấp thuận cho GEIC tiến hành lắp đặt sản phẩm.</p>
  <h3>2. Phạm vi kiểm tra hàng hóa</h3>
  <p>- Quý khách được kiểm tra ngoại quan, tem niêm phong, chủng loại, màu sắc, đối chiếu, so sánh các sản phẩm nhận được với sản phẩm đã đặt trên đơn hàng.</p>
  <h3>3. Xử lý các vấn đề phát sinh khi kiểm hàng</h3>
  <p>- Nếu sản phẩm sai chủng loại, thiếu phụ kiện, không đúng màu sắc, có dấu hiệu hư hỏng, vỡ, móp méo, hoặc không nguyên vẹn … vui lòng từ chối nhận hàng và yêu cầu nhân viên giao hàng, lắp đặt đổi sản phẩm khác.</p>
  <h3>4. Thời hạn đổi hàng hóa</h3>
  <p>- Khách hàng chỉ có thể yêu cầu đổi hàng trước khi nhân viên giao hàng, lắp đặt của GEIC lắp đặt thiết bị.</p>
  <h3>5. Phương thức đổi hàng</h3>
  <p>- Nhân viên giao hàng, lắp đặt của GEIC sẽ trực tiếp đổi hàng cho khách hàng mà không mất bất kỳ chi phí nào.</p>
  <h3>6. Trả hàng:</h3>
  <p>- Không áp dụng.</p>
  <h3>7. Các kênh thông tin tiếp nhận khiếu nại của khách hàng</h3>
  <ul>
    <li>Email: kinhdoanh@gsafe.com.vn</li>
    <li>Hotline: 19002114</li>
  </ul>
</div>
    </>
  );
}
