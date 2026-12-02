import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteFooter, SiteHeader, SiteModals } from './components/SiteChrome.jsx';
import './root.css';

const pageModules = import.meta.glob('./pages/**/*.jsx', {
  eager: true,
  import: 'default',
});

function findPage(pathname, pages, jobs) {
  const careerJob = jobs.find((job) => job.href === pathname);
  if (careerJob) {
    return {
      view: 'careers/detail',
      jobId: careerJob.id,
      title: `${careerJob.title} – Tuyển dụng GSafe`,
      bodyClass: 'sub-mode plain-mode',
      scripts: [],
    };
  }

  // URL /news/:slug là route động: lấy slug từ URL và chọn component detail.
  // Route này không cần khai báo từng bài viết trong danh sách pages phía server.
  const newsMatch = pathname.match(/^\/news\/([^/]+)$/);
  if (newsMatch) {
    return {
      view: 'news/detail',
      slug: newsMatch[1],
      title: 'Tin tức & Sự kiện – GSafe',
      bodyClass: 'sub-mode plain-mode',
      scripts: [],
    };
  }

  return pages.find((page) => {
    const paths = Array.isArray(page.path) ? page.path : [page.path];
    return paths.includes(pathname);
  }) || {
    view: 'errors/not-found',
    title: '404 – Không tìm thấy trang – GSafe',
    bodyClass: 'sub-mode',
    scripts: [],
  };
}

function App() {
  const [siteData, setSiteData] = useState(null);
  const [pathname, setPathname] = useState(window.location.pathname);
  const [error, setError] = useState(null);
  const page = useMemo(
    () => siteData ? findPage(pathname, siteData.pages, siteData.jobs) : null,
    [pathname, siteData],
  );
  const Page = page ? pageModules[`./pages/${page.view}.jsx`] : null;

  useEffect(() => {
    fetch('/api/client-data')
      .then((response) => {
        if (!response.ok) throw new Error(`Tải dữ liệu website thất bại (${response.status})`);
        return response.json();
      })
      .then(setSiteData)
      .catch(setError);
  }, []);

  useEffect(() => {
    function navigate(event) {
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash || !url.pathname.startsWith('/')) return;

      // Link nội bộ được điều hướng bằng History API thay vì tải lại cả trang.
      // Cập nhật pathname sẽ khiến findPage chạy lại và chọn trang chi tiết theo slug.
      event.preventDefault();
      if (url.pathname === window.location.pathname) return;
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
      setPathname(url.pathname);
    }

    function onPopState() {
      setPathname(window.location.pathname);
    }

    document.addEventListener('click', navigate);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  useEffect(() => {
    if (!page || !siteData) return undefined;

    document.title = page.title;
    document.body.className = page.bodyClass || '';
    window.scrollTo(0, 0);
    document.dispatchEvent(new Event('gsafe:page-rendered'));

    const scripts = (page.scripts || []).map((src) => {
      const script = document.createElement('script');
      script.src = src;
      document.body.appendChild(script);
      return script;
    });

    return () => {
      if (window.__gsafeHomeCleanup) window.__gsafeHomeCleanup();
      scripts.forEach((script) => script.remove());
    };
  }, [page, siteData]);

  if (error) return <p role="alert">{error.message}</p>;
  if (!page || !siteData) return <p role="status">Đang tải GSafe…</p>;
  if (!Page) throw new Error(`Không tìm thấy component trang React: ${page.view}`);

  return (
    <>
      <div id="homeBg"><div /></div>
      <SiteHeader />
      <main id={page.view === 'home' ? 'page-home' : 'page-sub'} className="page">
        {/* Với /news/:slug, page.slug được truyền xuống component để gọi API chi tiết. */}
        <Page {...siteData} slug={page.slug} jobId={page.jobId} />
      </main>
      <SiteFooter />
      <SiteModals />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
