import React from 'react';
import Icon from '../../components/Icon.jsx';
import { SupportHero, SupportIntro, SupportSidebar } from '../../components/SupportComponents.jsx';

export default function StandardManagementPage({ icons, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="thông tin" />
          <div className="sup-wrap">
            <SupportSidebar section="support" current="standard_management" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Quản lý tiêu chuẩn, quy chuẩn</h4>
              <div className="sup-item">
                <h5>HD-SPC-04-2 Mô tả SP DV Gsafe</h5>
                <p>Tài liệu mô tả tổng quan giải pháp truyền tin báo cháy GSafe, bao gồm mô hình hoạt động của hệ thống, chức năng và thông số kỹ thuật của thiết bị truyền tin G6, cùng hướng dẫn sử dụng ứng dụng GSafePro để tiếp nhận, xác minh cảnh báo cháy, giám sát trạng thái thiết bị và quản lý cơ sở. Tài liệu giúp người dùng hiểu rõ nguyên lý vận hành, khả năng kết nối và phương thức khai thác dịch vụ GSafe trong công tác giám sát, cảnh báo và xử lý sự cố cháy.</p>
                <span className="file"><Icon icons={icons} name="file" />HD-SPC-04-2 Mô tả SP DV Gsafe.pdf</span>
              </div>
              <div className="sup-item">
                <h5>Sơ đồ HD lắp đặt thiết bị G6 với TBCTT_04.05.26-V4.1</h5>
                <p>Tài liệu hướng dẫn này cung cấp sơ đồ đấu nối và lắp đặt thiết bị truyền tin báo cháy G6 với nhiều dòng tủ báo cháy trung tâm phổ biến trên thị trường. Nội dung bao gồm các phương án đấu nối theo từng loại tiếp điểm, hướng dẫn xử lý các trường hợp lắp đặt thực tế, lưu ý kỹ thuật và sơ đồ kết nối chi tiết nhằm đảm bảo thiết bị hoạt động ổn định, tương thích với từng hệ thống báo cháy và đáp ứng yêu cầu triển khai tại hiện trường.</p>
                <span className="file"><Icon icons={icons} name="file" />Sơ đồ HD lắp đặt thiết bị G6 với TBCTT_04.05.26-V4.1.pdf</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
