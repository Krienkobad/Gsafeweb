import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function Index({ icons }) {
  return (
    <>
<div className="hero-news">
  <h1>Luật và nghị đinh</h1>
  <p>Tổng hợp các văn bản pháp luật, quy chuẩn kỹ thuật và hướng dẫn tuân thủ trong lĩnh vực PCCC và ATGT</p>
  <div className="search"><input placeholder="Tìm kiếm văn bản" /><Icon icons={icons} name="search" /></div>
</div>
<section className="sp">
  <div className="container">
    <div className="lgrid"><a className="lcard" href="/luat-nghi-dinh/1">
        <div className="ic"><Icon icons={icons} name="doc" /></div>
        <h4>Luật sửa đổi, bổ sung một số điều của Luật PCCC</h4>
        <div className="kv"><span><Icon icons={icons} name="cal" />Ngày hiệu lực</span>29/09/2025</div>
        <div className="kv"><span><Icon icons={icons} name="cal" />Ngày cập nhật</span>01/11/2025</div>
        <div className="kv"><span><Icon icons={icons} name="doc" />Cơ quan ban hành</span>Quốc hội</div><span className="xn">Xem ngay <Icon icons={icons} name="chev" /></span>
      </a><a className="lcard" href="/luat-nghi-dinh/2">
        <div className="ic"><Icon icons={icons} name="doc" /></div>
        <h4>Nghị định số 105/2025/NĐ-CP của Chính phủ: Quy định chi tiết một số điều và biện pháp thi hành Luật Phòng cháy, chữa cháy và cứu nạn, cứu hộ</h4>
        <p>Nghị định 105/2025/NĐ-CP quy định về việc lắp đặt, kết nối thiết bị truyền tin báo cháy cho các cơ sở thuộc Phụ lục I và một số hộ gia đình ở thành phố trực thuộc trung ương. Theo đó, các đối tượng này bắt buộc phải trang bị và kết nối thiết bị này với hệ thống Cơ sở dữ liệu Phòng cháy chữa cháy (PCCC) quốc gia.</p>
        <div className="kv"><span><Icon icons={icons} name="cal" />Ngày hiệu lực</span>01/07/2025</div>
        <div className="kv"><span><Icon icons={icons} name="cal" />Ngày cập nhật</span>01/11/2025</div>
        <div className="kv"><span><Icon icons={icons} name="doc" />Cơ quan ban hành</span>Nghị định Chính Phủ</div><span className="xn">Xem ngay <Icon icons={icons} name="chev" /></span>
      </a></div>
  </div>
</section>
    </>
  );
}
