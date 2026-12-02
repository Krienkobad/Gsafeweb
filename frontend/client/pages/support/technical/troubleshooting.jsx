import React from 'react';
import { SupportHero, SupportIntro, SupportSidebar } from '../../../components/SupportComponents.jsx';

export default function TroubleshootingPage({ icons, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="kỹ thuật" />
          <div className="sup-wrap">
            <SupportSidebar section="technical" current="troubleshooting" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Xử lý sự cố</h4>
              <div className="sup-item">
                <h5>BÁO CÁO LỖ HỔNG BẢO MẬT</h5>
                <p>Nếu bạn là nhà nghiên cứu bảo mật và tin rằng bạn đã tìm thấy lỗ hổng bảo mật trên các dòng sản phẩm của chúng tôi, chúng tôi khuyến khích bạn báo cáo cho chúng tôi. Vui lòng liên hệ với chúng tôi thông qua thông tin dưới đây để báo cáo lỗ hổng bảo mật hoặc mối quan ngại bảo mật khác.</p>
                <ul>
                  <li>Tên đầu mối tiếp nhận: Phòng Công nghệ thông tin</li>
                  <li>Số điện thoại đầu mối: 024 71085114</li>
                  <li>Địa chỉ email đầu mối: cntt@geic.vn</li>
                </ul>
                <p>Thời gian phản hồi:</p>
                <ul>
                  <li>Trong vòng hai ngày làm việc, chuyên viên từ đội ngũ phát triển sản phẩm sẽ xác nhận đã nhận được báo cáo về lỗ hổng bảo mật và bắt đầu đánh giá vấn đề.</li>
                  <li>Trong vòng bảy ngày làm việc, đội ngũ phát triển sản phẩm sẽ phân tích vấn đề và đưa ra kết luận. Nếu cần, chúng tôi sẽ liên lạc với người báo cáo để xác nhận chi tiết và yêu cầu hỗ trợ.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
