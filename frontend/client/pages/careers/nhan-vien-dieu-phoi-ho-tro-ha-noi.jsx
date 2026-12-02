import React from 'react';
import Icon from '../../components/Icon.jsx';

const requirements = [
  'Tốt nghiệp Đại Học, chuyên ngành kinh tế, kỹ thuật, quản trị kinh doanh hoặc các chuyên ngành đó liên quan tới mô tả công việc',
  'Các chứng chỉ liên quan đến nội dung công việc',
  'Kinh nghiệm 1 năm trở lên trong lĩnh vực kinh doanh bán hàng',
  'Kiến thức về sản phẩm thiết bị công nghiệp, dịch vụ công nghệ thông tin, viễn thông, các kiến thức cơ bản về kinh doanh',
  'Sử dụng thành thạo các phần mềm Office',
  'Giao tiếp Tiếng Anh cơ bản',
];

const benefits = [
  'Thời gian làm việc: Thứ 2 – thứ 6 và 2 thứ 7 cách tuần',
  'Thu nhập: theo thỏa thuận',
  'Cơ hội tham gia các dự án xây dựng hệ thống đại lý, phát triển nghề nghiệp trong lĩnh vực kinh doanh.',
  'Chế độ BHXH, nghỉ phép theo luật lao động.',
  'Phụ cấp: theo quy định công ty.',
  'Được tham gia đào tạo, nghiên cứu thị trường….',
];

export default function JobDetails({ icons }) {
  return (
    <>
      <div className="doc-head"><div className="container"><div className="date"><Icon icons={icons} name="cal" />Ngày hết hạn:</div><h1>Nhân Viên Điều Phối, Hỗ Trợ</h1></div></div>
      <div className="container job-sec" style={{ paddingBottom: 60 }}>
        <h3><Icon icons={icons} name="list" />Mô tả công việc</h3>
        <ul><li>Xác nhận đơn hàng, ký hợp đồng với khách hàng</li><li>Điều phối, giám sát việc thực hiện lắp đặt thiết bị của đại lý/ đối tác.</li><li>Thực hiện thu hồi công nợ khách hàng</li><li>Thực hiện đối soát thù lao: phí môi giới bán hàng, phí triển khai lắp đặt, bảo hành, bảo trì với đại lý/ đối tác.</li><li>Các công việc khác theo yêu cầu của Trưởng/ Phó phòng.</li></ul>
        <h3><Icon icons={icons} name="user" />Yêu cầu công việc</h3><ul>{requirements.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3><Icon icons={icons} name="gift" />Quyền lợi</h3><ul>{benefits.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3><Icon icons={icons} name="mail" />Phương thức ứng tuyển</h3><ul><li>Địa điểm làm việc: Tầng 9, Tòa nhà Gelex Tower, 52 Lê Đại Hành, Phường Hai Bà Trưng, Hà Nội, Hai Bà Trưng</li><li>Ứng viên gửi email về: tuyendung@geic.vn</li></ul>
      </div>
    </>
  );
}
