import React, { useEffect, useState } from 'react';
import Icon from '../../components/Icon.jsx';

function formatPublishedAt(value) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat('vi-VN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date);
}

export default function NewsDetail({ slug, icons }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    setArticle(null);
    setError('');
    setLoading(true);

    // Đây là request lấy nội dung bài đã click. slug đến từ route /news/:slug;
    // AbortController hủy request cũ nếu người dùng chuyển sang bài khác khi đang tải.
    fetch(`/api/v1/news/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) throw new Error('Không tìm thấy bài viết này.');
        if (!response.ok) throw new Error('Không tải được bài viết. Vui lòng thử lại sau.');
        return response.json();
      })
      .then((response) => setArticle(response.data))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [slug]);

  useEffect(() => {
    if (article) document.title = `${article.title} – GSafe`;
  }, [article]);

  if (loading) {
    return <p className="container doc" role="status">Đang tải bài viết...</p>;
  }

  if (error) {
    return (
      <div className="container doc">
        <p role="alert">{error}</p>
        <a href="/tin-tuc">Quay lại trang tin tức</a>
      </div>
    );
  }

  const publishedAt = formatPublishedAt(article.publishedAt);

  return (
    <>
      <div className="doc-head">
        <div className="container">
          {publishedAt && <div className="date"><Icon icons={icons} name="cal" />{publishedAt}</div>}
          <h1>{article.title}</h1>
          <p className="lead">{article.excerpt}</p>
        </div>
      </div>
      <article className="container doc">
        {article.coverImageUrl && (
          <div className="fig">
            <img src={article.coverImageUrl} alt={article.title} />
          </div>
        )}
        {/* API trả contentHtml thì render nội dung đầy đủ; bài chưa có nội dung thì dùng excerpt. */}
        {article.contentHtml
          ? <div dangerouslySetInnerHTML={{ __html: article.contentHtml }} />
          : <p>{article.excerpt}</p>}
        {article.sourceUrl && (
          <p>Nguồn: <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Xem bài viết gốc</a></p>
        )}
        <p><a href="/tin-tuc">Quay lại trang tin tức</a></p>
      </article>
    </>
  );
}
