import React, { useEffect, useState } from 'react';

function Chevron({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ForwardChevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function MenuIcon({ type }) {
  const icons = {
    products: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m12 2 8 4.5v10L12 21l-8-4.5v-10L12 2Z" />
        <path d="m4 6.5 8 4.5 8-4.5M12 11v10" />
      </svg>
    ),
    news: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <path d="M7 8h10M7 12h10M7 16h7" />
      </svg>
    ),
    support: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="13" width="4" height="7" rx="1" />
        <rect x="17" y="13" width="4" height="7" rx="1" />
        <path d="M5 14v-3a7 7 0 0 1 14 0v3M5 17c0 2 2 3 5 3" />
      </svg>
    ),
    careers: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="3" />
        <path d="M5 21c.5-4.5 2.8-7 7-7s6.5 2.5 7 7" />
      </svg>
    ),
  };
  return <span className="mobile-menu-icon">{icons[type]}</span>;
}

function SubmenuIcon({ type }) {
  const icons = {
    info: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4M12 2V1" />
      </svg>
    ),
    technical: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="m14.7 6.3 3-3a5 5 0 0 1-6.4 6.4l-7.5 7.5a2 2 0 0 0 2.8 2.8l7.5-7.5a5 5 0 0 0 6.4-6.4l-3 3-3.2-3.2Z" />
      </svg>
    ),
    fire: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M13.5 2.5c1 4-2 5.5-.5 8.5 1-1.5 2-2.5 3-4 2.5 2.5 4.5 5.5 3.5 9.5A7.5 7.5 0 0 1 5.8 16C4.5 11 8 8 10 6.5c-.2 3 1 4 1.5 5" />
      </svg>
    ),
    camera: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 7.5h11v9H4zM15 10l5-2v8l-5-2z" />
      </svg>
    ),
    staff: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="8" r="3" />
        <path d="M5 20c.6-4.5 3-7 7-7s6.4 2.5 7 7" />
        <path d="M12 13v7" />
      </svg>
    ),
    policy: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3 4.5 6v5c0 5.5 3 8.5 7.5 10 4.5-1.5 7.5-4.5 7.5-10V6L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  };
  return <span className="mobile-submenu-icon">{icons[type]}</span>;
}

function LeafMenuIcon({ type }) {
  const icons = {
    news: <><path d="M4 5h16v14H4z" /><path d="M8 9h8M8 12h8M8 15h5" /></>,
    law: <><path d="M12 3v18M5 6h14M7 6l-3 6h6L7 6ZM17 6l-3 6h6l-3-6ZM4 12h6M14 12h6M7 20h10" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></>,
    transmitter: <><rect x="5" y="9" width="14" height="11" rx="2" /><path d="M12 9V5M9 5h6M8 13h.01M12 13h.01M16 13h.01M8 17h8" /></>,
    alarm: <><path d="M18 10a6 6 0 0 0-12 0c0 4-1 6-3 8h18c-2-2-3-4-3-8ZM10 21h4" /></>,
    contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    phone: <><path d="M7 3H4c-.5 0-1 .5-1 1 0 9.5 7.5 17 17 17 .5 0 1-.5 1-1v-3l-5-2-2 2c-3-1.5-5.5-4-7-7l2-2-2-5Z" /></>,
    chat: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 10h8M8 13h5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    camera: <><path d="M4 7h11v9H4zM15 10l5-3v10l-5-3Z" /></>,
    body: <><rect x="6" y="3" width="12" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M9 17h6" /></>,
    shield: <><path d="M12 3 4.5 6v5c0 5.5 3 8.5 7.5 10 4.5-1.5 7.5-4.5 7.5-10V6L12 3Z" /><path d="m9 12 2 2 4-4" /></>,
    report: <><path d="M5 3h14v18H5z" /><path d="M8 7h8M8 11h8M8 15h5" /></>,
    firmware: <><path d="M8 3h8v3h3v12h-3v3H8v-3H5V6h3V3Z" /><path d="M9 9h6v6H9z" /></>,
  };
  return (
    <span className="mobile-leaf-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{icons[type]}</svg>
    </span>
  );
}

