import React from 'react';
import Icon from '../../../components/Icon.jsx';
import { SupportHero, SupportIntro, SupportSidebar } from '../../../components/SupportComponents.jsx';

function YouTubeVideo({ videoId, title }) {
  return (
    <>
      <div className="vid">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?playsinline=1&rel=0`}
          title={title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        <a
          className="vid-mobile-link"
          href={`https://www.youtube.com/watch?v=${videoId}`}
          aria-label={`Xem ${title} trên YouTube`}
        >
          <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" loading="lazy" />
          <span aria-hidden="true">▶</span>
        </a>
      </div>
      <a
        className="vid-link"
        href={`https://www.youtube.com/watch?v=${videoId}`}
        aria-label={`Mở video ${title} trên YouTube`}
      >
        Mở trên YouTube
      </a>
    </>
  );
}

export default function InstallationGuidePage({ icons, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="kỹ thuật" />
          <div className="sup-wrap">
            <SupportSidebar section="technical" current="installation_guide" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Hướng dẫn cài đặt</h4>
              <div className="sup-item">
                <h5>Hướng dẫn sử dụng và lắp đặt thiết bị truyền tin báo cháy Gsafe - Model G6</h5>
                <p>Thiết bị truyền tin báo cháy G6 (sau đây gọi là thiết bị G6) là thiết bị truyền thông chuyên dụng</p>
                <p>trong hệ thống báo cháy, có chức năng chuyển tiếp các tín hiệu cảnh báo từ hiện trường tới Trung tâm giám sát.</p>
                <p>Thiết bị G6 được tích hợp với tủ báo cháy trung tâm (BCTT) nhằm thu thập và quản lý trạng thái</p>
                <p>hoạt động của hệ thống báo cháy tại cơ sở. Thiết bị có thể phát hiện và cảnh báo các sự kiện sau: tín hiệu báo cháy, cảnh báo lỗi từ tủ trung tâm, tín hiệu nút nhấn khẩn cấp và các cảnh báo lỗi của thiết bị.</p>
                <p>Khi nhận tín hiệu cảnh báo từ tủ BCTT, thiết bị G6 sẽ lập tức tiếp nhận và gửi dữ liệu tới hệ thống</p>
                <p>giám sát trung tâm. Hệ thống này sẽ tự động gửi thông báo qua cuộc gọi đến các số điện thoại đã được đăng ký và thông báo trên ứng dụng di động của người dùng. Đồng thời, toàn bộ thông tin về sự cố như loại cảnh báo, thời gian, vị trí sẽ được hiển thị tại Trung tâm giám sát để các đơn vị, lực lượng chức năng tiếp nhận và xử lý.</p>
                <p>Sản phẩm này tuân thủ, đáp ứng các yêu cầu của QCVN 117:2023/BTTTT, QCVN 86:2019/BTTTT trong điều kiện đo kiểm bình thường và điều kiện đo kiểm khắc nghiệt.</p>
                <p>Thiết bị này phù hợp với hầu hết các loại tủ báo cháy trung tâm.</p>
                <YouTubeVideo videoId="8QYnUNBqIws" title="Hướng dẫn lắp đặt thiết bị cảnh báo cháy nhanh GSafe G6" />
                <span className="file"><Icon icons={icons} name="file" /></span>
              </div>
              <div className="sup-item">
                <h5>Hướng dẫn sử dụng ứng dụng Gsafe Pro</h5>
                <p>GSafe Pro là ứng dụng quản lý và giám sát hệ thống truyền tin báo cháy GSafe, cho phép người dùng theo dõi trạng thái thiết bị theo thời gian thực và nhận cảnh báo ngay khi phát sinh sự cố. Thông qua ứng dụng, chủ cơ sở và người quản lý có thể nhận thông báo cháy tức thời, xác minh tín hiệu, kiểm tra tình trạng kết nối của thiết bị, đồng thời quản lý nhiều công trình trên cùng một nền tảng. Với giao diện trực quan và khả năng kết nối liên tục qua mạng 4G/Ethernet, GSafe Pro giúp nâng cao hiệu quả giám sát, rút ngắn thời gian phản ứng khi có sự cố và góp phần đảm bảo an toàn phòng cháy chữa cháy cho công trình</p>
                <p>Xem video:</p>
                <YouTubeVideo videoId="zye9-riFK5E" title="Hướng dẫn sử dụng ứng dụng GSafe Pro" />
                <span className="file"><Icon icons={icons} name="file" /></span>
              </div>
              <div className="sup-item">
                <h5>Tài liệu kỹ thuật thiết bị truyền tin báo cháy Gsafe</h5>
                <p>Thiết bị truyền tin báo cháy Model G6 do Công ty cổ phần Thiết bị công nghiệp GEIC nghiên cứu và chế tạo để làm nhiệm vụ là thiết bị truyền tin cảnh báo từ hiện trường tới trung tâm nhận cảnh báo trong hệ thống báo cháy.</p>
                <p>Sản phẩm này tuân thủ, đáp ứng các yêu cầu của QCVN 117:2023/BTTTT, QCVN 86:2019/BTTTT trong điều kiện đo kiểm bình thường và điều kiện đo kiểm khắc nghiệt.</p>
                <p>Thiết bị có khả năng tích hợp và giám sát hoạt động với hầu hết các loại tủ báo cháy trên thị trường.</p>
                <YouTubeVideo videoId="kgdk_SLm20c" title="Tài liệu kỹ thuật thiết bị truyền tin báo cháy GSafe" />
                <span className="file"><Icon icons={icons} name="file" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
