import { Link } from 'react-router-dom';
import BreathingWidget from '../components/BreathingWidget.jsx';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

const HOME_HIGHLIGHTS = [
  {
    title: 'Meditation Retreat Center',
    description: 'Guided mindfulness, yoga practice, and tranquil sanctuary stays in Varanasi.',
    image: '/assets/home-sanctuary-hall.jpg',
    alt: 'Sunlit Shiva Sadhana meditation studio with yoga mats',
    to: '/meditation-retreat-center',
    cta: 'Explore Retreats',
  },
  {
    title: 'Guided Sadhana & Yoga',
    description: 'Daily group meditation and mindful breathwork rooted in timeless Vedic wisdom.',
    image: '/assets/home-meditation-group.jpg',
    alt: 'Group meditation practice in peaceful studio',
    to: '/articles',
    cta: 'Read Articles',
  },
  {
    title: 'Sacred Offerings & Shop',
    description: 'Original Rudraksha Malas and the Mahakumbh Kit — save 10% with code SHIVA10.',
    image: '/assets/home-mindful-mudra.jpg',
    alt: 'Mindful meditation mudra in warm light',
    to: '/shop',
    cta: 'Visit Shop',
  },
  {
    title: 'Shraddha Kriya & Pilgrimages',
    description: 'Transparent Vedic ancestral rituals, Kashi journeys, and Guest House hospitality.',
    image: '/assets/home-cosmic-mudra.jpg',
    alt: 'Meditative mudra silhouette at dawn',
    to: '/shraddha-kriya',
    cta: 'View Services',
  },
];

export default function HomePage() {
  const { ref: gridRef, visible: gridVisible } = useScrollReveal();

  return (
    <main id="primary" role="main">
      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-feature-split">
            <div className="ss-feature-media">
              <img
                src="/assets/home-sanctuary-hall.jpg"
                alt="Shiva Sadhana sunlit meditation sanctuary"
                loading="eager"
              />
            </div>
            <div className="ss-feature-content">
              <span className="ss-eyebrow">Shiva Sadhana &bull; Varanasi</span>
              <h1>Sacred Stillness, Spiritual Journeys &amp; Mindful Living</h1>
              <p>
                Welcome to Shiva Sadhana — your spiritual partner for authentic Rudraksha offerings, Varanasi and international pilgrimages, Vedic Shraddha Kriya rituals, serene Guest House stays, and meditation retreats.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
                <Link to="/shop" className="ss-btn ss-btn-primary">
                  Explore Shop
                </Link>
                <Link to="/travel" className="ss-btn ss-btn-outline">
                  Sacred Travel
                </Link>
                <Link to="/shraddha-kriya" className="ss-btn ss-btn-outline">
                  Shraddha Kriya
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Our Offerings</span>
            <h2>Paths of Practice, Service &amp; Sanctuary</h2>
            <p>Discover serene spaces, sacred offerings, and guided experiences centered in Kashi.</p>
            <div className="ss-divider" />
          </div>

          <div ref={gridRef} className={`ss-grid ss-grid-2 ss-reveal${gridVisible ? ' is-visible' : ''}`}>
            {HOME_HIGHLIGHTS.map((item) => (
              <article className="ss-card" key={item.title}>
                <div className="ss-card-media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="ss-card-body">
                  <h3 className="ss-card-title">{item.title}</h3>
                  <p className="ss-article-excerpt">{item.description}</p>
                  <div className="ss-card-footer">
                    <Link to={item.to} className="ss-btn ss-btn-outline ss-btn-sm">
                      {item.cta} &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ss-section ss-section-alt">
        <div className="ss-container ss-container-narrow">
          <BreathingWidget />
        </div>
      </section>
    </main>
  );
}
