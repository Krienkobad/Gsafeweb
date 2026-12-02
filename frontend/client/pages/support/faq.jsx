import React from 'react';
import { FaqAccordion } from '../../components/FaqComponents.jsx';
import { SupportHero, SupportIntro, SupportSidebar } from '../../components/SupportComponents.jsx';

export default function FaqPage({ icons, faqs, supportMenus }) {
  return (
    <>
      <SupportHero icons={icons} />
      <section className="sp" style={{ paddingTop: 30 }}>
        <div className="container">
          <SupportIntro highlight="thông tin" />
          <div className="sup-wrap">
            <SupportSidebar section="support" current="faq" supportMenus={supportMenus} icons={icons} />
            <div className="sup-main">
              <h4>Câu hỏi thường gặp</h4>
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
