import React from 'react';
import { SupportHero, SupportIntro, SupportSidebar } from '../../../components/SupportComponents.jsx';

export default function UserGuidePage({ icons, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="kỹ thuật" />
          <div className="sup-wrap">
            <SupportSidebar section="technical" current="user_guide" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Hướng dẫn sử dụng</h4>
              <div className="sup-item">
                <h5>Hướng dẫn sử dụng ứng dụng Gsafepro</h5>
                <p><b>1. Tải và cài đặt phần mềm Gsafepro</b></p>
                <p>Truy cập vào kho ứng dụng AppStore (dùng cho iPhone) hoặc CH Play (dùng cho các dòng điện thoại Android). Tìm ứng dụng GsafePro, tiến hành cài đặt.</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/416768ed-5417-44df-b84b-9667526940bf.png" alt="" /></div>
                <p><b>Lưu ý:</b> Khi chạy phần mềm lần đầu, khách hàng cần đọc kĩ và cấp quyền nhận thông báo trên thiết bị</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/e02b9ed1-04a5-42fb-9c87-8d1b0ce78090.png" alt="" /></div>
                <p className="cap">Giao diện lần đầu ghi chạy ứng dụng GsafePro</p>
                <p><b>2. Đăng nhập</b></p>
                <p>Sau khi cài đặt, khách hàng mở ứng dụng GsafePro, tiến hành đăng nhập</p>
                <ul>
                  <li>Tài khoản khách hàng: Đăng nhập bằng số điện thoại và mật khẩu do đại lý cung cấp.</li>
                  <li>Tài khoản người quản lý cơ sở: Sử dụng số điện thoại làm Tên đăng nhập và mật khẩu</li>
                </ul>
                <p><b>Lưu ý:</b> Để bảo mật thông tin, khách hàng nên đổi mật khẩu khi đăng nhập vào ứng dụng lần đầu</p>
                <p><b>3. Các tính năng phần mềm</b></p>
                <p><b>3.1 Xác nhận tin báo cháy</b></p>
                <p>Khi có sự cố báo cháy từ tủ trung tâm, hệ thống gửi cảnh báo đồng thời đến lực lượng PC07, phần mềm ứng dụng GsafePro; khách hàng và người quản lý cơ sở cần nhanh chóng kiểm tra tình trạng cháy nổ thực tế của cơ sở, sau đó xác nhận tin thật, giả trên ứng dụng. Việc xác nhận trạng thái tin giúp lực lượng chức năng chủ động hơn trong việc ứng phó.</p>
                {[
                  'f0d1ab98-0e84-4502-bac6-cac4378f66f5',
                  '8db4f26a-54ee-49c4-9e2f-d007c69cf478',
                  'b79825a7-6a3e-432d-988f-5f4f0d895d30',
                ].map((id) => (
                  <div className="fig" key={id}><img src={`https://admin.gsafe.com.vn/storage/support-article/${id}.png`} alt="" /></div>
                ))}
                <p><b>3.2 Cảnh báo cháy nhanh qua Ứng dụng</b></p>
                <p>Tính năng này dùng để gọi nhanh số điện thoại 114; thông báo sự cố cháy tại cơ sở về lực lượng chức năng bằng hình ảnh.</p>
                <p>Tại màn hình, kích nút SOS, chọn cơ sở mình đang gặp sự cố, nhập nội dung (option), chụp ảnh hiện trường vụ cháy, nhấn nút “Gửi tin cháy”</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/76d52231-eea8-424a-8a40-a2b0b0a9ffa7.png" alt="" /></div>
                <p><b>3.3 Bảo trì, kiểm tra hệ thống:</b></p>
                <p>Tính năng này được sử dụng để ngắt tin báo cháy gửi về lực lượng chức năng khi cơ sở trong quá trình kiểm tra, bảo trì bảo dưỡng hệ thống.</p>
                <p>Cụ thể như sau:</p>
                <ul>
                  <li>Hệ thống mặc định gửi cảnh báo 24/24 khi có sự cố</li>
                  <li>Khách hàng có thể lựa chọn tính năng bảo trì hoặc kiểm tra hệ thống tuỳ vào nhu cầu vận hành của tủ báo cháy trung tâm. Hệ thống tự động trở lại trạng thái bình thường sau khoảng thời gian từ 1 đến 12h cài đặt; hoặc khách hàng có thể bật lại bằng thủ công.</li>
                </ul>
                <p>Trạng thái hoạt động của từng chế độ:</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/ca5cfdbb-ac77-46a0-9cf7-f460db425a88.png" alt="" /></div>
                <p><b>3.3.1 Tắt cảnh báo trên thiết bị.</b></p>
                <p>Tại trang chủ ứng dụng, nhấn chọn “Số lượng thiết bị”, Chọn thiết bị cần thao tác nhấn “bật bảo trì”, chọn “loại”, chọn “thời gian bảo trì”, nhấn “Xác nhận”</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/0ac87598-e6f1-4daa-9503-3e608c6c5568.png" alt="" /></div>
                <p className="cap">Các bước bật tính năng bảo trì, kiểm tra hệ thống trên ứng dụng</p>
                <p><b>3.3.2 Mở lại cảnh báo trên thiết bị.</b></p>
                <p>Tại trang chủ ứng dụng, nhấn chọn “Số lượng thiết bị”, Chọn thiết bị cần thao tác nhấn “Tắt bảo trì”, nhấn “Xác nhận” .</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/b5ecc505-9b3d-4a9a-b752-bcd91deb38fb.png" alt="" /></div>
                <p className="cap">Các bước tắt tính năng bảo trì, kiểm tra hệ thống trên ứng dụng</p>
                <p><b>4. Quản lý thiết bị cơ sở và các cảnh báo khác</b></p>
                <p><b>4.1 Quản lý thiết bị cơ sở:</b></p>
                <p>Tại trang chủ ứng dụng, nhấn chọn “Số lượng cơ sở”, người dùng thấy được các cơ sở mình đang quản lý.</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/32700874-f4ff-44ed-8fc5-b34c4195c0e3.png" alt="" /></div>
                <p className="cap">Kiểm tra số lượng cơ sở khách hàng quản lý</p>
                <p><b>4.1 Các cảnh báo khác về thiết bị:</b></p>
                <p>Ứng dụng gửi các cảnh báo liên quan đến lỗi hệ thống báo cháy trên màn hình, khách hàng chủ động vào ứng dụng để xem chi tiết lỗi.</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/e4e96f4f-3170-48d7-b2e0-f469ff160290.png" alt="" /></div>
                <p className="cap">Các loại tin báo</p>
                <ul>
                  <li>Mất kết nối kênh : Các lỗi liên quan đến đấu nối các zone từ thiết bị truyền tin sang tủ báo cháy trung tâm.</li>
                  <li>Báo lỗi tủ trung tâm: Các lỗi cảnh báo từ tủ báo cháy trung tâm như: lỗi bình acqui dự phòng, lỗi kết nối zone báo cháy, lỗi nguồn chính …..</li>
                  <li>Mất kết nối: Mất kết nối từ thiết bị truyền tin về trung tâm PC07. Lỗi này thường do mất nguồn thiết bị, mất kết nối đường truyền.</li>
                </ul>
                <p><b>5. Các tính năng khác:</b></p>
                <p>Tin tức: Tại trang chủ ứng dụng, cập nhật các tin tức, thông tin liên quan đến các nghị định, chính sách liên quan đến công tác PCCC</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/d4d7d278-8acf-4166-8b64-f2334930f014.png" alt="" /></div>
                <p>Đổi mật khẩu ứng dụng:</p>
                <p>Tại trang chủ ứng dụng, nhấn chọn “Mật khẩu”, làm theo hướng dẫn để đổi mật khẩu.</p>
                <div className="fig"><img src="https://admin.gsafe.com.vn/storage/support-article/65264869-542f-4e0e-a20d-a9f3f9f60a5d.png" alt="" /></div>
                <p className="cap">Các bước đổi mật khẩu đăng nhập trên ứng dụng</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
