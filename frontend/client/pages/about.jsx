import React from 'react';
import Icon from '../components/Icon.jsx';

export default function AboutPage({ icons }) {
  return (
    <>
      <div className="doc-head pol">
        <div className="container">
          <div className="date"><Icon icons={icons} name="cal" />26 / 10 / 2026</div>
          <h1>Kiến tạo công nghệ vì an toàn và tương lai bền vững</h1>
        </div>
      </div>
      <div className="container"><img className="about-img" src="https://gsafe.com.vn/imgs/about.png" alt="" /></div>
      <section className="sp" style={{ paddingBottom: 0 }}>
        <div className="container">
          <h2 className="sec-title">GSafe <span>ra đời như thế nào?</span></h2>
          <div className="doc" style={{ paddingBottom: 0 }}>
            <p>Được thành lập từ năm 2018, <b>Công ty Cổ phần Thiết bị Công nghiệp GTINX GEIC</b> hướng đến phát triển các giải pháp công nghệ phục vụ đời sống, tập trung vào các lĩnh vực cảnh báo cháy nổ, giám sát an ninh, truyền tin và kết nối dữ liệu trong các tình huống khẩn cấp. Thông qua việc nghiên cứu, ứng dụng và triển khai các giải pháp khoa học - công nghệ, GTINX GEIC không ngừng nâng cao khả năng phát hiện, cảnh báo và hỗ trợ xử lý kịp thời các tình huống phát sinh, góp phần bảo vệ con người, tài sản và cộng đồng.</p>
            <p>Là đơn vị thành viên của Tổng Công ty Công nghệ Công nghiệp GTINX (tiền thân là Tổng Công ty Công nghệ - Viễn thông Toàn cầu GTEL) trực thuộc Bộ Công an, GTINX GEIC phát huy năng lực công nghệ và kinh nghiệm triển khai thực tiễn để cung cấp các giải pháp có tính ứng dụng cao, hỗ trợ công tác chỉ huy, điều hành và bảo đảm an ninh, an toàn tại các địa phương. Với định hướng phát triển bền vững, GTINX GEIC tiếp tục đổi mới công nghệ, mở rộng khả năng kết nối và hoàn thiện hệ sinh thái giải pháp, hướng tới xây dựng môi trường sống an toàn, thông minh và chủ động hơn.</p>
          </div>
        </div>
      </section>
      <div className="contact-band">
        <div className="container g">
          <div className="c"><Icon icons={icons} name="mail" />
            <div><small>Email</small>kinhdoanh@gsafe.com.vn</div>
          </div>
          <div className="c"><Icon icons={icons} name="phone" />
            <div><small>Hotline</small>19002114</div>
          </div>
          <div className="c full"><Icon icons={icons} name="pin" />
            <div><small>Địa chỉ</small>Trụ sở: Số 52 Lê Đại Hành, Phường Hai Bà Trưng, Thành phố Hà Nội.<br />VPĐD miền Nam: Tầng 4, Tòa nhà Gtel, Số 385C Nguyễn Trãi, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh.<br />Nhà máy sản xuất: Lô CN1-06B-1&amp;2, Khu Công nghiệp Công nghệ cao 1, Khu Công nghệ cao Hòa Lạc, Xã Hòa Lạc, Hà Nội.</div>
          </div>
        </div>
      </div>
    </>
  );
}
