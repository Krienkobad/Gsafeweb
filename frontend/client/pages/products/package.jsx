import React from 'react';
import { PackageCards, PackageNote, ServiceSection } from '../../components/ProductComponents.jsx';
import { FaqSection } from '../../components/FaqComponents.jsx';

export default function Package({ icons, faqs, packages }) {
  return (
    <>
      <div className="full-banner fit"><img src="/images/img-11-e33b6ce50c.jpg" alt="" /></div>
      <section className="packages">
        <div className="container">
          <h2 className="sec-title ">Gói cước <span>GSafe</span></h2>
          <p className="sec-sub">Chọn gói cước phù hợp với nhu cầu của bạn</p>
          <div className="pk-grid"><PackageCards packages={packages} icons={icons} /></div>
          <PackageNote />
        </div>
      </section>
      <ServiceSection icons={icons} />
      <FaqSection faqs={faqs} />
    </>
  );
}
