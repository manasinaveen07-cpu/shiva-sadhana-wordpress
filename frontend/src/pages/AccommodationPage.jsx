import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import PlaceholderVisual from '../components/PlaceholderVisual.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import AccommodationForm from '../components/forms/AccommodationForm.jsx';
import { catalogService } from '../services/catalogService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';

export default function AccommodationPage() {
  const { data: rooms, loading, error } = useAsyncData(() => catalogService.getRoomCategories(), []);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [activeImages, setActiveImages] = useState({});
  const [lightbox, setLightbox] = useState(null);

  const allRooms = rooms || [];
  const guestHouseRooms = allRooms.filter((r) => !String(r.title).includes('PM Resort'));
  const partnerRooms = allRooms.filter((r) => String(r.title).includes('PM Resort'));

  function renderRoomCard(room) {
    const gallery = Array.isArray(room.gallery) && room.gallery.length > 0 ? room.gallery : [room.image_url];
    const currentImg = activeImages[room.id] || gallery[0];

    return (
      <article className="ss-card" key={room.id}>
        <div
          className="ss-card-media"
          style={{ cursor: currentImg ? 'zoom-in' : 'default' }}
          onClick={() => {
            if (currentImg) {
              setLightbox({
                images: gallery,
                index: Math.max(0, gallery.indexOf(currentImg)),
                title: room.title,
              });
            }
          }}
        >
          {currentImg ? (
            <>
              <img src={currentImg} alt={room.title} loading="lazy" />
              <span className="ss-zoom-hint">Click to zoom</span>
            </>
          ) : (
            <PlaceholderVisual label={room.title} />
          )}
        </div>

        {gallery.length > 1 && (
          <div style={{ display: 'flex', gap: 8, padding: '10px 24px 0', flexWrap: 'wrap' }}>
            {gallery.map((imgUrl, idx) => (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveImages((prev) => ({ ...prev, [room.id]: imgUrl }))}
                aria-label={`View photo ${idx + 1} of ${room.title}`}
                style={{
                  padding: 0,
                  border: currentImg === imgUrl ? '2px solid var(--ss-earth)' : '1px solid var(--ss-border)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  width: 44,
                  height: 44,
                  background: 'var(--ss-ivory)',
                }}
              >
                <img src={imgUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        )}

        <div className="ss-card-body">
          <h3 className="ss-card-title">{room.title}</h3>
          <span className="ss-price-tag">
            {room.price_label || 'Price on Request (Pending Client Rate)'}
          </span>
          {room.description && <p className="ss-article-excerpt">{room.description}</p>}
          {Array.isArray(room.facilities) && room.facilities.length > 0 && (
            <ul className="ss-facility-list">
              {room.facilities.map((fac, idx) => (
                <li key={idx}>{fac}</li>
              ))}
            </ul>
          )}
          <div className="ss-card-footer">
            <a
              href="#ss-accommodation-booking-section"
              className="ss-btn ss-btn-primary ss-btn-sm"
              onClick={() => setSelectedRoom(room.title)}
            >
              Book Now
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Peaceful Stay in Sacred Surroundings"
        title="Shiva Sadhana Guest House"
        subtitle="Serene room categories and partner sanctuary stays designed for pilgrims, seekers, and families."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Shiva Sadhana Guest House</span>
            <h2>Guest House Room Categories</h2>
            <div className="ss-divider" />
          </div>

          {loading && <p>Loading room categories...</p>}
          {error && <div className="ss-alert ss-alert-error">{error}</div>}

          <div className="ss-grid ss-grid-2">
            {guestHouseRooms.map(renderRoomCard)}
          </div>
        </div>
      </section>

      {partnerRooms.length > 0 && (
        <section className="ss-section">
          <div className="ss-container">
            <div className="ss-section-header">
              <span className="ss-eyebrow">Partner Sanctuary Stays</span>
              <h2>PM Resort — Banaras Kila Suites &amp; Cottages</h2>
              <div className="ss-divider" />
            </div>

            <div className="ss-grid ss-grid-2">
              {partnerRooms.map(renderRoomCard)}
            </div>
          </div>
        </section>
      )}

      <section id="ss-accommodation-booking-section" className="ss-section ss-section-alt">
        <div className="ss-container ss-container-narrow">
          <AccommodationForm rooms={allRooms} selectedRoom={selectedRoom} />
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
