import React from 'react';
import Icon from '../../components/Icon.jsx';

const sections = [
  {
    title: 'Mô tả công việc',
    icon: 'list',
    items: [
      <>Hiểu rõ và nắm vững nguyên lý hoạt động của các hệ thống truyền tin <strong>báo cháy, tủ báo cháy, camera giám sát</strong>.</>,
      <>Thực hiện <strong>đào tạo, hướng dẫn sử dụng hệ thống</strong> cho đại lý triển khai khách hàng.</>,
      <><strong>Hỗ trợ kỹ thuật</strong> trong quá trình vận hành hệ thống cho đại lý và khách hàng.</>,
      <><strong>Khắc phục sự cố</strong> phát sinh trong quá trình vận hành, đảm bảo hệ thống hoạt động ổn định.</>,
      <>Tham gia hỗ trợ khảo sát hệ thống khi cần thiết.</>,
    ],
  },
  {
    title: 'Yêu cầu công việc',
    icon: 'user',
    items: [
      'Nam, tuổi từ 22–35.',
      'Tốt nghiệp Trung cấp, Cao đẳng hoặc Đại học chuyên ngành Điện – Điện tử, CNTT, Viễn thông hoặc liên quan.',
      <>Ưu tiên ứng viên <strong>có kinh nghiệm thực tế</strong> về hệ thống báo cháy và camera.</>,
      'Kỹ năng giao tiếp và đào tạo tốt.',
      'Tinh thần trách nhiệm cao, sẵn sàng đi công tác khi có lệnh điều động.',
    ],
  },
  {
    title: 'Quyền lợi',
    icon: 'gift',
    items: [
      'Thu nhập cạnh tranh, thỏa thuận theo năng lực.',
      <>Được <strong>đào tạo chuyên sâu</strong> về sản phẩm công ty và kỹ năng mềm.</>,
      'Cơ hội phát triển nghề nghiệp và thăng tiến trong công ty.',
      'Các chế độ BHXH, BHYT, ngày nghỉ lễ theo quy định của Nhà nước.',
      'Môi trường làm việc năng động, chuyên nghiệp, hỗ trợ nhau cùng phát triển.',
    ],
  },
];

export default function CareerDetail({ icons }) {
  return (
    <article className="career-detail">
      <header className="career-detail-hero">
        <div className="container">
          <div className="career-detail-date"><Icon icons={icons} name="cal" />Ngày hết hạn:</div>
          <h1>Chuyên Viên Kĩ Thuật Vận Hành</h1>
        </div>
      </header>
      <div className="career-detail-content">
        {sections.map((section) => (
          <section className="career-detail-section" key={section.title}>
            <h2><Icon icons={icons} name={section.icon} />{section.title}</h2>
            <ul>{section.items.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </section>
        ))}
        <section className="career-detail-section">
          <h2><Icon icons={icons} name="mail" />Phương thức ứng tuyển</h2>
          <div className="career-application">
            <p>Địa điểm làm việc: Tầng 9, Tòa nhà Gelex Tower, 52 Lê Đại Hành, Phường Hai Bà Trưng, Hà Nội.</p>
            <p>Ứng viên gửi email về: <a href="mailto:tuyendung@geic.vn">tuyendung@geic.vn</a></p>
          </div>
        </section>
      </div>
    </article>
  );
}
