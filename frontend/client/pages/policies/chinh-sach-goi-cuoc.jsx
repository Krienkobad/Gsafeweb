import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachGoiCuoc({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>Chính sách gói cước</h1>
  </div>
</div>
<div className="container doc">
  <h2>Chính sách chuyển nhượng gói cước</h2>
  <p>Điều kiện chuyển nhượng gói cước:</p>
  <ul>
    <li>Gói cước không bị nợ cước, không có tranh chấp và không vi phạm các điều khoản của hợp đồng hiện hành.</li>
    <li>Việc chuyển nhượng phải giữ nguyên vị trí lắp đặt thiết bị ban đầu.</li>
    <li>Bên nhận chuyển nhượng và bên chuyển nhượng phải thuộc cùng nhóm đối tượng sử dụng dịch vụ (cơ sở giáo dục, y tế công lập hoặc doanh nghiệp/ tổ chức thông thường).</li>
  </ul>
  <p>Hồ sơ chuyển nhượng:</p>
  <ul>
    <li>Hợp đồng chuyển nhượng.</li>
    <li>Văn bản đề nghị chuyển nhượng và nhận chuyển nhượng có xác nhận của GEIC.</li>
  </ul>
  <p>Phí chuyển nhượng gói cước: Không áp dụng.</p>
  <h2>Chính sách thay đổi gói cước</h2>
  <ul>
    <li>Điều kiện thay đổi gói cước: Khách hàng có thể thực hiện yêu cầu thay đổi gói cước. Tuy nhiên, việc thay đổi gói cước chỉ có hiệu lực sau khi kết thúc chu kỳ sử dụng của gói cước hiện tại.</li>
    <li>Thời điểm áp dụng gói cước mới: Gói cước mới sẽ được áp dụng từ ngày bắt đầu của chu kỳ kế tiếp sau khi yêu cầu thay đổi gói cước được GEIC xác nhận.</li>
    <li>Thời hạn yêu cầu thay đổi gói cước: Khách hàng cần gửi yêu cầu thay đổi gói cước tối thiểu 30 ngày trước khi chu kỳ hiện tại kết thúc.</li>
    <li>Phí thay đổi gói cước: Không áp dụng.</li>
  </ul>
</div>
    </>
  );
}
