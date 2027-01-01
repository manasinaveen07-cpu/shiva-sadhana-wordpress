import PageHero from '../components/PageHero.jsx';

export default function LegalPage({ title, description }) {
  return (
    <main id="primary" role="main">
      <PageHero eyebrow="Shiva Sadhana Policies" title={title} />

      <section className="ss-section">
        <div className="ss-container ss-container-narrow">
          <div className="ss-single-article">
            <p>{description}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
