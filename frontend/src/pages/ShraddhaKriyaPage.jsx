import PageHero from '../components/PageHero.jsx';
import ShraddhaKriyaForm from '../components/forms/ShraddhaKriyaForm.jsx';

export default function ShraddhaKriyaPage() {
  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Sacred Ancestral Rituals"
        title="Shraddha Kriya"
        subtitle="Authentic Vedic Shraddha Kriya arrangements performed with reverence and clear service pricing."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-feature-split">
            <div className="ss-feature-media">
              <img
                src="/assets/shraddha-kriya-ritual.png"
                alt="Vedic Shraddha Kriya & Pind Daan ceremony along the ghats of Varanasi"
                loading="lazy"
              />
            </div>
            <div className="ss-feature-content">
              <span className="ss-eyebrow">Pind Daan &amp; Asthi Visarjan</span>
              <h2>Honoring Ancestors with Vedic Reverence</h2>
              <p>
                Perform authentic Shraddha Kriya, Asthi Visarjan, 5 Brahmin Bhojan, and Gau Daan rituals in Varanasi with dedicated Vedic guidance and transparent pricing.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 18 }}>
                <img
                  src="/assets/pind-daan-ritual.jpg"
                  alt="Traditional Pind Daan ritual offerings"
                  style={{ width: 92, height: 68, objectFit: 'cover', borderRadius: 'var(--ss-radius)', border: '1px solid var(--ss-border)' }}
                  loading="lazy"
                />
                <div className="ss-info-notice" style={{ margin: 0, flex: 1 }}>
                  Complete the structured booking form below to select rituals and view your estimated total in Section G.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <ShraddhaKriyaForm />
        </div>
      </section>
    </main>
  );
}
