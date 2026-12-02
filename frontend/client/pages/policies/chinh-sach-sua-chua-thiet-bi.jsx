import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachSuaChuaThietBi({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>Chính sách sửa chữa thiết bị</h1>
  </div>
</div>
<div className="container doc">
  <h2>Chính sách sửa chữa</h2>
  <ul>
    <li>Các sản phẩm không thuộc diện bảo hành hoặc hết hạn bảo hành sẽ được áp dụng chính sách sửa chữa có thu phí.</li>
    <li>Mức phí sửa chữa sẽ được tính dựa trên mức độ hỏng hóc của thiết bị và được GEIC báo giá cụ thể cho từng trường hợp.</li>
    <li>Chi phí sửa chữa: Khách hàng chịu trách nhiệm thanh toán cho GEIC.</li>
  </ul>
</div>
    </>
  );
}
