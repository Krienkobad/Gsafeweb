import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function CareerDetail({ icons, jobs, jobId }) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job) throw new Error(`Không tìm thấy tin tuyển dụng: ${jobId}`);

  return (
    <article className="career-detail">
      <header className="career-detail-hero">
        <div className="container">
          <div className="career-detail-date"><Icon icons={icons} name="cal" />Ngày hết hạn: {job.deadline}</div>
          <h1>{job.title}</h1>
        </div>
      </header>
      <div className="career-detail-content">
        {job.sections.map((section) => (
          <section className="career-detail-section" key={section.title}>
            <h2><Icon icons={icons} name={section.icon} />{section.title}</h2>
            <ul>{section.items.map((item, index) => <li key={`${section.title}-${index}`}>{item}</li>)}</ul>
          </section>
        ))}
        {job.application && (
          <section className="career-detail-section">
            <h2><Icon icons={icons} name="mail" />Phương thức ứng tuyển</h2>
            <div className="career-application">
              <p>Địa điểm làm việc: Tầng 9, Tòa nhà Gelex Tower, 52 Lê Đại Hành, Phường Hai Bà Trưng, Hà Nội.</p>
              <p>Ứng viên gửi email về: <a href="mailto:tuyendung@geic.vn">tuyendung@geic.vn</a></p>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
