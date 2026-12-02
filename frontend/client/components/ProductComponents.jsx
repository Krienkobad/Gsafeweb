import React from 'react';
import Icon from './Icon.jsx';

export function PackageCards({ packages, icons }) {
  return packages.map((pkg) => (
    <div className="pk" key={pkg.name}>
      <img src={pkg.image} alt="" />
      <div className="bd">
        <h3>{pkg.name}</h3>
        <div className="price"><b>{pkg.price}</b>VND/tháng</div>
        <ul>
          {pkg.features.map((feature) => (
            <li key={feature}><Icon icons={icons} name="check" /><span>{feature}</span></li>
          ))}
        </ul>
        <a className="cta" href="#">Đăng ký ngay</a>
      </div>
    </div>
  ));
}

export function PackageNote() {
  return (
    <div className="note">
      <h4>Ghi chú<i>*</i>:</h4>
      <ul>
        <li>Với thiết bị truyền tin báo cháy Gsafe thứ 2 trở đi, giá gói cước ưu đãi chỉ còn 100.000VND/tháng/thiết bị và dùng chung gói cước như thiết bị ban đầu (bao gồm tính năng và quyền lợi tương đương).</li>
        <li>Gói cước GSafe An Sinh chỉ dành cho các công trình là cơ sở giáo dục, y tế công lập.</li>
        <li>Giá chưa bao gồm VAT.</li>
      </ul>
    </div>
  );
}

export function ServiceSection({ icons }) {
  const services = [
    ['broad', 'Truyền tin', 'Truyền tin báo cháy, truyền dẫn dữ liệu, thông tin từ thiết bị truyền tin báo cháy lắp đặt tại cơ sở về Trung tâm chỉ huy của lực lượng Cảnh sát PCCC và CNCH.'],
    ['warn', 'Cảnh báo', 'Cảnh báo cháy bằng cuộc gọi tự động (Autocall) đến các số điện thoại đăng ký của cơ sở công trình (số lượng số điện thoại được nhận cảnh báo theo gói đăng ký).'],
    ['manage', 'Quản lý', 'Theo dõi, giám sát trực tuyến tình trạng của thiết bị và xác minh tin cháy qua ứng dụng di động GSafe Pro (số lượng tài khoản truy cập ứng dụng theo gói cước đăng ký).'],
    ['signal', 'Kết nối', 'Sim data 4G trong suốt thời gian sử dụng dịch vụ.'],
    ['head', 'Hỗ trợ', 'Trung tâm dịch vụ hỗ trợ khách hàng 24/7.'],
    ['shield2', 'Bảo trì', 'Bảo trì thiết bị truyền tin báo cháy định kỳ tại cơ sở (số lần bảo trì theo gói đăng ký).'],
  ];

  return (
    <section className="sp">
      <div className="container">
        <h2 className="sec-title ">Dịch vụ truyền tin báo cháy <span>GSafe</span></h2>
        <p className="lead">Dịch vụ truyền tin báo cháy GSafe bao gồm các giải pháp, hệ thống công nghệ, phần mềm và ứng dụng di động phục vụ kết nối thiết bị truyền tin báo cháy tại cơ sở công trình đến hệ thống Cơ sở dữ liệu về PCCC, CNCH và truyền tin báo cháy bảo đảm theo tiêu chuẩn, quy chuẩn kỹ thuật và quy định của Bộ Công an.</p>
        <div className="svc6">
          {services.map(([icon, title, description]) => (
            <div key={title}>
              <Icon icons={icons} name={icon} />
              <b>{title}</b>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
