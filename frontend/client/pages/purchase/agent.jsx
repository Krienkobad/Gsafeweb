import React from 'react';

const steps = ['Thông tin', 'Thông tin cơ sở', 'Thiết bị', 'Gói và chu kỳ', 'Thông tin sử dụng', 'Hoàn thành đăng ký'];

export default function AgentRegistration() {
  return (
    <>
      <span data-open-modal="agentModal" hidden />
      <div className="hero-news">
        <h1>Đăng ký <span style={{ color: '#fff' }}>dịch vụ</span></h1>
        <p>GEIC cam kết sử dụng thông tin đúng mục đích và phạm vi đã thông báo. Trong trường hợp có bất kỳ khiếu nại nào liên quan đến nội dung nêu trên, khách hàng liên hệ đến hotline: 19002114 hoặc email: kinhdoanh@gsafe.com.vn</p>
      </div>
      <section className="sp-sm"><div className="container"><div className="reg">
        <div className="steps-v">{steps.map((step, index) => <a className={index === 0 ? 'on' : ''} key={step}><i>{index + 1}</i>{step}</a>)}</div>
        <div>
          <div className="reg-head"><div><b>Bước 1:</b> Thông tin khách hàng</div><div style={{ textAlign: 'right' }}><span className="btn-sm">Đăng ký thêm +</span><div className="note-sm">(Chỉ dành cho cơ sở đã lắp đặt thiết bị)</div></div></div>
          <div className="reg-form">
            <label>Mã số thuế *<input defaultValue="0100000000" /></label>
            <label>Quốc gia *<select defaultValue="Việt Nam"><option>Việt Nam</option></select></label>
            <label>Mã đơn vị quan hệ ngân sách<input placeholder="Nhập mã ĐVQHNS" /></label>
            <label className="c2">Lĩnh vực/ngành nghề<input placeholder="Nhập lĩnh vực/ngành nghề" /></label>
            <label>Tên tổ chức/doanh nghiệp *<input defaultValue="Công ty TNHH Mẫu" /></label>
            <label className="c2">Người đại diện pháp luật *<input defaultValue="Nguyễn Văn A" /></label>
            <label>Chức vụ người đại diện *<input defaultValue="Giám đốc" /></label>
            <label className="c2">Tỉnh/thành phố *<select defaultValue=""><option value="">Nhập tỉnh/thành phố</option></select></label>
            <label>Xã/phường/thị trấn *<select defaultValue=""><option value="">Nhập xã/phường/thị trấn</option></select></label>
            <label className="c3">Đường/phố *<input placeholder="Nhập đường/phố" /></label>
            <label className="c2">Số điện thoại *<input defaultValue="0900000000" /></label>
            <label>Email *<input defaultValue="email@vidu.vn" /></label>
            <p className="note-sm c3"><b>Lưu ý:</b>SĐT của người đại diện hoặc người phụ trách tổ chức/doanh nghiệp (dùng để khai báo khách hàng lên hệ thống, chỉ nhập số di động)</p>
            <label className="c2">Nhập mã giới thiệu<input placeholder="Nhập mã giới thiệu" /></label>
            <label>Cộng tác viên / Đại lý / NVKD<select defaultValue=""><option value="">Chọn loại giới thiệu</option></select></label>
            <div className="c3" style={{ textAlign: 'right' }}><span className="btn-sm">Tiếp theo</span></div>
          </div>
        </div>
      </div></div></section>
    </>
  );
}
