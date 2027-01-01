export default function PlaceholderVisual({ label = 'Client Drive Image Placeholder' }) {
  return (
    <div className="ss-placeholder-frame" role="img" aria-label={label}>
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
        <path d="M8.5 16.5c1.2-1 2.2-1.5 3.5-1.5s2.3.5 3.5 1.5" />
      </svg>
      <span className="ss-placeholder-label">{label}</span>
      <span className="ss-placeholder-tag">Replace with Client Drive Asset</span>
    </div>
  );
}
