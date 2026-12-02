import React from 'react';
import { SupportHero, SupportIntro, SupportSidebar } from '../../components/SupportComponents.jsx';

export default function RegistrationGuidePage({ icons, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="thông tin" />
          <div className="sup-wrap">
            <SupportSidebar section="support" current="registration_guide" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Hướng dẫn đăng ký</h4>
              <p className="note-sm">Không có dữ liệu</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
