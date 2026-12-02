import React from 'react';
import Icon from './Icon.jsx';

export function SupportHero({ icons }) {
  const features = [
    ['bolt', 'Phản hồi', 'Tiếp nhận và xử lý nhanh chóng các yêu cầu, góp ý từ khách hàng.'],
    ['head', 'Lắng nghe', 'Luôn lắng nghe để cải thiện chất lượng dịch vụ và trải nghiệm người dùng.'],
    ['hands', 'Dự đoán', 'Phân tích dữ liệu nhằm đưa ra cảnh báo và dự đoán sớm cho khách hàng.'],
  ];

  return (
    <>
      <div className="hero-news">
        <h1>Hỗ trợ khách hàng</h1>
        <p>Tìm hiểu cách sử dụng và bảo trì hệ thống GSafe hiệu quả nhất</p>
      </div>
      <section className="sp" style={{ paddingBottom: 20 }}>
        <div className="container">
          <div className="sup3">
            {features.map(([icon, title, description]) => (
              <div className="f" key={title}>
                <Icon icons={icons} name={icon} />
                <b>{title}</b>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SupportIntro({ highlight }) {
  return (
    <>
      <h2 className="sec-title">Hỗ trợ <span>{highlight}</span></h2>
      <p className="lead">GSafe là giải pháp thu thập tín hiệu cảnh báo cháy từ tủ trung tâm báo cháy tại các điểm (cây xăng, chung cư, chợ, tòa nhà, trung tâm thương mại, văn phòng làm việc...). Từ đó báo động tại chỗ, gửi cảnh báo đến trung tâm quản lý thông qua đường truyền GPRS/SMS.</p>
    </>
  );
}

export function SupportSidebar({ section, current, supportMenus, icons }) {
  const menu = supportMenus[section];
  if (!menu) throw new Error(`Không tìm thấy menu hỗ trợ: ${section}`);

  return (
    <div className="sup-side">
      {menu.tabs.map(([slug, label, icon]) => (
        <a href={`${menu.base}/${slug}`} className={slug === current ? 'on' : ''} key={slug}>
          <Icon icons={icons} name={icon} />{label}
        </a>
      ))}
    </div>
  );
}
