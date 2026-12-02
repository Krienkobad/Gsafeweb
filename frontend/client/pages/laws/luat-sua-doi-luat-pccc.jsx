import React from 'react';
import Icon from '../../components/Icon.jsx';

export default function LuatSuaDoiLuatPccc({ icons }) {
  return (
    <>
<div className="doc-head">
  <div className="container">
    <div className="meta"><span><Icon icons={icons} name="cal" />Ngày hiệu lực: 29/09/2025</span><span><Icon icons={icons} name="cal" />Ngày cập nhật: 01/11/2025</span><span><Icon icons={icons} name="doc" />Cơ quan ban hành: Quốc hội</span></div>
    <h1>Luật sửa đổi, bổ sung một số điều của Luật PCCC</h1>
  </div>
</div>
<div className="container doc">
  <ul>
    <li>Bổ sung quy định về quản lý PCCC, trách nhiệm của cơ quan, tổ chức, cá nhân.</li>
    <li>Quy định chi tiết một số điều của Luật PCCC và Luật sửa đổi; quy định về điều kiện an toàn PCCC, thẩm duyệt, nghiệm thu.</li>
    <li>Quy định về công tác cứu nạn, cứu hộ của lực lượng PCCC.</li>
  </ul>
  <p style={{ marginTop: "24px" }}>Tham khảo Luật số 55 tại <a href="#">đây</a>.</p>
</div>
    </>
  );
}
