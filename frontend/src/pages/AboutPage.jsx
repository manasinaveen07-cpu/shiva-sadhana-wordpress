import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { useAppContext } from '../context/CartContext.jsx';

export default function AboutPage() {
  const { siteConfig } = useAppContext();
  const aboutText =
    siteConfig.footer?.aboutText ||
    'Shiva Sadhana is a sacred sanctuary dedicated to authentic spiritual guidance, Varanasi & international pilgrimages, Shraddha Kriya rituals, serene guest house stays, and mindful living.';

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Our Story & Founders"
        title="About Shiva Sadhana"
        subtitle="Founded by Amit Keshri & Pankaj Shetti — dedicated to authentic spiritual wellness, sacred travel, and Vedic traditions in Varanasi."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-feature-split">
            <div className="ss-feature-media">
              <img
                src="/assets/founder-amit-keshri.jpg"
                alt="Amit Keshri — Co-Founder of Shiva Sadhana"
                loading="lazy"
              />
            </div>
            <div className="ss-feature-content">
              <span className="ss-eyebrow">Founded By Amit Keshri &amp; Pankaj Shetti</span>
              <h2>A Sacred Bridge to Kashi &amp; Mindful Living</h2>
              <p>{aboutText}</p>
              <div className="ss-info-notice">
                <strong>Varanasi Sanctuary Office:</strong> B 37/171, Birdopur, Dr. Usha Gupta Lane, Mahmoorganj, Varanasi-221010 (U.P.)
                <br />
                <strong>Contact:</strong> 080 69377929 &middot; team@shivasadhana.in
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/travel" className="ss-btn ss-btn-primary ss-btn-sm">
                  Explore Sacred Travel
                </Link>
                <Link to="/shraddha-kriya" className="ss-btn ss-btn-outline ss-btn-sm">
                  Shraddha Kriya Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Leadership &amp; Milestones</span>
            <h2>From Corporate Excellence to Spiritual Service</h2>
            <div className="ss-divider" />
          </div>
          <div className="ss-grid ss-grid-2">
            <article className="ss-card">
              <div className="ss-card-media" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src="/assets/founder-amit-keshri.jpg"
                  alt="Shiva Sadhana Co-Founder Amit Keshri"
                  loading="lazy"
                />
              </div>
              <div className="ss-card-body">
                <h3 className="ss-card-title">Shiva Sadhana — Founded by Amit Keshri &amp; Pankaj Shetti</h3>
                <p className="ss-article-excerpt">
                  Committed to transparent Vedic Shraddha Kriya arrangements, authentic spiritual offerings, serene guest house hospitality, and curated pilgrimages.
                </p>
              </div>
            </article>
            <article className="ss-card">
              <div className="ss-card-media" style={{ aspectRatio: '4 / 3' }}>
                <img
                  src="/assets/about-amit-event.jpg"
                  alt="Amit Keshri milestone moment"
                  style={{ objectPosition: 'top center' }}
                  loading="lazy"
                />
              </div>
              <div className="ss-card-body">
                <h3 className="ss-card-title">Journey &amp; Recognition</h3>
                <p className="ss-article-excerpt">
                  Bringing years of leadership and dedicated service into building a trusted spiritual ecosystem centered in Varanasi.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
