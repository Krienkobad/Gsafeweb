import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function ChinhSachThanhToan({ icons }) {
  return (
    <>
<div className="doc-head pol">
  <div className="container">
    <div className="date"><Icon icons={icons} name="cal" />30 thg 09, 2025</div>
    <h1>CHÍNH SÁCH THANH TOÁN</h1>
  </div>
</div>
<div className="container doc">
  <h2>Điều kiện thanh toán</h2>
  <p>Thanh toán toàn bộ giá trị hợp đồng trong vòng 15 ngày kể từ ngày nghiệm thu, bàn giao thiết bị và xuất hóa đơn</p>
  <h2>Phương thức thanh toán</h2>
  <ul>
    <li>Bước 1: Tại màn hình thanh toán đơn hàng, sau khi kiểm tra thông tin đơn hàng và điền thông tin xuất hóa đơn, Quý khách tích chọn “Tôi đã đọc và đồng ý với Điều khoản sử dụng dịch vụ” và ấn vào nút “Hoàn thành”.</li>
    <li>Bước 2: Quý khách vào email đã đăng ký, kiểm tra email thông tin thanh toán đơn hàng và lựa chọn quét mã QR hoặc chuyển khoản đến tài khoản định danh VA.</li>
    <li>Bước 3: Sau khi hoàn thành thanh toán, Quý khách sẽ nhận được email xác nhận thanh toán từ GEIC.</li>
  </ul>
  <p>(*) GEIC sử dụng Dịch vụ hỗ trợ thu hộ qua Tài khoản định danh VA của Trung tâm Dịch vụ chuyển đổi số - Chi nhánh Tổng Công ty Công nghệ - Viễn thông Toàn Cầu (GTELPAY) theo giấy phép hoạt động cung ứng dịch vụ trung gian thanh toán số 41/GP-NHNN ngày 29/08/2023 của Ngân hàng Nhà nước Việt Nam.</p>
  <ul>
    <li>Mã QR: là mã QR chứa thông tin của mỗi đơn hàng của GEIC, được thay đổi theo thông tin của từng đơn hàng.</li>
    <li>Tài khoản định danh VA: là tài khoản do Ngân hàng Thương mại Cổ phần Đầu tư và Phát triển Việt Nam (BIDV) cấp, thuộc quyền quản lý của GTELPAY. Tài khoản định danh được tạo ra theo yêu cầu của GEIC. Đối với Dịch vụ hỗ trợ thu hộ, Tài khoản định danh được tạo ra để gắn với thông tin khoản phải thu mà Khách hàng cần thanh toán khi phát sinh giao dịch thanh toán cho các loại Hàng hóa/dịch vụ và các khoản phải nộp cho GEIC.</li>
  </ul>
  <h2>Nguyên tắc lưu trữ thông tin về các giao dịch:</h2>
  <p>GEIC tuân thủ nguyên tắc Lưu trữ thông tin về các giao dịch được thực hiện qua website theo quy định của pháp luật bao gồm:</p>
  <p>1. Chứng từ giao dịch: đơn hàng, hóa đơn điện tử,…</p>
  <p>2. Sổ sách kế toán.</p>
  <p>3. Hồ sơ kèm: hợp đồng điện tử, thông tin thanh toán, xác nhận giao dịch…</p>
</div>
    </>
  );
}
