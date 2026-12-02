import React, { useEffect, useState } from 'react';
import Icon from '../../components/Icon.jsx';

// Dùng slug từ API để tạo URL trang chi tiết; encodeURIComponent bảo vệ URL
// nếu slug có ký tự đặc biệt. main.jsx sẽ nhận URL này và mở trang detail.
const articleHref = (slug) => `/news/${encodeURIComponent(slug)}`;

async function fetchNews(path, signal) {
  const response = await fetch(`/api/v1/news${path}`, { signal });
  if (!response.ok) throw new Error(`News API returned ${response.status}`);
  return response.json();
}

function readPageFromUrl() {
  const requestedPage = Number(new URLSearchParams(window.location.search).get('page'));
  return Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 100000
    ? requestedPage
    : 1;
}

function getPageNumbers(page, totalPages, maxVisible = 5) {
  if (totalPages <= maxVisible + 2) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }
  if (page <= maxVisible) {
    return Array.from({ length: maxVisible }, (_, index) => index + 1);
  }
  if (page >= totalPages - maxVisible + 1) {
    return Array.from({ length: maxVisible }, (_, index) => totalPages - maxVisible + 1 + index);
  }
  const firstPage = page - Math.floor(maxVisible / 2);
  return Array.from({ length: maxVisible }, (_, index) => firstPage + index);
}

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m9 18 6-6-6-6" /></svg>;
}

function NewsCard({ article }) {
  // Mỗi thẻ giữ slug của bài; click sẽ được bộ điều hướng SPA trong main.jsx xử lý.
  return (
    <a className="ncard" href={articleHref(article.slug)}>
      <img src={article.coverImageUrl} alt="" />
      <div className="bd"><h4>{article.title}</h4><p>{article.excerpt}</p><span className="xn">Xem ngay <ArrowIcon /></span></div>
    </a>
  );
}

