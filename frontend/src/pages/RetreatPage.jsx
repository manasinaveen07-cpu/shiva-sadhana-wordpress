import PageHero from '../components/PageHero.jsx';
import BreathingWidget from '../components/BreathingWidget.jsx';
import RetreatEnquiryForm from '../components/forms/RetreatEnquiryForm.jsx';

export default function RetreatPage() {
  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Stillness, Contemplation & Renewal"
        title="Meditation Retreat Center"
        subtitle="A tranquil sanctuary dedicated to silence, meditation practice, and inner awakening."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container">
          <div className="ss-feature-split">
            <div className="ss-feature-media">
              <img
                src="/assets/meditation-retreat-poster.jpg"
                alt="Shiva Sadhana Varanasi Meditation & Yoga Retreat"
                loading="lazy"
              />
            </div>
            <div className="ss-feature-content">
              <span className="ss-eyebrow">The Sanctuary</span>
              <h2>Shiva Sadhana Meditation Retreat Center</h2>
              <p>
                Experience guided meditation, international yoga sessions, and tranquil sanctuary stays in Varanasi. Connect directly with our retreat coordinators at <strong>team@shivasadhana.in</strong> or <strong>080 69377929</strong>.
              </p>
              <div className="ss-info-notice">
                Retreat schedules and contribution details are shared directly upon enquiry.
              </div>
              <a href="#ss-retreat-enquiry-section" className="ss-btn ss-btn-primary">
                Enquire About Retreats
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-section-header">
            <span className="ss-eyebrow">Sanctuary &amp; Partner Spaces</span>
            <h2>Yoga Sessions &amp; Retreat Stays in Varanasi</h2>
            <div className="ss-divider" />
          </div>
          <div className="ss-grid ss-grid-3">
            <article className="ss-card">
              <div className="ss-card-media">
                <img
                  src="/assets/meditation-retreat-poster.jpg"
                  alt="Varanasi International Yoga Class"
                  loading="lazy"
                />
              </div>
              <div className="ss-card-body">
                <h3 className="ss-card-title">Varanasi International Yoga Class</h3>
                <p className="ss-article-excerpt">
                  Guided yoga and meditation sessions in Varanasi with direct booking support at team@shivasadhana.in.
                </p>
              </div>
            </article>
            <article className="ss-card">
              <div className="ss-card-media">
                <img
                  src="/assets/retreat-siddhivinayak.jpg"
                  alt="Siddhivinayak Temple Guest House"
                  style={{ objectFit: 'contain', background: '#000' }}
                  loading="lazy"
                />
              </div>
              <div className="ss-card-body">
                <h3 className="ss-card-title">Siddhivinayak Temple Guest House</h3>
                <p className="ss-article-excerpt">
                  Feel Like Home — peaceful retreat stay near the sacred temples and ghats of Varanasi.
                </p>
              </div>
            </article>
            <article className="ss-card">
              <div className="ss-card-media">
                <img
                  src="/assets/retreat-banaras-kila.jpg"
                  alt="Banaras Kila Luxury Resort by PM Resort"
                  loading="lazy"
                />
              </div>
              <div className="ss-card-body">
                <h3 className="ss-card-title">Banaras Kila Luxury Resort</h3>
                <p className="ss-article-excerpt">
                  Banaras Kila by PM Resort — tranquil heritage-inspired retreat accommodation in Varanasi.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="ss-section ss-section-white">
        <div className="ss-container ss-container-narrow">
          <BreathingWidget />
        </div>
      </section>

      <section id="ss-retreat-enquiry-section" className="ss-section ss-section-alt">
        <div className="ss-container ss-container-narrow">
          <RetreatEnquiryForm />
        </div>
      </section>
    </main>
  );
}
