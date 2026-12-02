import React from 'react';
import Icon from '../../components/Icon.jsx';
import { FaqSection } from '../../components/FaqComponents.jsx';

const products = [
  {
    name: 'CHUÔNG ĐÈN BÁO CHÁY KHÔNG DÂY',
    model: 'GL405A',
    image: 'https://admin.gsafe.com.vn/storage/products/01KV7K3H7G5DPEA4SZWTJEB04S.png',
    features: [
      ['Tiếp nhận và xử lý tín hiệu báo cháy từ toàn bộ hệ thống:', 'Nhận tín hiệu từ đầu báo khói, đầu báo nhiệt và nút nhấn báo cháy để kích hoạt cảnh báo ngay khi phát hiện sự cố.'],
      ['Cảnh báo tức thì bằng còi và đèn báo động:', 'Âm thanh lớn kết hợp đèn đỏ nhấp nháy giúp người dùng nhanh chóng nhận biết nguy hiểm và kịp thời ứng phó.'],
      ['Quản lý thuận tiện qua ứng dụng điện thoại:', 'Hỗ trợ kết nối WiFi và Bluetooth, cho phép cấu hình, theo dõi và quản lý hệ thống một cách nhanh chóng, dễ dàng.'],
      ['Kết nối không dây ổn định với phạm vi lên tới 200m:', 'Ứng dụng công nghệ LoRa giúp truyền tín hiệu xa, phù hợp cho nhà ở, cửa hàng kinh doanh và các mô hình tổ liên gia.'],
      ['Hỗ trợ kết nối đồng thời nhiều thiết bị:', 'Quản lý tối đa 24 thiết bị đầu cuối trong cùng một mạng, dễ dàng mở rộng khi nhu cầu sử dụng tăng lên.'],
      ['Dữ liệu truyền tin được mã hóa bảo mật:', 'Giúp đảm bảo tính an toàn, hạn chế nguy cơ can thiệp hoặc giả mạo tín hiệu trong quá trình vận hành.'],
      ['Duy trì hoạt động ngay cả khi mất điện:', 'Tích hợp nguồn pin dự phòng, giúp hệ thống tiếp tục giám sát và cảnh báo khi nguồn điện lưới gặp sự cố.'],
      ['Tương thích với thiết bị truyền tin báo cháy:', 'Hỗ trợ đầu ra báo cháy và báo lỗi, thuận tiện cho việc kết nối với các hệ thống truyền tin và giám sát từ xa.'],
    ],
  },
  {
    name: 'ĐẦU BÁO NHIỆT',
    model: 'GS112A',
    image: 'https://admin.gsafe.com.vn/storage/products/01KV7M6SYMA7DS3ME288TFDDSY.png',
    features: [
      ['Phát hiện nhiệt độ bất thường và cảnh báo sớm:', 'Tự động kích hoạt cảnh báo khi nhiệt độ môi trường tăng cao vượt ngưỡng cho phép, giúp phát hiện nguy cơ cháy từ sớm.'],
      ['Kết nối không dây ổn định bằng công nghệ LoRa:', 'Truyền tín hiệu nhanh chóng trong phạm vi lên tới 200m, phù hợp cho nhà ở, cửa hàng và hộ kinh doanh.'],
      ['Dữ liệu truyền tin được mã hóa bảo mật:', 'Giúp đảm bảo độ tin cậy của tín hiệu và tăng cường an toàn trong quá trình vận hành.'],
      ['Tích hợp còi báo động ngay trên thiết bị:', 'Phát âm thanh cảnh báo lớn khi phát hiện sự cố, giúp người dùng nhanh chóng nhận biết nguy hiểm.'],
      ['Tiêu thụ điện năng thấp, tuổi thọ pin lên tới 3 năm:', 'Giảm tần suất bảo trì và thay thế pin, giúp tiết kiệm chi phí sử dụng.'],
      ['Cảnh báo pin yếu và lỗi thiết bị:', 'Chủ động thông báo tình trạng hoạt động của thiết bị, giúp người dùng kịp thời kiểm tra và xử lý.'],
      ['Thiết kế nhỏ gọn, dễ dàng lắp đặt:', 'Phù hợp với nhiều vị trí khác nhau trong nhà ở, cửa hàng và các công trình dân dụng.'],
    ],
  },
  {
    name: 'ĐẦU BÁO KHÓI',
    model: 'GS212A',
    image: 'https://admin.gsafe.com.vn/storage/products/01KV7M1K0PXENMPFJKW31TZBSQ.png',
    features: [
      ['Phát hiện khói sớm và cảnh báo kịp thời:', 'Tự động nhận diện nồng độ khói bất thường trong không khí, giúp phát hiện nguy cơ cháy ngay từ giai đoạn đầu.'],
      ['Kết nối không dây ổn định bằng công nghệ LoRa:', 'Truyền tín hiệu nhanh chóng trong phạm vi lên tới 200m, phù hợp cho nhà ở, cửa hàng và hộ kinh doanh.'],
      ['Dữ liệu truyền tin được mã hóa bảo mật:', 'Đảm bảo tín hiệu cảnh báo được truyền tải an toàn và ổn định trong quá trình vận hành.'],
      ['Tích hợp còi báo động ngay trên thiết bị:', 'Phát âm thanh cảnh báo lớn khi phát hiện khói, giúp người dùng nhanh chóng nhận biết và xử lý sự cố.'],
      ['Tiêu thụ điện năng thấp, tuổi thọ pin lên tới 3 năm:', 'Hoạt động bền bỉ trong thời gian dài, giảm chi phí bảo trì và thay thế pin.'],
      ['Cảnh báo pin yếu và lỗi thiết bị:', 'Chủ động thông báo tình trạng hoạt động để người dùng kịp thời kiểm tra và bảo dưỡng.'],
      ['Thiết kế nhỏ gọn, dễ dàng lắp đặt:', 'Phù hợp với nhiều không gian như nhà ở, cửa hàng, văn phòng nhỏ và nhà ở kết hợp kinh doanh.'],
    ],
  },
  {
    name: 'NÚT NHẤN BÁO CHÁY KHÔNG DÂY',
    model: 'GB112A',
    image: 'https://admin.gsafe.com.vn/storage/products/01KV7M8Y4KP20RCABCGCF5ARVJ.png',
    features: [
      ['Kích hoạt cảnh báo cháy chỉ với một thao tác nhấn:', 'Cho phép người dùng chủ động gửi tín hiệu báo cháy đến hệ thống ngay khi phát hiện sự cố.'],
      ['Truyền tín hiệu tức thời về thiết bị trung tâm:', 'Giúp kích hoạt cảnh báo nhanh chóng để mọi người trong khu vực kịp thời nhận biết và ứng phó.'],
      ['Kết nối không dây ổn định bằng công nghệ LoRa:', 'Truyền tín hiệu trong phạm vi lên tới 200m, phù hợp với nhà ở, cửa hàng và hộ kinh doanh.'],
      ['Dữ liệu truyền tin được mã hóa bảo mật:', 'Đảm bảo tín hiệu cảnh báo được truyền tải an toàn và hạn chế nguy cơ can thiệp từ bên ngoài.'],
      ['Tiêu thụ điện năng thấp, tuổi thọ pin lên tới 3 năm:', 'Hoạt động bền bỉ trong thời gian dài, giảm nhu cầu bảo trì và thay thế pin.'],
      ['Cảnh báo pin yếu và lỗi thiết bị:', 'Chủ động thông báo tình trạng hoạt động để người dùng dễ dàng theo dõi và bảo dưỡng.'],
      ['Thiết kế nhỏ gọn, dễ sử dụng:', 'Có thể lắp đặt tại các vị trí thuận tiện như lối thoát hiểm, hành lang, khu vực kinh doanh hoặc khu vực tập trung đông người.'],
    ],
  },
];

