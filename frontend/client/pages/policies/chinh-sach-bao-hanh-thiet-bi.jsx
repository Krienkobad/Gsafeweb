import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachBaoHanhThietBi({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />01 thg 10, 2025</div>
    <h1>CHÍNH SÁCH BẢO HÀNH THIẾT BỊ</h1>
  </div>
</div>
<div className="container doc">
  <h2>1. Thời gian, hình thức, địa điểm bảo hành</h2>
  <table>
    <thead>
      <tr>
        <th>STT</th>
        <th>Thiết bị/Linh kiện</th>
        <th>Thời gian bảo hành</th>
        <th>Hình thức bảo hành</th>
        <th>Địa điểm bảo hành</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>1</td>
        <td>Thiết bị G6</td>
        <td rowSpan="5">24 tháng kể từ ngày kích hoạt thiết bị</td>
        <td rowSpan="5">Miễn phí đổi thiết bị/linh kiện mới (lỗi thiết bị/linh kiện nào đổi thiết bị đó)</td>
        <td rowSpan="5">Bảo hành tại địa chỉ lắp đặt của thiết bị theo hợp đồng.</td>
      </tr>
      <tr>
        <td>2</td>
        <td>Anten</td>
      </tr>
      <tr>
        <td>3</td>
        <td>Adapter</td>
      </tr>
      <tr>
        <td>4</td>
        <td>Bộ nút nhấn khẩn cấp</td>
      </tr>
      <tr>
        <td>5</td>
        <td>Bộ relay trung gian</td>
      </tr>
    </tbody>
  </table>
  <h2>2. Các trường hợp không thuộc diện bảo hành</h2>
  <ul>
    <li>Tem số S/N không rõ hoặc bị thay đổi không đúng với sản phẩm.</li>
    <li>Thiết bị không có tem niêm phong của nhà sản xuất hoặc tem đã bị sửa đổi, rách, bong tróc, thay đổi;</li>
    <li>Thiết bị đã được tự ý sửa chữa không qua Trung tâm bảo hành của GEIC;</li>
    <li>Thiết bị bị lỗi do nguyên nhân bất khả kháng (bao gồm nhưng không giới hạn bởi lũ lụt, hỏa hoạn, sét đánh, nguồn điện không bình thường, sai điện áp quy định, …);</li>
    <li>Thiết bị hỏng do lắp đặt, dùng điện áp không đúng, sử dụng không theo chỉ dẫn, hướng dẫn của GEIC;</li>
    <li>Thiết bị bị lỗi do bị rơi, va đập, bảo quản sai quy cách, côn trùng xâm nhập, sản phẩm bị mốc, bị hoen rỉ, ẩm ướt, bị biến dạng, …</li>
    <li>Thiết bị bị hỏng do cháy nổ bởi các tác nhân bên ngoài;</li>
    <li>Các thiết bị không thuộc diện bảo hành như nêu tại Mục 1 trên đây.</li>
  </ul>
</div>
    </>
  );
}
