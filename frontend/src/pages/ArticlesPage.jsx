import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import PlaceholderVisual from '../components/PlaceholderVisual.jsx';
import { catalogService } from '../services/catalogService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

export default function ArticlesPage() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const { data, loading, error } = useAsyncData(() => catalogService.getArticles(selectedCategory), [selectedCategory]);

  const items = data?.items || [];
  const categories = data?.categories || [];

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Wisdom, Reflections & Stories"
        title="Articles"
        subtitle="Insights on spiritual practice, sacred travel, Vedic traditions, and mindful living."
      />

      <section className="ss-section">
        <div className="ss-container">
          {categories.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 36 }}>
              <button
                type="button"
                className={`ss-btn ss-btn-sm ${selectedCategory === '' ? 'ss-btn-primary' : 'ss-btn-outline'}`}
                onClick={() => setSelectedCategory('')}
              >
                All Articles
              </button>
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`ss-btn ss-btn-sm ${selectedCategory === cat ? 'ss-btn-primary' : 'ss-btn-outline'}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading && <p>Loading articles...</p>}
          {error && <div className="ss-alert ss-alert-error">{error}</div>}

          <div className="ss-grid ss-grid-3">
            {items.map((article) => (
              <article className="ss-card" key={article.id}>
                <Link to={`/articles/${article.slug}`} className="ss-card-media" aria-label={article.title}>
                  {article.image_url ? <img src={article.image_url} alt={article.title} loading="lazy" /> : <PlaceholderVisual label={article.title} />}
                </Link>
                <div className="ss-card-body">
                  <div className="ss-card-meta">
                    <time dateTime={article.published_at}>{article.published_at}</time> &middot; {article.category}
                  </div>
                  <h2 className="ss-card-title">
                    <Link to={`/articles/${article.slug}`} style={{ color: 'inherit' }}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="ss-article-excerpt">{article.excerpt}</p>
                  <div className="ss-card-footer">
                    <Link to={`/articles/${article.slug}`} className="ss-btn ss-btn-outline ss-btn-sm">
                      Read More &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
