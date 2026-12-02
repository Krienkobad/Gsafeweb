import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachGiaBan({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />30 thg 09, 2025</div>
    <h1>CHÍNH SÁCH GIÁ BÁN</h1>
  </div>
</div>
<div className="container doc">
  <h2>Bảng giá niêm yết</h2>
  <p>Công ty ban hành Bảng giá niêm yết thiết bị và gói cước (Bảng giá). Bảng giá do Tổng Giám đốc ký ban hành, được cập nhật bổ sung và điều chỉnh phù hợp với chính sách phát triển sản phẩm, chiến lược kinh doanh từng thời kỳ.</p>
  <h2>Giá sản phẩm mới hoặc đặc biệt</h2>
  <p>Đối với sản phẩm mới, sản phẩm đặc biệt chưa có trong bảng giá. Công ty công bố giá theo các báo giá tùy từng đơn hàng. Thẩm quyền ký báo giá do Tổng Giám đốc hoặc người được ủy quyền thực hiện.</p>
</div>
    </>
  );
}
