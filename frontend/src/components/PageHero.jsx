export default function PageHero({ eyebrow, title, subtitle = '' }) {
  return (
    <section className="ss-page-hero">
      <div className="ss-container">
        {eyebrow && <span className="ss-eyebrow">{eyebrow}</span>}
        <h1 className="ss-page-title">{title}</h1>
        {subtitle && <p className="ss-page-subtitle">{subtitle}</p>}
        <div className="ss-divider" aria-hidden="true" />
      </div>
    </section>
  );
}