function FeatureNews({ articles }) {
  const [mainArticle, ...sideArticles] = articles;
  if (!mainArticle) return null;

  return (
    <div className="nw-top">
      {/* Các thẻ tin nổi bật cũng dùng cùng URL theo slug như danh sách bên dưới. */}
      <a className="nw-big" href={articleHref(mainArticle.slug)}><div className="bd">
        <h3>{mainArticle.title}</h3><p>{mainArticle.excerpt}</p><span className="x">Xem ngay</span>
      </div></a>
      <div className="nw-side">
        {sideArticles.slice(0, 2).map((article) => (
          <a className="nw-card" href={articleHref(article.slug)} key={article.slug}>
            <img src={article.coverImageUrl} alt="" />
            <div className="bd">
              <h4>{article.title}</h4><p>{article.excerpt.slice(0, 237)}</p><span className="xn">Xem ngay <ArrowIcon /></span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function NewsIndex({ icons }) {
  const [articles, setArticles] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 0 });
  const [category, setCategory] = useState('');
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(readPageFromUrl);
  const [compactPagination, setCompactPagination] = useState(() => window.innerWidth <= 460);
  const [retry, setRetry] = useState(0);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState(false);
  const [featuredError, setFeaturedError] = useState(false);

  function changePage(nextPage, replace = false) {
    const safePage = Math.max(1, Math.floor(nextPage));
    const url = new URL(window.location.href);
    if (safePage === 1) url.searchParams.delete('page');
    else url.searchParams.set('page', String(safePage));

    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== currentUrl) {
      const historyMethod = replace || safePage === page ? 'replaceState' : 'pushState';
      window.history[historyMethod]({}, '', nextUrl);
    }
    setPage(safePage);
  }

  useEffect(() => {
    function syncPageFromUrl() {
      setPage(readPageFromUrl());
    }
    window.addEventListener('popstate', syncPageFromUrl);
    return () => window.removeEventListener('popstate', syncPageFromUrl);
  }, []);

  useEffect(() => {
    function syncPaginationLayout() {
      setCompactPagination(window.innerWidth <= 460);
    }
    window.addEventListener('resize', syncPaginationLayout);
    return () => window.removeEventListener('resize', syncPaginationLayout);
  }, []);

  useEffect(() => {
    const nextSearch = searchText.trim();
    if (nextSearch === search) return undefined;
    const timer = setTimeout(() => {
      setSearch(nextSearch);
      changePage(1, true);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchText, search]);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetchNews('/categories', controller.signal),
      fetchNews('/featured', controller.signal),
    ]).then(([categoryResponse, featuredResponse]) => {
      setCategories(categoryResponse.data);
      setFeatured(featuredResponse.data);
      setFeaturedError(false);
    }).catch((error) => {
      if (error.name !== 'AbortError') setFeaturedError(true);
    });
    return () => controller.abort();
  }, [retry]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page), limit: '6' });
    if (search) params.set('q', search);
    if (category) params.set('category', category);

    setLoading(true);
    fetchNews(`?${params.toString()}`, controller.signal).then((response) => {
      setArticles(response.data);
      setPagination(response.pagination);
      setListError(false);
      if (response.pagination.totalPages === 0 && page > 1) {
        changePage(1, true);
      } else if (response.pagination.totalPages > 0 && page > response.pagination.totalPages) {
        changePage(response.pagination.totalPages, true);
      }
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        setArticles([]);
        setListError(true);
      }
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });

    return () => controller.abort();
  }, [category, page, retry, search]);

  const tabs = [{ slug: '', name: 'Tin nổi bật' }, ...categories];
  const errors = listError || featuredError;
  const pageNumbers = getPageNumbers(page, pagination.totalPages, compactPagination ? 3 : 5);
  const showLeadingEllipsis = pageNumbers.length > 0 && pageNumbers[0] > 1;
  const showTrailingEllipsis = pageNumbers.length > 0 && pageNumbers[pageNumbers.length - 1] < pagination.totalPages;

  return (
    <>
      <div className="hero-news">
        <h1>Tin tức &amp; Sự kiện</h1>
        <p>Cập nhật những thông tin mới nhất về quy định PCCC, công nghệ an toàn và hoạt động của GEIC</p>
        <div className="search"><input placeholder="Tìm kiếm tin tức" value={searchText} onChange={(event) => setSearchText(event.target.value)} /><Icon icons={icons} name="search" /></div>
      </div>
      <section className="sp-sm">
        <div className="container">
          <div className="tabs-line">{tabs.map((tab) => (
            <a
              href={`/tin-tuc${tab.slug ? `?category=${encodeURIComponent(tab.slug)}` : ''}`}
              className={category === tab.slug ? 'on' : ''}
              key={tab.slug || 'featured'}
              onClick={(event) => {
                event.preventDefault();
                setCategory(tab.slug);
                changePage(1, true);
              }}
            >{tab.name}</a>
          ))}</div>
          {errors && <p role="alert" style={{ textAlign: 'center', marginTop: 24 }}>
            Không có tin tức nào mới {' '}
            <button type="button" onClick={() => setRetry(retry + 1)}>Thử lại</button>
          </p>}
          {loading && <p role="status" style={{ textAlign: 'center', marginTop: 24 }}>Đang tải tin tức...</p>}
          {!loading && !listError && articles.length === 0 && <p style={{ textAlign: 'center', marginTop: 24 }}>Không tìm thấy tin tức phù hợp.</p>}
          {!loading && articles.length > 0 && <div className="ngrid">{articles.map((article) => <NewsCard article={article} key={article.slug} />)}</div>}
          {!loading && pagination.totalPages > 1 && (
            <div className="pager">
              <button type="button" disabled={page === 1} aria-label="Trang trước" onClick={() => changePage(page - 1)}>‹</button>
              {showLeadingEllipsis && (
                <>
                  <button type="button" onClick={() => changePage(1)}>1</button>
                  <span className="pager-ellipsis" aria-hidden="true">…</span>
                </>
              )}
              {pageNumbers.map((pageNumber) => (
                <button
                  type="button"
                  className={page === pageNumber ? 'on' : ''}
                  aria-current={page === pageNumber ? 'page' : undefined}
                  key={pageNumber}
                  onClick={() => changePage(pageNumber)}
                >{pageNumber}</button>
              ))}
              {showTrailingEllipsis && (
                <>
                  <span className="pager-ellipsis" aria-hidden="true">…</span>
                  <button type="button" onClick={() => changePage(pagination.totalPages)}>{pagination.totalPages}</button>
                </>
              )}
              <button type="button" disabled={page === pagination.totalPages} aria-label="Trang sau" onClick={() => changePage(page + 1)}>›</button>
            </div>
          )}
          {featured.length > 0 && <div style={{ marginTop: 40 }}><FeatureNews articles={featured} /></div>}
        </div>
      </section>
    </>
  );
}
