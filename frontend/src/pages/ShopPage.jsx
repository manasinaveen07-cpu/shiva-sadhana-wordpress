import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import ProductEnquiryForm from '../components/forms/ProductEnquiryForm.jsx';
import { catalogService } from '../services/catalogService.js';
import { useAsyncData } from '../hooks/useAsyncData.js';
import { useAppContext } from '../context/CartContext.jsx';
import { formatINR } from '../utils/formatters.js';

export default function ShopPage() {
  const { data: products, loading, error } = useAsyncData(() => catalogService.getProducts(), []);
  const { addToCart, siteConfig } = useAppContext();
  const [selectedProductId, setSelectedProductId] = useState('0');
  const [addedId, setAddedId] = useState(null);
  const [activeImages, setActiveImages] = useState({});
  const [lightbox, setLightbox] = useState(null);
  const couponCode = siteConfig.promo?.coupon || 'SHIVA10';

  function handleAddToCart(product) {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  }

  return (
    <main id="primary" role="main">
      <PageHero
        eyebrow="Sacred Storefront"
        title="Shop"
        subtitle="Sacred offerings and spiritual wellness products. Placeholder items shown until official catalog details are provided."
      />

      <section className="ss-section">
        <div className="ss-container">
          <div className="ss-woo-coupon-banner">
            <div>
              <strong>A Special Gift For You:</strong>
              <span>Apply coupon code at cart or checkout for exclusive savings on eligible products.</span>
            </div>
            <span className="ss-coupon-code-pill">{couponCode}</span>
          </div>

          {loading && <p>Loading products...</p>}
          {error && <div className="ss-alert ss-alert-error">{error}</div>}

          {Array.isArray(products) && (
            <div className="ss-grid ss-grid-3">
              {products.map((product) => {
                const gallery = Array.isArray(product.gallery) && product.gallery.length > 0
                  ? product.gallery
                  : [product.image_url || '/product-placeholder.svg'];
                const currentImg = activeImages[product.id] || gallery[0];

                return (
                <article className="ss-card" key={product.id}>
                  <div
                    className="ss-card-media"
                    style={{ cursor: 'zoom-in' }}
                    onClick={() =>
                      setLightbox({
                        images: gallery,
                        index: Math.max(0, gallery.indexOf(currentImg)),
                        title: product.name,
                      })
                    }
                  >
                    <img src={currentImg} alt={product.name} loading="lazy" />
                    <span className="ss-zoom-hint">Click to zoom</span>
                  </div>
                  {gallery.length > 1 && (
                    <div style={{ display: 'flex', gap: 8, padding: '10px 24px 0', background: 'var(--ss-white)' }}>
                      {gallery.map((imgUrl, idx) => (
                        <button
                          key={imgUrl}
                          type="button"
                          onClick={() => setActiveImages((prev) => ({ ...prev, [product.id]: imgUrl }))}
                          aria-label={`View image ${idx + 1} of ${product.name}`}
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
                    <h2 className="ss-card-title">{product.name}</h2>
                    {Number(product.price) > 0 ? (
                      <span className="ss-price-tag">{formatINR(product.price)}</span>
                    ) : (
                      <span className="ss-placeholder-price-badge">Price Pending Client Catalog (₹0 Placeholder)</span>
                    )}
                    <p className="ss-article-excerpt">{product.short_description}</p>

                    <div className="ss-loop-card-actions">
                      <button
                        type="button"
                        className="ss-btn ss-btn-primary ss-btn-sm"
                        onClick={() => handleAddToCart(product)}
                      >
                        {addedId === product.id ? 'Added to Cart ✓' : 'Add to Cart'}
                      </button>
                      <a
                        href="#ss-product-enquiry-section"
                        className="ss-btn ss-btn-outline ss-btn-sm"
                        onClick={() => setSelectedProductId(String(product.id))}
                      >
                        Product Enquiry
                      </a>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          )}

          <div style={{ marginTop: 28, textAlign: 'right' }}>
            <Link to="/cart" className="ss-btn ss-btn-outline ss-btn-sm">
              View Cart &amp; Checkout &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section id="ss-product-enquiry-section" className="ss-section ss-section-alt">
        <div className="ss-container ss-container-narrow">
          <ProductEnquiryForm products={products || []} selectedProductId={selectedProductId} />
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