const features = [
  ['warn', 'Cảnh báo', 'Cảnh báo sớm khi có tín hiệu cháy xảy ra (bằng Autocall, Mobile App)'],
  ['wifi', 'Kết nối', 'Kết nối truyền tin thông qua 4G và Ethernet.'],
  ['radio', 'Kết nối và truyền tin', 'Kết nối và truyền tin trực tiếp đến lực lượng PCCC&CNCH'],
  ['plug', 'Tương thích', 'Tương thích với hầu hết các tủ báo cháy.'],
  ['shield', 'Giám sát', 'Có khả năng giám sát 03 tín hiệu đầu vào (Báo cháy, báo lỗi, nút bấm).'],
  ['auto', 'Tự động', 'Phát hiện mất kết nối với tủ báo cháy trung tâm và kiểm soát tình trạng thiết bị: nguồn điện, nhiệt độ, điện áp pin,...'],
];

export default function FireAlarm({ icons, faqs }) {
  return (
    <>
      <div className="full-banner fit"><img src="/images/img-12-2417397872.jpg" alt="" /></div>
      <section className="sp">
        <div className="container">
          <h2 className="sec-title ">Thông tin <span>thiết bị</span></h2>
          <p className="lead">Trong những tình huống khẩn cấp, một thao tác đơn giản có thể phát tín hiệu kịp thời, giúp bảo vệ không chỉ người thân trong gia đình mà cả những người xung quanh – bởi an toàn đôi khi chỉ đến từ hành động đúng lúc.</p>
          {products.map((product) => (
            <div className="info-card" key={product.model}>
              <div>
                <h3>{product.name}</h3>
                <div className="model">Model: {product.model}</div>
                <div className="body">
                  {product.features.map(([title, detail]) => <p key={title}>• <b>{title}</b> {detail}</p>)}
                </div>
              </div>
              <img src={product.image} alt={product.name} />
            </div>
          ))}
        </div>
      </section>
      <section className="sp" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="sec-title ">Tính năng <span>thiết bị</span></h2>
          <div className="feat6">
            {features.map(([icon, title, description]) => (
              <div className="f" key={title}><Icon icons={icons} name={icon} /><b>{title}</b><p>{description}</p></div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={faqs} />
    </>
  );
}
