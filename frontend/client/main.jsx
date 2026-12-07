import React, { useEffect, useMemo, useRef, useState } from 'react';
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

function hasSessionHint() {
  return document.cookie.split(';').some((cookie) => cookie.trim() === 'gsafe_session_hint=1');
}

function App() {
  const [siteData, setSiteData] = useState(null);
  const [pathname, setPathname] = useState(window.location.pathname);
  const [error, setError] = useState(null);
  const [sessionUser, setSessionUser] = useState(() => (
    hasSessionHint() ? { authenticated: true } : null
  ));
  const [sessionChecked, setSessionChecked] = useState(false);
  const [sessionError, setSessionError] = useState('');
  const sessionChanged = useRef(false);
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
    if (pathname !== '/login' || sessionUser) {
      setSessionChecked(true);
      return undefined;
    }

    let active = true;
    setSessionChecked(false);

    fetch('/api/v1/auth/me', { credentials: 'include' })
      .then(async (response) => {
        if (response.status === 401) return null;
        if (!response.ok) throw new Error(`Session check failed (${response.status}).`);
        const result = await response.json();
        return result.user || null;
      })
      .then((user) => {
        if (active && !sessionChanged.current) setSessionUser(user);
      })
      .catch((sessionFetchError) => {
        console.error('Không thể kiểm tra phiên đăng nhập.', sessionFetchError);
      })
      .finally(() => {
        if (active) setSessionChecked(true);
      });

    return () => {
      active = false;
    };
  }, [pathname, sessionUser]);

  useEffect(() => {
    function onAuthenticated(event) {
      sessionChanged.current = true;
      setSessionError('');
      setSessionUser(event.detail);
      setSessionChecked(true);
      window.history.replaceState({}, '', '/');
      setPathname('/');
    }

    document.addEventListener('gsafe:authenticated', onAuthenticated);
    return () => document.removeEventListener('gsafe:authenticated', onAuthenticated);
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

  useEffect(() => {
    if (!sessionChecked || !sessionUser || page?.view !== 'auth/login') return;

    window.history.replaceState({}, '', '/');
    setPathname('/');
  }, [page, sessionChecked, sessionUser]);

  async function logout() {
    setSessionError('');
    try {
      const response = await fetch('/api/v1/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) throw new Error(`Logout failed (${response.status}).`);
      sessionChanged.current = true;
      setSessionUser(null);
    } catch (logoutError) {
      console.error('Không thể đăng xuất.', logoutError);
      setSessionError('Không thể đăng xuất. Vui lòng thử lại.');
    }
  }

  if (error) return <p role="alert">{error.message}</p>;
  if (!page || !siteData) return <p role="status">Đang tải GSafe…</p>;
  if (!Page) throw new Error(`Không tìm thấy component trang React: ${page.view}`);

  return (
    <>
      <div id="homeBg"><div /></div>
      <SiteHeader
        sessionUser={sessionUser}
        sessionChecked={sessionChecked}
        sessionError={sessionError}
        onLogout={logout}
      />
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
