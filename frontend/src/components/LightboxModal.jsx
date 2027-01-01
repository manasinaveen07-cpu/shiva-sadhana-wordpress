import { useEffect } from 'react';

export default function LightboxModal({ images = [], currentIndex = 0, title = '', onClose, onNavigate }) {
  const activeUrl = images[currentIndex];

  useEffect(() => {
    if (!activeUrl) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) onNavigate((currentIndex - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight' && images.length > 1) onNavigate((currentIndex + 1) % images.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeUrl, currentIndex, images.length, onClose, onNavigate]);

  if (!activeUrl) return null;

  return (
    <div className="ss-lightbox" role="dialog" aria-modal="true" aria-label={title || 'Image viewer'} onClick={onClose}>
      <button type="button" className="ss-lightbox-close" onClick={onClose} aria-label="Close image viewer">
        &times;
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="ss-lightbox-nav ss-lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
          >
            &lsaquo;
          </button>
          <button
            type="button"
            className="ss-lightbox-nav ss-lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((currentIndex + 1) % images.length);
            }}
            aria-label="Next image"
          >
            &rsaquo;
          </button>
        </>
      )}

      <div className="ss-lightbox-stage" onClick={(e) => e.stopPropagation()}>
        <img src={activeUrl} alt={title} />
      </div>

      <div className="ss-lightbox-caption">
        {title}
        {images.length > 1 ? ` (${currentIndex + 1} / ${images.length})` : ''}
      </div>
    </div>
  );
}
