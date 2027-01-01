import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/CartContext.jsx';

export default function PromoBar() {
  const { siteConfig, showToast } = useAppContext();
  const [copiedMsg, setCopiedMsg] = useState('');
  const promo = siteConfig.promo || {};
  const code = promo.coupon || 'SHIVA10';

  function handleCopy() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        setCopiedMsg(`Copied ${code}!`);
        showToast(`Coupon code ${code} copied to clipboard!`);
        setTimeout(() => setCopiedMsg(''), 3000);
      });
    } else {
      setCopiedMsg(`Use code: ${code}`);
      showToast(`Use coupon code: ${code}`);
    }
  }

  return (
    <div className="ss-promo-bar" role="region" aria-label="Promotional Offer">
      <div className="ss-container ss-promo-inner">
        <span className="ss-promo-badge">🎁 {promo.badge || 'A SPECIAL GIFT FOR YOU!'} 🎁</span>
        <span className="ss-promo-text">{promo.text || 'GET EXCLUSIVE SAVINGS ON PRODUCTS WITH CODE SHIVA10'}</span>
        <button type="button" className="ss-promo-cta" onClick={handleCopy}>
          <span>Use Code: {code}</span>
        </button>
        <Link to="/shop" className="ss-promo-cta">
          Shop Now
        </Link>
        {copiedMsg && (
          <span className="ss-promo-copied" aria-live="polite">
            {copiedMsg}
          </span>
        )}
      </div>
    </div>
  );
}
