import PageHero from '../components/PageHero.jsx';
import SadhanaSquadForm from '../components/forms/SadhanaSquadForm.jsx';

export default function SadhanaSquadPage() {
  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Creators, Storytellers & Seekers"
        title="Sadhana Squad"
        subtitle="Join the Sadhana Squad to share authentic spiritual travel, wellness, and mindful culture."
      />

      <section className="ss-section ss-section-white">
        <div className="ss-container ss-container-narrow" style={{ textAlign: 'center' }}>
          <h2>Collaborate With Shiva Sadhana</h2>
          <p style={{ color: 'var(--ss-muted)', maxWidth: 680, margin: '0 auto 24px' }}>
            Existing Sadhana Squad narrative and partnership highlights will appear here once client source content is provided. Creators across travel, spirituality, food, wellness, and lifestyle are welcome to apply below.
          </p>
          <a href="#ss-squad-form-section" className="ss-btn ss-btn-primary">
            Join the Sadhana Squad
          </a>
        </div>
      </section>

      <section id="ss-squad-form-section" className="ss-section">
        <div className="ss-container ss-container-narrow">
          <SadhanaSquadForm />
        </div>
      </section>
    </main>
  );
}
