import { Link, useParams } from 'react-router-dom';
import { catalogService } from '../services/catalogService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { data: article, loading, error } = useAsyncData(() => catalogService.getArticleBySlug(slug), [slug]);

  return (
    <main id="primary" role="main">
      <section className="ss-section">
        <div className="ss-container ss-container-narrow">
          {loading && <p>Loading article...</p>}
          {error && <div className="ss-alert ss-alert-error">{error}</div>}
          {article && (
            <article className="ss-single-article">
              <div style={{ marginBottom: 20 }}>
                <Link to="/articles" style={{ fontSize: '0.88rem', fontWeight: 500 }}>
                  &larr; Back to Articles
                </Link>
              </div>
              <div className="ss-card-meta">
                <time dateTime={article.published_at}>{article.published_at}</time> &middot; {article.category}
              </div>
              <h1 className="ss-page-title" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', marginBottom: 20 }}>
                {article.title}
              </h1>
              <div style={{ whiteSpace: 'pre-line' }}>{article.content}</div>
            </article>
          )}
        </div>
      </section>
    </main>
  );
}
