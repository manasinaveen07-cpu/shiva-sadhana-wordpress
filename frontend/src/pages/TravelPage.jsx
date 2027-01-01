import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import PlaceholderVisual from '../components/PlaceholderVisual.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import TravelEnquiryForm from '../components/forms/TravelEnquiryForm.jsx';
import { catalogService } from '../services/catalogService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

export default function TravelPage() {
  const { data, loading, error } = useAsyncData(() => catalogService.getTravelPackages(), []);
  const [selectedPackage, setSelectedPackage] = useState('Varanasi, Prayagraj, Ayodhya & Sarnath');
  const [activeMedia, setActiveMedia] = useState({});
  const [lightbox, setLightbox] = useState(null);

  const varanasi = data?.varanasi?.[0] || null;
  const international = data?.international || [];
  const varanasiOptionValue = varanasi?.title || 'Varanasi, Prayagraj, Ayodhya & Sarnath Combo Tour';

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Sacred Journeys & Pilgrimages"
        title="Travel"
        subtitle="Curated spiritual travel beginning with Varanasi and extending to international destinations."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Featured Pilgrimage</span>
            <h2>Varanasi Sacred Journey</h2>
            <div className="ss-divider" />
          </div>

          {loading && <p>Loading travel packages...</p>}
          {error && <div className="ss-alert ss-alert-error">{error}</div>}

          <div className="ss-feature-split">
            <div className="ss-feature-media" style={{ aspectRatio: '1 / 1' }}>
              {varanasi?.image_url ? (
                <img src={varanasi.image_url} alt={varanasi.title} loading="lazy" />
              ) : (
                <PlaceholderVisual label="Varanasi Ghats & Temple Visual" />
              )}
            </div>
            <div className="ss-feature-content">
              <span className="ss-eyebrow">{varanasi?.country || 'Varanasi • Prayagraj • Ayodhya • Sarnath'}</span>
              <h2>{varanasi?.title || 'Varanasi, Prayagraj, Ayodhya & Sarnath Combo Tour'}</h2>
              <p>
                {varanasi?.description ||
                  '5 Nights / 6 Days sacred pilgrimage combo including Transportation, Meals, Flight Tickets, Accommodation, and Sightseeing.'}
              </p>
              <div className="ss-info-notice">
                <strong>Package Pricing:</strong>{' '}
                {varanasi?.price_label || 'Contact us for the best price.'}
              </div>
              <a
                href="#ss-travel-enquiry-section"
                className="ss-btn ss-btn-primary"
                onClick={() => setSelectedPackage(varanasiOptionValue)}
              >
                Enquire About Varanasi Trip
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Global Spiritual Journeys</span>
            <h2>International Travel Packages</h2>
            <p>Explore curated international journeys across Dubai, Malaysia, Singapore, Sri Lanka, Thailand, and the Philippines.</p>
            <div className="ss-divider" />
          </div>

          <div className="ss-grid ss-grid-3">
            {international.map((pkg) => {
              const gallery = Array.isArray(pkg.gallery) && pkg.gallery.length > 0 ? pkg.gallery : [pkg.image_url];
              const mediaState = activeMedia[pkg.id] || { type: 'image', src: gallery[0] };

              return (
                <article className="ss-card" key={pkg.id}>
                  <div
                    className="ss-card-media"
                    style={{ aspectRatio: '4 / 5', cursor: mediaState.type === 'image' && mediaState.src ? 'zoom-in' : 'default' }}
                    onClick={() => {
                      if (mediaState.type === 'image' && mediaState.src) {
                        setLightbox({
                          images: gallery,
                          index: Math.max(0, gallery.indexOf(mediaState.src)),
                          title: pkg.country || pkg.title,
                        });
                      }
                    }}
                  >
                    {mediaState.type === 'video' ? (
                      <video
                        src={mediaState.src}
                        controls
                        style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#000' }}
                      />
                    ) : mediaState.src ? (
                      <>
                        <img src={mediaState.src} alt={pkg.country} loading="lazy" />
                        <span className="ss-zoom-hint">Click to zoom</span>
                      </>
                    ) : (
                      <PlaceholderVisual label={pkg.country} />
                    )}
                  </div>

                  {(gallery.length > 1 || pkg.video_url) && (
                    <div style={{ display: 'flex', gap: 8, padding: '10px 24px 0', flexWrap: 'wrap' }}>
                      {gallery.map((imgUrl, idx) => (
                        <button
                          key={imgUrl}
                          type="button"
                          onClick={() => setActiveMedia((prev) => ({ ...prev, [pkg.id]: { type: 'image', src: imgUrl } }))}
                          aria-label={`View photo ${idx + 1} of ${pkg.country}`}
                          style={{
                            padding: 0,
                            border: mediaState.src === imgUrl ? '2px solid var(--ss-earth)' : '1px solid var(--ss-border)',
                            borderRadius: 4,
                            overflow: 'hidden',
                            width: 42,
                            height: 42,
                            background: 'var(--ss-ivory)',
                          }}
                        >
                          <img src={imgUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </button>
                      ))}
                      {pkg.video_url && (
                        <button
                          type="button"
                          className="ss-btn ss-btn-outline ss-btn-sm"
                          style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                          onClick={() => setActiveMedia((prev) => ({ ...prev, [pkg.id]: { type: 'video', src: pkg.video_url } }))}
                        >
                          ▶ Watch Reel
                        </button>
                      )}
                    </div>
                  )}

                  <div className="ss-card-body">
                    <h3 className="ss-card-title">{pkg.country || pkg.title}</h3>
                    {pkg.price_label && <span className="ss-price-tag">{pkg.price_label}</span>}
                    <p className="ss-article-excerpt">{pkg.description}</p>
                    <div className="ss-card-footer">
                      <a
                        href="#ss-travel-enquiry-section"
                        className="ss-btn ss-btn-outline ss-btn-sm"
                        onClick={() => setSelectedPackage(pkg.country || pkg.title)}
                      >
                        Enquire Now
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="ss-travel-enquiry-section" className="ss-section ss-section-alt">
        <div className="ss-container ss-container-narrow">
          <TravelEnquiryForm packages={data?.all || []} selectedPackage={selectedPackage} />
        </div>
      </section>

      {lightbox && (
        <LightboxModal
          images={lightbox.images}
          currentIndex={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
          onNavigate={(idx) => setLightbox((prev) => ({ ...prev, index: idx }))}
        />
      )}
    </main>
  );
}
