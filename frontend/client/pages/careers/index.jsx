import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function Careers({ icons, jobs }) {
  return (
    <>
      <div className="hero-news">
        <h1>Tuyển dụng</h1>
        <p>Tìm hiểu cách sử dụng và bảo trì hệ thống GSafe hiệu quả nhất</p>
        <div className="search"><input placeholder="Tìm kiếm công việc" /><Icon icons={icons} name="search" /></div>
      </div>
      <section className="sp"><div className="container"><div className="jobs"><table>
        <thead><tr><th>VỊ TRÍ TUYỂN DỤNG</th><th>KINH NGHIỆM</th><th>THU NHẬP</th><th>ĐỊA ĐIỂM</th><th>NGÀY HẾT HẠN</th></tr></thead>
        <tbody>{jobs.map((job) => (
          <tr
            key={job.id}
            className="job-row"
            onClick={(event) => {
              if (event.target.closest('a[href]')) return;
              event.currentTarget.querySelector('a[href]')?.click();
            }}
          >
            <td><a href={job.href}>{job.title}</a></td>
            <td>{job.experience}</td>
            <td>{job.salary}</td>
            <td>{job.location}</td>
            <td>{job.deadline}</td>
          </tr>
        ))}</tbody>
      </table></div></div></section>
    </>
  );
}
