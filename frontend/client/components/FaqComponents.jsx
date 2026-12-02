import React from 'react';
import Icon from './Icon.jsx';

export function FaqAccordion({ faqs }) {
  return (
    <div className="acc">
      {faqs.map(({ question, answer }) => (
        <details key={question}>
          <summary dangerouslySetInnerHTML={{ __html: question }} />
          <div className="ans" dangerouslySetInnerHTML={{ __html: answer }} />
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ faqs }) {
  return (
    <section className="sp">
      <div className="container">
        <h2 className="sec-title ">Câu hỏi <span>thường gặp</span></h2>
        <p className="sec-sub">Tìm câu trả lời cho những vướng mắc của bạn tại đây.</p>
        <div className="faq">
          <img src="https://gsafe.com.vn/_next/static/media/FAQ.152uh2cim8g6g.png" alt="FAQ" />
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