function Logo({ ministry = false }) {
  return (
    <img
      src={ministry
        ? 'https://gsafe.com.vn/_next/static/media/MinistryImage.3ju100afag2f6.png'
        : '/images/logo-gsafe.webp'}
      alt={ministry ? 'Đã thông báo Bộ Công Thương' : 'GTINX GEIC'}
      width={155}
      height={56}
      loading="eager"
      fetchPriority="high"
      onError={(event) => {
        if (!ministry && event.currentTarget.src !== 'https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp') {
          event.currentTarget.src = 'https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp';
        }
      }}
    />
  );
}

export function SiteHeader({ sessionUser, sessionChecked, sessionError, onLogout }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [activeSupportMenu, setActiveSupportMenu] = useState('information');
  const [language, setLanguage] = useState('vi');
  const [languageOpen, setLanguageOpen] = useState(false);
  const [isMobileMenu, setIsMobileMenu] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 920px)').matches
  );

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem('gsafe-language');
      if (savedLanguage === 'vi' || savedLanguage === 'en') setLanguage(savedLanguage);
    } catch (error) {
      console.error('Không thể đọc lựa chọn ngôn ngữ đã lưu.', error);
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 920px)');
    const updateMenuMode = (event) => setIsMobileMenu(event.matches);
    query.addEventListener('change', updateMenuMode);
    return () => query.removeEventListener('change', updateMenuMode);
  }, []);

  useEffect(() => {
    if (!languageOpen) return undefined;

    function closeLanguageMenu(event) {
      const picker = document.querySelector('.mobile-language-picker');
      if (!picker || !picker.contains(event.target)) setLanguageOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') setLanguageOpen(false);
    }

    document.addEventListener('click', closeLanguageMenu);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('click', closeLanguageMenu);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [languageOpen]);

  function toggleMenu(name) {
    setOpenMenu((current) => current === name ? null : name);
  }

  function toggleSubmenu(name) {
    setOpenSubmenu((current) => current === name ? null : name);
  }

  function chooseLanguage(nextLanguage) {
    setLanguage(nextLanguage);
    setLanguageOpen(false);
    try {
      window.localStorage.setItem('gsafe-language', nextLanguage);
    } catch (error) {
      console.error('Không thể lưu lựa chọn ngôn ngữ.', error);
    }
  }

  return (
    <header className="site-header">
      <div className="container hd">
        <span className="burger icon-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg></span>
        <a className="logo" href="/"><Logo /></a>
        <nav className="nav">
          <div className={`item${openMenu === 'products' ? ' mobile-menu-open' : ''}`} onClick={() => toggleMenu('products')} aria-expanded={openMenu === 'products'}>
            <span>Sản phẩm &amp; dịch vụ</span><Chevron />
            <div className="dd" style={isMobileMenu ? { display: openMenu === 'products' ? 'block' : 'none' } : undefined} onClick={(event) => event.stopPropagation()}>
              <div className={`grp${openSubmenu === 'fire' ? ' mobile-submenu-open' : ''}`}><span onClick={(event) => { event.stopPropagation(); toggleSubmenu('fire'); }}><SubmenuIcon type="fire" /><b>Thiết bị PCCC</b><ForwardChevron /></span><div className="sub" style={isMobileMenu ? { display: openSubmenu === 'fire' ? 'block' : 'none' } : undefined}><a className="mobile-leaf-link" href="/products/fire_transmitter"><LeafMenuIcon type="transmitter" />Thiết bị truyền tin báo cháy</a><a className="mobile-leaf-link" href="/products/fire_alarm"><LeafMenuIcon type="alarm" />Bộ báo cháy liên gia</a><a className="mobile-leaf-link" href="/products/package"><LeafMenuIcon type="info" />Gói cước</a></div></div>
              <div className={`grp${openSubmenu === 'camera' ? ' mobile-submenu-open' : ''}`}><span onClick={(event) => { event.stopPropagation(); toggleSubmenu('camera'); }}><SubmenuIcon type="camera" /><b>Thiết bị Camera ATGT</b><ForwardChevron /></span><div className="sub" style={isMobileMenu ? { display: openSubmenu === 'camera' ? 'block' : 'none' } : undefined}><a className="mobile-leaf-link" href="/products/camera/traffic"><LeafMenuIcon type="camera" />Camera giao thông</a><a className="mobile-leaf-link" href="/products/camera/body"><LeafMenuIcon type="body" />Body Camera</a><a className="mobile-leaf-link" href="/products/camera/security"><LeafMenuIcon type="shield" />Camera An ninh</a></div></div>
            </div>
          </div>
          <div className={`item${openMenu === 'news' ? ' mobile-menu-open' : ''}`} onClick={() => toggleMenu('news')} aria-expanded={openMenu === 'news'}>
            <span>Tin tức   &amp; Sự kiện</span><Chevron />
            <div className="dd" style={isMobileMenu ? { display: openMenu === 'news' ? 'block' : 'none' } : undefined} onClick={(event) => event.stopPropagation()}><a className="mobile-leaf-link" href="/tin-tuc"><LeafMenuIcon type="news" />Tin tức &amp; Sự kiện</a><a className="mobile-leaf-link" href="/luat-nghi-dinh"><LeafMenuIcon type="law" />Luật và nghị định</a><a className="mobile-leaf-link" href="/gioi-thieu"><LeafMenuIcon type="info" />Giới thiệu về Gsafe</a></div>
          </div>
          <div className={`item${openMenu === 'support' ? ' mobile-menu-open' : ''}`} onClick={() => toggleMenu('support')} aria-expanded={openMenu === 'support'}>
            <span>Hỗ trợ</span><Chevron />
            <div className="dd support-dropdown" style={isMobileMenu ? { display: openMenu === 'support' ? 'block' : 'none' } : undefined} onClick={(event) => event.stopPropagation()}>
              <div className={`grp support-group${activeSupportMenu === 'information' ? ' active' : ''}${openSubmenu === 'information' ? ' mobile-submenu-open' : ''}`} onMouseEnter={() => setActiveSupportMenu('information')} onFocus={() => setActiveSupportMenu('information')}>
                <span onClick={(event) => { event.stopPropagation(); setActiveSupportMenu('information'); toggleSubmenu('information'); }}><SubmenuIcon type="info" /><b>Hỗ trợ thông tin</b><ForwardChevron /></span>
                <div className="sub support-sub" style={isMobileMenu ? { display: openSubmenu === 'information' ? 'block' : 'none' } : undefined}>
                  <a className="support-sub-link" href="/support">Câu hỏi thường gặp</a>
                  <a className="support-sub-link" href="/support/registration_guide">Hướng dẫn đăng ký</a>
                  <a className="support-sub-link" href="/support/standard_management">Quản lý tiêu chuẩn, quy chuẩn</a>
                </div>
              </div>
              <div className={`grp support-group${activeSupportMenu === 'technical' ? ' active' : ''}${openSubmenu === 'technical' ? ' mobile-submenu-open' : ''}`} onMouseEnter={() => setActiveSupportMenu('technical')} onFocus={() => setActiveSupportMenu('technical')}>
                <span onClick={(event) => { event.stopPropagation(); setActiveSupportMenu('technical'); toggleSubmenu('technical'); }}><SubmenuIcon type="technical" /><b>Hỗ trợ kỹ thuật</b><ForwardChevron /></span>
                <div className="sub support-sub" style={isMobileMenu ? { display: openSubmenu === 'technical' ? 'block' : 'none' } : undefined}>
                  <a className="support-sub-link" href="/support/technical/installation_guide">Hướng dẫn cài đặt</a>
                  <a className="support-sub-link" href="/support/technical/user_guide">Hướng dẫn sử dụng</a>
                  <a className="support-sub-link" href="/support/technical/troubleshooting">Xử lý sự cố</a>
                </div>
              </div>
              <div className={`grp support-group${activeSupportMenu === 'staff' ? ' active' : ''}${openSubmenu === 'staff' ? ' mobile-submenu-open' : ''}`} onMouseEnter={() => setActiveSupportMenu('staff')} onFocus={() => setActiveSupportMenu('staff')}>
                <span onClick={(event) => { event.stopPropagation(); setActiveSupportMenu('staff'); toggleSubmenu('staff'); }}><SubmenuIcon type="staff" /><b>Nhân viên hỗ trợ</b><ForwardChevron /></span>
                <div className="sub support-sub" style={isMobileMenu ? { display: openSubmenu === 'staff' ? 'block' : 'none' } : undefined}>
                  <a className="mobile-leaf-link" href="tel:19002114"><LeafMenuIcon type="phone" />Tổng đài 19002114</a>
                  <a className="mobile-leaf-link" href="https://www.facebook.com/gsafehethongtruyentin" target="_blank" rel="noopener"><LeafMenuIcon type="chat" />Kênh Fanpage</a>
                  <a className="mobile-leaf-link" href="mailto:dichvukhachhang@geic.vn"><LeafMenuIcon type="mail" />Email hỗ trợ</a>
                  <a className="mobile-leaf-link" href="https://connect.viber.com/en/business/e422d87e-023e-11f1-be6c-8a9dd9fb04c1" target="_blank" rel="noopener"><LeafMenuIcon type="chat" />Viber hỗ trợ</a>
                  <a className="mobile-leaf-link" href="https://zalo.me/gtelgeic" target="_blank" rel="noopener"><LeafMenuIcon type="chat" />Zalo hỗ trợ</a>
                </div>
              </div>
              <div className={`grp support-group${activeSupportMenu === 'policies' ? ' active' : ''}${openSubmenu === 'policies' ? ' mobile-submenu-open' : ''}`} onMouseEnter={() => setActiveSupportMenu('policies')} onFocus={() => setActiveSupportMenu('policies')}>
                <span onClick={(event) => { event.stopPropagation(); setActiveSupportMenu('policies'); toggleSubmenu('policies'); }}><SubmenuIcon type="policy" /><b>Chính sách Camera</b><ForwardChevron /></span>
                <div className="sub support-sub policy-sub" style={isMobileMenu ? { display: openSubmenu === 'policies' ? 'block' : 'none' } : undefined}>
                  <a className="mobile-leaf-link" href="/vulnerability"><LeafMenuIcon type="shield" />Chính sách công bố và tiếp nhận báo cáo lỗ hổng bảo mật</a>
                  <a className="mobile-leaf-link" href="/vulnerability-disclosure"><LeafMenuIcon type="shield" />Công bố lỗ hổng bảo mật</a>
                  <a className="mobile-leaf-link" href="/vulnerability-disclosure/report"><LeafMenuIcon type="report" />Báo cáo lỗ hổng bảo mật</a>
                  <a className="mobile-leaf-link" href="/firmware-update"><LeafMenuIcon type="firmware" />Phiên bản phần mềm</a>
                </div>
              </div>
            </div>
          </div>
          <a className="item" href="/tuyen-dung"><span>Tuyển dụng</span></a>
          <div className="nav-actions">
  <button className="btn-solid" data-quote>Nhận báo giá</button>
  <a className="btn-line" href="/purchase/agent"><span>Đơn hàng<br className="mobile-nav-break" />{' '}đại lý</span></a>
</div>
        </nav>
        <div className="hd-right">
          <a className="btn-line" href="/purchase/agent">Đơn hàng đại lý</a>
          <div className="mobile-language-picker">
            <button
              className="icon-btn mobile-language-trigger"
              type="button"
              aria-label="Chọn ngôn ngữ"
              aria-haspopup="menu"
              aria-expanded={languageOpen}
              onClick={() => setLanguageOpen((current) => !current)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 3 12 3z" /></svg>
            </button>
            {languageOpen && (
              <div className="mobile-language-menu" role="menu" aria-label="Ngôn ngữ">
                <button type="button" role="menuitemradio" aria-checked={language === 'vi'} className={language === 'vi' ? 'selected' : ''} onClick={() => chooseLanguage('vi')}>Tiếng Việt</button>
                <button type="button" role="menuitemradio" aria-checked={language === 'en'} className={language === 'en' ? 'selected' : ''} onClick={() => chooseLanguage('en')}>English</button>
              </div>
            )}
          </div>
          {!sessionChecked ? (
            <span className="icon-btn" aria-hidden="true" />
          ) : sessionUser ? (
            <>
              <button className="icon-btn session-logout" type="button" onClick={onLogout} aria-label="Đăng xuất">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6 2 0 3.7.6 5 1.7M19 16v6m-3-3h6" /></svg>
                Đăng xuất
              </button>
              {sessionError && <span role="alert">{sessionError}</span>}
            </>
          ) : (
            <a className="icon-btn" href="/login"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3" /><path d="M6.5 18.5c1.3-2 3.2-3 5.5-3s4.2 1 5.5 3" /></svg> Đăng nhập</a>
          )}
        </div>
      </div>
    </header>
  );
}

const policyLinks = [
  ['/chinh-sach/dieu-khoan-su-dung-dich-vu', 'Điều khoản sử dụng dịch vụ'],
  ['/chinh-sach/chinh-sach-thanh-toan', 'Chính sách thanh toán'],
  ['/chinh-sach/chinh-sach-bao-hanh-thiet-bi', 'Chính sách bảo hành thiết bị'],
  ['/chinh-sach/chinh-sach-giao-hang-va-lap-dat', 'Chính sách giao hàng và lắp đặt'],
  ['/chinh-sach/chinh-sach-gia-ban', 'Chính sách giá bán'],
  ['/chinh-sach/chinh-sach-goi-cuoc', 'Chính sách gói cước'],
  ['/chinh-sach/chinh-sach-sua-chua-thiet-bi', 'Chính sách sửa chữa thiết bị'],
  ['/chinh-sach/chinh-sach-bao-mat-thong-tin', 'Chính sách bảo mật thông tin'],
  ['/chinh-sach/chinh-sach-bao-mat-thong-tin-thanh-toan', 'Chính sách bảo mật thông tin thanh toán'],
  ['/chinh-sach/chinh-sach-kiem-hang-va-tra-hang', 'Chính sách kiểm hàng và trả hàng'],
  ['/chinh-sach/dieu-khoan-cham-dut-hop-dong', 'Điều khoản chấm dứt hợp đồng'],
];

const contacts = [
  ['M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5', 'Trụ sở: Số 52 Lê Đại Hành, Phường Hai Bà Trưng, Thành phố Hà Nội.'],
  ['M3 21V10l6 3V10l6 3V6h6v15H3z', 'Nhà máy sản xuất: Lô CN1-06B-1&2, Khu Công nghiệp Công nghệ cao 1, Khu Công nghệ cao Hòa Lạc, Xã Hòa Lạc, Hà Nội.'],
  ['M4 21V5l8-2 8 2v16M8 9h2M14 9h2M8 13h2M14 13h2M10 21v-4h4v4', 'VPĐD miền Nam: Tầng 4, Tòa nhà Gtel, Số 385C Nguyễn Trãi, Phường Cầu Ông Lãnh, Thành phố Hồ Chí Minh.'],
  ['M3 5h18v14H3z m0 2 9 6 9-6', 'kinhdoanh@gsafe.com.vn'],
  ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', '19002114'],
  ['M6 3h9l4 4v14H6z M9 12h7M9 16h7', 'GPĐKKD số 0108166233 do phòng ĐKKD-Sở KH&ĐT TP Hà Nội cấp lần đầu ngày 12 tháng 02 năm 2018'],
  ['M12 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M9 13.5l-1.5 7.5 4.5-2.5 4.5 2.5-1.5-7.5', 'Giấy xác nhận đủ điều kiện kinh doanh dịch vụ PCCC số 103/GXN-PCCC của Phòng Cảnh sát PCCC&CNCH – Công an TP Hà Nội cấp ngày 26/03/2024'],
];

function ContactIcon({ path }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={path} /></svg>;
}

function StoreLinks() {
  return (
    <div className="stores">
      <a href="#"><svg viewBox="0 0 24 24"><path fill="#00d7fe" d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.7-.6-1.2V3.5c0-.5.2-1 .6-1.2z" /><path fill="#ffce00" d="m16.8 8.6 3.4 1.9c1.1.6 1.1 2.4 0 3l-3.4 1.9L13.4 12z" /><path fill="#ff3a44" d="M16.8 15.4 13.4 12l-9.8 9.7c.4.2.9.2 1.4-.1z" /><path fill="#00f076" d="M16.8 8.6 5 2.4c-.5-.3-1-.3-1.4-.1L13.4 12z" /></svg><span><small>GET IT ON</small><b>Google Play</b></span></a>
      <a href="#"><svg viewBox="0 0 24 24" fill="#fff"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9s-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6s1.8-.8 3.3-.8 2 .8 3.4.8 2.2-1.3 3.1-2.5a10.4 10.4 0 0 0 1.4-2.9 4.5 4.5 0 0 1-2.6-4.1zM13.9 5c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" /></svg><span><small>Download on the</small><b>App Store</b></span></a>
    </div>
  );
}

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  function selectAttachment(event) {
    const file = event.target.files && event.target.files[0];
    if (file) setNotice('Gửi tệp chưa được kết nối.');
  }

  function submitMessage(event) {
    event.preventDefault();
    if (!message.trim()) return;
    setNotice('Khung chat chưa được kết nối với nhân viên.');
  }

  return (
    <div className="chat-widget">
      {isOpen && (
        <section className="chat-panel" role="dialog" aria-label="Trò chuyện với GSafe">
          <div className="chat-panel-header">
            <div className="chat-header-actions">
              <button
                type="button"
                className="chat-menu-toggle"
                aria-label="Mở menu chat"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
              </button>
              <span className="chat-brand-mark" aria-hidden="true">G</span>
              <div>
                <strong>GSafe by GEIC</strong>
                <p>Chúng tôi sẵn sàng trợ giúp. Vui lòng hỏi chúng tôi bất cứ điều gì hoặc chia sẻ phản hồi của bạn</p>
              </div>
              <button type="button" className="chat-close" aria-label="Đóng chat" onClick={() => setIsOpen(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            {isMenuOpen && (
              <div className="chat-menu">
                <button type="button" onClick={() => { setMessage(''); setNotice(''); setIsMenuOpen(false); }}>
                  Cuộc trò chuyện mới
                </button>
              </div>
            )}
          </div>
          <div className="chat-panel-body">
            <div className="chat-agent">
              <span className="chat-brand-mark" aria-hidden="true">G</span>
              <span>GSafe by GEIC</span>
            </div>
            <div className="chat-welcome">Chào mừng bạn đến với website của chúng tôi!</div>
            {notice && <p className="chat-notice" role="status">{notice}</p>}
            <div className="chat-powered">✚ GSafe Support</div>
          </div>
          <form className="chat-composer" onSubmit={submitMessage}>
            <input
              aria-label="Nhập tin nhắn"
              placeholder="Nhập tin nhắn..."
              value={message}
              onChange={(event) => { setMessage(event.target.value); setNotice(''); }}
            />
            <button type="button" aria-label="Chèn biểu tượng cảm xúc" onClick={() => setMessage(`${message} 🙂`.trim())}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9" /><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" /></svg>
            </button>
            <label className="chat-attachment" htmlFor="chat-attachment" aria-label="Đính kèm tệp">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m21 11.5-8.5 8.5a5 5 0 0 1-7.1-7.1l9.2-9.2a3.5 3.5 0 0 1 5 5l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" /></svg>
            </label>
            <input id="chat-attachment" className="chat-file-input" type="file" onChange={selectAttachment} />
          </form>
        </section>
      )}
      {!isOpen && (
        <button
          type="button"
          className="chat-launcher"
          aria-label="Mở khung chat"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M4 4.5A3.5 3.5 0 0 1 7.5 1h9A3.5 3.5 0 0 1 20 4.5v8a3.5 3.5 0 0 1-3.5 3.5H10l-5.5 4v-4.8A3.5 3.5 0 0 1 4 12.5v-8Z" />
            <circle cx="9" cy="8.5" r="1" fill="#00673a" />
            <circle cx="12" cy="8.5" r="1" fill="#00673a" />
            <circle cx="15" cy="8.5" r="1" fill="#00673a" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer>
        <div className="container ft">
          <div>
            <h5>Thông tin liên hệ</h5>
            {contacts.map(([path, text]) => <div className="ci" key={text}><ContactIcon path={path} /><span>{text}</span></div>)}
          </div>
          <div className="links">
            <h5>Chính sách</h5>
            {policyLinks.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
          </div>
          <div className="links">
            <h5>Hỗ trợ</h5>
            <a href="/support">Hỗ trợ thông tin</a><a href="/support/technical">Hỗ trợ kỹ thuật</a>
            <div className="soc">
              <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9L15.2 12l-5.4 3.1z" /></svg></a>
              <a href="https://www.facebook.com/gsafehethongtruyentin" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.9.6-1 1-1h2.5V1H14c-3.6 0-4.5 2.7-4.5 4.4V8H7v4h2.5v11h4.5V12h3.2l.5-4H14z" /></svg></a>
              <a href="https://zalo.me/gtelgeic" target="_blank" rel="noopener">Zalo</a>
            </div>
            <h5>Downloads</h5><StoreLinks />
          </div>
        </div>
        <div className="ft-mid">
          <div className="in">
            <Logo />
            <div className="dev"><b>Phát triển bởi</b><span>GTINX - GEIC</span></div>
            <Logo ministry />
          </div>

        </div>
        <div className="container"><p className="copy">Copyright © 2023 GSafe. All rights reserved.</p></div>
      </footer>
      <div className="float">
        <a className="float-consult" href="#" data-quote><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /></svg> Tư vấn ngay</a>
        <a className="float-phone" href="tel:19002114"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg> 19002114</a>
      </div>
      <ChatWidget />
    </>
  );
}

export function SiteModals() {
  return (
    <>
      <div className="modal" id="quoteModal"><div className="box"><button className="x" data-close>×</button><h3>Khảo sát nhu cầu khách hàng</h3>
        <div className="q">Cơ sở của bạn đã có tủ báo cháy trung tâm chưa? <i>*</i></div><div className="opts"><label><input type="radio" name="q1" value="1" /> Đã có</label><label><input type="radio" name="q1" value="0" /> Chưa có</label></div>
        <div id="q1yes" hidden><div className="q">Số lượng tủ báo cháy của cơ sở <i>*</i></div><input className="t" defaultValue="1" /><div className="q">Số lượng tủ báo cháy đã được liên kết lại với nhau (nếu có) <i>*</i></div><input className="t" defaultValue="0" /><div className="q">Số lượng tủ báo cháy đã lắp thiết bị G-Safe <i>*</i></div><input className="t" defaultValue="0" /></div>
        <div id="q1more" hidden><div className="q">Cơ sở của quý khách là cơ sở giáo dục, y tế công lập? <i>*</i></div><div className="opts"><label><input type="radio" name="q2" defaultChecked /> Không</label><label><input type="radio" name="q2" /> Đúng</label></div>
          <div className="q">Cơ sở của quý khách thuộc đối tượng thuế suất VAT 0%? <i>*</i></div><div className="opts"><label><input type="radio" name="q3" defaultChecked /> Không</label><label><input type="radio" name="q3" /> Đúng</label></div></div>
        <div className="acts"><button className="cancel" data-close>Hủy bỏ</button><button className="ok" data-close data-note>Nhận báo giá</button></div></div></div>
      <div className="modal" id="agentModal"><div className="box sm"><button className="x" data-close>×</button><h3>Xác thực đại lý</h3><div className="q">Mã đại lý <i>*</i></div><input className="t" placeholder="Nhập mã đại lý" /><div className="acts"><button className="cancel" data-close>Hủy bỏ</button><button className="ok" data-close>Gửi</button></div></div></div>
      <div className="proto-note" id="protoNote">Prototype: thao tác này chưa được kết nối</div>
    </>
  );
}
