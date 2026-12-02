import React from 'react';
import { PackageCards, PackageNote } from '../components/ProductComponents.jsx';

export default function Home({ icons, faqs, packages, press, partners }) {
  return (
    <>
      <section className="hero" id="hero">
        <div className="track">
          <img src="/images/img-04-aeca6fdc96.jpg" alt="Banner 1" />
          <img src="/images/img-05-83abb52619.jpg" alt="Banner 2" />
          <img src="/images/img-06-727e17af75.jpg" alt="Banner 3" />
        </div>
        <button className="arrow prev" aria-label="Trước">
          <svg viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button className="arrow next" aria-label="Sau">
          <svg viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg>
        </button>
        <div className="dots"></div>
      </section>

      <section className="packages">
        <div className="container">
          <h2 className="sec-title">Gói cước <span>GSafe</span></h2>
          <p className="sec-sub">Chọn gói cước phù hợp với nhu cầu của bạn</p>
          <div className="pk-grid" id="pkGrid">
            <PackageCards packages={packages} icons={icons} />
          </div>
          <PackageNote />
        </div>
      </section>

      <section className="solution">
        <div className="container">
          <h2 className="sec-title">GSafe - <span>Giải pháp thông minh</span></h2>
          <p className="sec-sub">Hệ thống cảnh báo cháy nổ tự động, truyền tin tức thời, bảo vệ toàn diện</p>
          <div className="proc">
            <h3>Quy trình hoạt động của GSafe</h3>
            <div className="steps">
              <div className="step s1"><span className="num">1</span><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 3c.5 3 3 4.6 4.5 7A6.5 6.5 0 1 1 5.6 13c.4-2 1.6-3.3 2.4-4 .1 1.6.8 2.7 1.8 3.3C9.6 8.4 10.6 5.2 12 3z" /><path d="M12 20a3 3 0 0 1-3-3c0-1.6 1.4-2.6 2-4 .9 1 4 2.3 4 4a3 3 0 0 1-3 3z" /></svg></div><h4>Phát hiện sự cố</h4><p>Thiết bị truyền tin tiếp nhận tín hiệu cảnh báo từ tủ báo cháy tại cơ sở, công trình.</p></div>
              <div className="step s2"><span className="num">2</span><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="11" r="2" /><path d="M12 13v8M8.5 7.5a5 5 0 0 0 0 7M15.5 7.5a5 5 0 0 1 0 7M5.6 4.6a9 9 0 0 0 0 12.8M18.4 4.6a9 9 0 0 1 0 12.8" /></svg></div><h4>Truyền tín hiệu</h4><p>Hệ thống GSafe tự động truyền tín hiệu đến trung tâm giám sát của GEIC và trung tâm thông tin chỉ huy của lực lượng cảnh sát PCCC&amp;CNCH.</p></div>
              <div className="step s3"><span className="num">3</span><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM10 20a2 2 0 0 0 4 0M3.5 7.5A9 9 0 0 1 6 4M20.5 7.5A9 9 0 0 0 18 4" /></svg></div><h4>Cảnh báo</h4><p>Cảnh báo tự động đến chủ cơ sở hoặc người phụ trách bằng Autocall, Appmobile.</p></div>
              <div className="step s4"><span className="num">4</span><div className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="8" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /><path d="M12 8.5c1 1.4 2 2.3 2 3.6a2 2 0 0 1-4 0c0-1.3 1-2.2 2-3.6z" /></svg></div><h4>Xử lý nghiệp vụ</h4><p>Hỗ trợ lực lượng cảnh sát PCCC xử lý nghiệp vụ chính xác, kịp thời.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="service">
        <h2 className="sec-title">Dịch vụ cảnh báo cháy nhanh <span>GSafe</span></h2>
        <div className="svc" id="svc">
          <div className="viewport"><div className="strip"></div></div>
          <button className="arrow prev" aria-label="Trước"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m15 18-6-6 6-6" /></svg></button>
          <button className="arrow next" aria-label="Sau"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m9 18 6-6-6-6" /></svg></button>
        </div>
      </section>

      <section className="press">
        <div className="container">
          <h2 className="sec-title">Báo chí và <span>Bộ Công an nói về chúng tôi</span></h2>
          <div className="pr-grid" id="prGrid">
            {press.map((item) => (
              <a className="pr" href="#" key={item.title}>
                <img className="cv" src={item.cover} alt="" />
                <div className="bd"><h4>{item.title}</h4><img className="src" src={item.source} alt="" /></div>
              </a>
            ))}
          </div>
          <div className="more"><a href="/tin-tuc">Xem tất cả <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg></a></div>
        </div>
      </section>

      <section className="partners">
        <div className="container">
          <h2 className="sec-title">Đối tác <span>tin cậy</span></h2>
          <div className="pt-view"><div className="pt-strip" id="ptStrip">
            {[...partners, ...partners].map((partner, index) => (
              <div className="pt" key={`${partner.name}-${index}`}>
                <img src={partner.logo} alt={partner.name} /><b>{partner.name}</b><span>{partner.field}</span>
              </div>
            ))}
          </div></div>
          <div className="dots" id="ptDots"></div>
        </div>
      </section>

      <section className="news">
        <div className="container">
          <h2 className="sec-title">Tin tức <span>&amp; Sự kiện</span></h2>
          <p className="sec-sub">Cập nhật những thông tin mới nhất về công nghệ PCCC và hoạt động của GSafe</p>
          <div className="nw-top">
            <a className="nw-big" href="#"><div className="bd"><h3>Thông báo thay đổi nhận diện thương hiệu GEIC và Gsafe</h3><p>Kể từ ngày 13/10/2026, Công ty Cổ phần Thiết bị Công nghiệp GEIC chính thức áp dụng hệ thống nhận diện thương hiệu mới đối với GEIC và GSafe, đồng bộ với hệ thống nhận diện của Tổng công ty Công nghệ Công nghiệp Toàn cầu (GTINX), phù hợp với định hướng phát triển trong giai đoạn mới.</p><span className="x">Xem ngay</span></div></a>
            <div className="nw-side">
              <a className="nw-card" href="#"><img src="https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4YQSC76D3Q21M4J8DRAREP2.png" alt="" /><div className="bd"><h4>Vì sao con người thường phản ứng chậm khi nghe chuông báo cháy?</h4><p>Chuông báo cháy vang lên, nhưng thay vì lập tức tìm lối thoát, một số người vẫn tiếp tục công việc, quan sát xung quanh hoặc chờ thông báo xác nhận. Đáng chú ý, sự chậm trễ này có thể xảy ra ngay</p><span className="xn">Xem ngay <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg></span></div></a>
              <a className="nw-card" href="/news/quan-an-nho-can-nhung-thiet-bi-pccc-nao"><img src="https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WPWDDW5HQPD6BEV8Y9PAZ0.png" alt="" /><div className="bd"><h4>Quán ăn nhỏ cần những thiết bị PCCC nào?</h4><p>Một quán ăn chỉ có vài bộ bàn ghế, một khu bếp và vài nhân viên vẫn có thể đối mặt với nguy cơ cháy đáng kể. Dầu mỡ tích tụ, bếp gas, bình gas, ổ cắm điện và các thiết bị hoạt động liên tục đều có thể trở thành nguồn gây</p><span className="xn">Xem ngay <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg></span></div></a>
            </div>
          </div>
          <div className="nw-bot">
            <a className="nw-row" href="#"><img src="https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4WV66SX25RQNPGENYQ357YQ.png" alt="" /><div className="bd"><h4>Công nghệ LoRa trong báo cháy không dây là gì? Vì sao LoRa phù hợp với hệ thống báo cháy không dây?</h4><p>Trong các hệ thống báo cháy không dây, công nghệ truyền tín hiệu đóng vai trò quan trọng trong việc</p><span className="xn">Xem ngay <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg></span></div></a>
            <a className="nw-row" href="#"><img src="https://admin.gsafe.com.vn/storage/blogs/cover_images/01M4F8T3BCK2NH9G31PHWTPRJN.jpg" alt="" /><div className="bd"><h4>GTINX và Thales chia sẻ giải pháp công nghệ lưỡng dụng, bảo vệ hạ tầng đường sắt trọng yếu tại VRT&amp;CON’2026</h4><p>Ngày 08/10/2026, tại Trung tâm Triển lãm Việt Nam (VEC), Hà Nội, Tổng công ty Công nghệ Công nghiệp Toàn cầu</p><span className="xn">Xem ngay <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg></span></div></a>
          </div>
          <div className="more"><a href="/tin-tuc">Xem tất cả <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6" /></svg></a></div>
        </div>
      </section>
    </>
  );
}
